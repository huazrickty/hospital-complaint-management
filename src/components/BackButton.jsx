import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function BackButton({ to, label = 'Back' }) {
  const navigate = useNavigate()

  const handleClick = () => {
    if (to) {
      navigate(to)
    } else {
      navigate(-1)
    }
  }

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-2 text-[#0D7377] font-['DM_Sans'] font-medium hover:opacity-75 transition-opacity"
    >
      <ArrowLeft size={18} />
      {label}
    </button>
  )
}
