const functions = require("firebase-functions");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");

admin.initializeApp();

// Gmail credentials loaded from functions/.env (deployed via firebase deploy)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

const APP_URL = "https://hospital-complaint-management.web.app";

async function sendEmail(to, subject, htmlBody) {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.warn("[Email] Gmail credentials not configured — skipping email");
    return;
  }
  try {
    await transporter.sendMail({
      from: `"Hospital Complaint Management" <${process.env.GMAIL_USER}>`,
      to,
      subject,
      html: htmlBody,
    });
    console.log("[Email] Sent to:", to);
  } catch (err) {
    console.error("[Email] Send error:", err);
  }
}

function emailWrapper(content) {
  return `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;background:#f8fafb;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
      <div style="background:#0D7377;padding:20px 24px;">
        <div style="color:#fff;font-size:18px;font-weight:700;">Hospital Complaint Management</div>
      </div>
      <div style="padding:24px;">
        ${content}
      </div>
      <div style="padding:16px 24px;background:#f3f4f6;border-top:1px solid #e5e7eb;font-size:11px;color:#9ca3af;text-align:center;">
        This is an automated notification from Hospital Complaint Management System
      </div>
    </div>
  `;
}

// ── Helper: send multicast and clean up invalid tokens ────────────────────
async function sendToTokens(tokens, message) {
  if (tokens.length === 0) return null;
  const response = await admin.messaging().sendEachForMulticast({
    ...message,
    tokens,
  });

  const staleTokens = [];
  response.responses.forEach((resp, idx) => {
    if (
      !resp.success &&
      (resp.error.code === "messaging/registration-token-not-registered" ||
        resp.error.code === "messaging/invalid-registration-token")
    ) {
      staleTokens.push(tokens[idx]);
    }
  });

  if (staleTokens.length > 0) {
    const usersSnap = await admin
      .firestore()
      .collection("users")
      .where("fcmToken", "in", staleTokens)
      .get();
    const batch = admin.firestore().batch();
    usersSnap.forEach((d) =>
      batch.update(d.ref, { fcmToken: admin.firestore.FieldValue.delete() })
    );
    await batch.commit();
  }

  return response;
}

// ── Function 1: New complaint → notify all Helpdesk staff ────────────────
exports.notifyHelpdeskOnNewComplaint = functions.firestore
  .document("complaints/{complaintId}")
  .onCreate(async (snap, context) => {
    const complaint = snap.data();

    const helpdeskUsers = await admin
      .firestore()
      .collection("users")
      .where("role", "==", "helpdesk")
      .where("status", "==", "approved")
      .get();

    const tokens = [];
    const emails = [];
    helpdeskUsers.forEach((d) => {
      const u = d.data();
      if (u.fcmToken) tokens.push(u.fcmToken);
      if (u.email) emails.push(u.email);
    });

    // Push notification
    await sendToTokens(tokens, {
      notification: {
        title: "New Complaint Received",
        body: `Asset: ${complaint.assetNumber} | Ward: ${complaint.ward || complaint.wardLocation}`,
      },
      data: {
        type: "new_complaint",
        complaintId: context.params.complaintId,
      },
    });

    // Email notification
    if (emails.length > 0) {
      const desc = complaint.description
        ? complaint.description.substring(0, 100) + (complaint.description.length > 100 ? "…" : "")
        : "—";
      const html = emailWrapper(`
        <p style="color:#374151;font-size:15px;margin:0 0 20px;">A new equipment complaint has been submitted.</p>
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
          <tr><td style="padding:8px 0;color:#9ca3af;font-size:12px;width:140px;">Complaint ID</td><td style="padding:8px 0;color:#111827;font-weight:600;font-size:13px;">${context.params.complaintId}</td></tr>
          <tr><td style="padding:8px 0;color:#9ca3af;font-size:12px;">Asset Number</td><td style="padding:8px 0;color:#111827;font-weight:600;font-size:13px;">${complaint.assetNumber || "—"}</td></tr>
          <tr><td style="padding:8px 0;color:#9ca3af;font-size:12px;">Ward / Location</td><td style="padding:8px 0;color:#111827;font-size:13px;">${complaint.ward || complaint.wardLocation || "—"}</td></tr>
          <tr><td style="padding:8px 0;color:#9ca3af;font-size:12px;">Description</td><td style="padding:8px 0;color:#374151;font-size:13px;">${desc}</td></tr>
          <tr><td style="padding:8px 0;color:#9ca3af;font-size:12px;">Reported By</td><td style="padding:8px 0;color:#111827;font-size:13px;">${complaint.reporterName || "—"}</td></tr>
        </table>
        <a href="${APP_URL}/helpdesk" style="display:inline-block;background:#0D7377;color:#fff;text-decoration:none;padding:12px 24px;border-radius:8px;font-weight:700;font-size:14px;">View Complaint</a>
      `);
      await sendEmail(emails.join(","), `New Complaint: ${complaint.assetNumber} - ${complaint.ward || complaint.wardLocation}`, html);
    }
  });

