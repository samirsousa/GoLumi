import {
  ACCESSORY_POSE,
  accessoryOptions,
  basePoses,
  furOptions,
  type AccessoryOption,
  type BasePose,
  type FurOption,
} from '../../data/wardrobe'
import { useFeedback } from '../../hooks/useFeedback'
import { useLumiStore } from '../../store/useLumiStore'
import { useLumiPush } from '../../store/useLumiPush'

// Pelagem, acessório e pose da Lumi, todos gratuitos
export default function Wardrobe() {
  const { furKey, accessoryKey, basePoseKey, activeEpicId, setFur, setAccessory, equipBasePose } = useLumiStore()
  const showPush = useLumiPush((s) => s.show)
  const fx = useFeedback()

  function chooseFur(fur: FurOption) {
    setFur(fur.key)
    fx('tap')
  }

  function chooseAccessory(acc: AccessoryOption) {
    setAccessory(acc.key)
    fx('tap')
  }

  function choosePose(pose: BasePose) {
    const hadAccessory = accessoryKey !== 'none' && pose.key !== ACCESSORY_POSE
    equipBasePose(pose.key)
    fx('tap')
    if (hadAccessory) showPush('Os acessórios só existem na pose padrão e foram guardados.')
  }

  return (
    <section className="panel">
      <h2>Visual da Lumi</h2>
      <h3>Pelagem</h3>
      <div className="creator-swatches">
        {furOptions.map((fur) => (
          <button
            key={fur.key}
            type="button"
            className={`swatch-btn${furKey === fur.key ? ' active' : ''}`}
            aria-pressed={furKey === fur.key}
            onClick={() => chooseFur(fur)}
          >
            <span className="fur-swatch-dot" style={{ background: fur.swatch }} />
            {fur.label}
          </button>
        ))}
      </div>
      <h3>Acessório</h3>
      <div className="creator-swatches">
        {accessoryOptions.map((acc) => (
          <button
            key={acc.key}
            type="button"
            className={`swatch-btn${accessoryKey === acc.key ? ' active' : ''}`}
            aria-pressed={accessoryKey === acc.key}
            onClick={() => chooseAccessory(acc)}
          >
            {acc.label}
          </button>
        ))}
      </div>
      <h3>Pose</h3>
      <div className="creator-swatches">
        {basePoses.map((pose) => {
          // Com uma fantasia equipada, nenhuma pose fica marcada
          const active = !activeEpicId && basePoseKey === pose.key
          return (
            <button
              key={pose.key}
              type="button"
              className={`swatch-btn${active ? ' active' : ''}`}
              aria-pressed={active}
              onClick={() => choosePose(pose)}
            >
              {pose.label}
            </button>
          )
        })}
      </div>
    </section>
  )
}
