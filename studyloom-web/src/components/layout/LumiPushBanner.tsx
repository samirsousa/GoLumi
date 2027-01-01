import { useNavigate } from 'react-router-dom'
import { useLumiPush } from '../../store/useLumiPush'
import LumiAvatar from '../lumi/LumiAvatar'

export default function LumiPushBanner() {
  const navigate = useNavigate()
  const { message, visible, hide } = useLumiPush()

  function handleClick() {
    hide()
    navigate('/quiz')
  }

  return (
    <div
      className={`lumi-push-banner${visible ? ' visible' : ''}`}
      onClick={handleClick}
      role="status"
      aria-live="polite"
    >
      <div className="push-avatar-wrap">
        <LumiAvatar alt="Lumi" />
      </div>
      <div className="push-content">
        <p className="push-text">{message}</p>
      </div>
    </div>
  )
}