// ── Function 2: Pending → In Progress → notify all Biomed staff ──────────
exports.notifyBiomedOnWorkOrder = functions.firestore
  .document("complaints/{complaintId}")
  .onUpdate(async (change, context) => {
    const before = change.before.data();
    const after = change.after.data();

    if (before.status !== "Pending" || after.status !== "In Progress") {
      return null;
    }

    const biomedUsers = await admin
      .firestore()
      .collection("users")
      .where("role", "==", "biomed")
      .where("status", "==", "approved")
      .get();

    const tokens = [];
    const emails = [];
    biomedUsers.forEach((d) => {
      const u = d.data();
      if (u.fcmToken) tokens.push(u.fcmToken);
      if (u.email) emails.push(u.email);
    });

    // Push notification
    await sendToTokens(tokens, {
      notification: {
        title: "Work Order Assigned",
        body: `WO: ${after.workOrderNumber} | Asset: ${after.assetNumber} | Ward: ${after.ward || after.wardLocation}`,
      },
      data: {
        type: "work_order_assigned",
        complaintId: context.params.complaintId,
      },
    });

    // Email notification
    if (emails.length > 0) {
      const desc = after.description
        ? after.description.substring(0, 100) + (after.description.length > 100 ? "…" : "")
        : "—";
      const html = emailWrapper(`
        <p style="color:#374151;font-size:15px;margin:0 0 20px;">A work order has been assigned to a complaint.</p>
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
          <tr><td style="padding:8px 0;color:#9ca3af;font-size:12px;width:140px;">Work Order</td><td style="padding:8px 0;color:#111827;font-weight:700;font-size:14px;">${after.workOrderNumber || "—"}</td></tr>
          <tr><td style="padding:8px 0;color:#9ca3af;font-size:12px;">Asset Number</td><td style="padding:8px 0;color:#111827;font-weight:600;font-size:13px;">${after.assetNumber || "—"}</td></tr>
          <tr><td style="padding:8px 0;color:#9ca3af;font-size:12px;">Ward / Location</td><td style="padding:8px 0;color:#111827;font-size:13px;">${after.ward || after.wardLocation || "—"}</td></tr>
          <tr><td style="padding:8px 0;color:#9ca3af;font-size:12px;">Description</td><td style="padding:8px 0;color:#374151;font-size:13px;">${desc}</td></tr>
        </table>
        <a href="${APP_URL}/biomed" style="display:inline-block;background:#3B82F6;color:#fff;text-decoration:none;padding:12px 24px;border-radius:8px;font-weight:700;font-size:14px;">View Work Order</a>
      `);
      await sendEmail(emails.join(","), `Work Order Assigned: ${after.workOrderNumber} - ${after.assetNumber}`, html);
    }
  });
