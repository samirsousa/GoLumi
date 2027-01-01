import type { EpicCostume } from '../../data/wardrobe'
import { useEpicCostumes } from '../../hooks/useEpicCostumes'

export default function EpicCostumeCard({ costume }: { costume: EpicCostume }) {
  const { isEquipped, equip, buttonLabel } = useEpicCostumes()
  const equipped = isEquipped(costume)

  return (
    <div className={`epic-costume-card${equipped ? ' equipped' : ''}`}>
      <div className="epic-costume-thumb">
        <img src={costume.imgPath} alt={costume.imgAlt} />
      </div>
      <strong>{costume.cardTitle}</strong>
      <p className="diagnosis-detail">{costume.unlockReq}</p>
      <button type="button" className="epic-action-btn" disabled={equipped} onClick={() => equip(costume)}>
        {buttonLabel(costume)}
      </button>
    </div>
  )
}
