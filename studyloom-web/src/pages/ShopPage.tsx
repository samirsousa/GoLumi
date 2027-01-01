import EpicCostumeCard from '../components/lumi/EpicCostumeCard'
import LumiAvatar from '../components/lumi/LumiAvatar'
import Wardrobe from '../components/lumi/Wardrobe'
import { epicCostumes, MAX_STREAK_FREEZES, STREAK_FREEZE_COST } from '../data/wardrobe'
import { useGameStore } from '../store/useGameStore'
import { useLumiLook } from '../store/useLumiStore'
import { useLumiPush } from '../store/useLumiPush'
import { useFeedback } from '../hooks/useFeedback'

export default function ShopPage() {
  const { totalXp, streakFreezes, buyStreakFreeze } = useGameStore()
  const look = useLumiLook()
  const showPush = useLumiPush((s) => s.show)
  const fx = useFeedback()
  const full = streakFreezes >= MAX_STREAK_FREEZES

  function buyFreeze() {
    if (buyStreakFreeze()) {
      fx('freeze')
      showPush('Congelamento ativo. Ele protege sua ofensiva por 1 dia sem estudo.')
    } else {
      showPush(`Faltam ${STREAK_FREEZE_COST - totalXp} XP para o congelamento.`)
    }
  }

  return (
    <section className="app-screen active" id="screen-shop" aria-label="Loja da Lumi">
      <div className="screen-title-row">
        <div>
          <h1 className="screen-heading">Loja da Lumi</h1>
          <p className="screen-sub">Você tem {totalXp.toLocaleString('pt-BR')} XP. Gastar aqui não muda a sua semana.</p>
        </div>
      </div>

      <div className="shop-top">
        <figure className="shop-lumi">
          <LumiAvatar alt="Lumi com o visual atual" />
          <figcaption>{look.skinTitle}</figcaption>
        </figure>
        <Wardrobe />
      </div>

      <h2 className="section-block-title">Fantasias</h2>
      <div className="epic-costumes-grid">
        {epicCostumes.map((costume) => (
          <EpicCostumeCard key={costume.id} costume={costume} />
        ))}
      </div>

      <h2 className="section-block-title">Ajuda nos estudos</h2>
      <div className="shop-item-card">
        <div>
          <strong>Congelamento de ofensiva</strong>
          <p className="diagnosis-detail">Mantém os seus dias seguidos se você ficar 1 dia sem estudar.</p>
        </div>
        <button type="button" className="shop-buy-btn" disabled={full} onClick={buyFreeze}>
          {full ? 'Ativo' : `Comprar por ${STREAK_FREEZE_COST} XP`}
        </button>
      </div>
    </section>
  )
}
