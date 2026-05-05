// Shared ECG heartbeat animation — used on home, login, and register pages.

const ECG_D =
  'M 0,22 L 15,22 ' +
  'C 18,22 20,14 25,14 C 30,14 32,22 40,22 ' +
  'L 47,22 L 51,27 L 58,3 L 63,33 L 67,22 ' +
  'C 74,22 80,10 88,10 C 96,10 102,22 108,22 ' +
  'L 200,22'

export default function ECGPulse() {
  return (
    <div
      style={{ position: 'relative', width: 200, height: 44, overflow: 'hidden', margin: '0 auto' }}
      aria-hidden="true"
    >
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 400,
          height: 44,
          animation: 'ecgScroll 2s linear infinite',
        }}
        viewBox="0 0 400 44"
        fill="none"
      >
        <path d={ECG_D} stroke="#0D7377" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d={ECG_D} stroke="#0D7377" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" transform="translate(200,0)" />
      </svg>
    </div>
  )
}
