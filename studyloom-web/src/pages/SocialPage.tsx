import { useState } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import ShareResult from '../components/quiz/ShareResult'
import { careerById } from '../data/careers'
import { useFeedback } from '../hooks/useFeedback'
import { socialApi, type CommunityPost } from '../services/social'
import { useGameStore } from '../store/useGameStore'
import { useLumiPush } from '../store/useLumiPush'
import { asset } from '../utils/asset'

export default function SocialPage() {
  const career = careerById(useGameStore((s) => s.careerId))
  const showPush = useLumiPush((s) => s.show)
  const fx = useFeedback()
  const [sent, setSent] = useState<Set<string>>(new Set())
  const { data: posts = [], isError } = useQuery({ queryKey: ['feed'], queryFn: socialApi.listFeed })
  const cheer = useMutation({
    mutationFn: (post: CommunityPost) => socialApi.sendCheer(post.id),
    onSuccess: (_, post) => {
      setSent((prev) => new Set(prev).add(post.id))
      fx('highFive')
      showPush(`Incentivo enviado para ${post.friend}.`)
    },
    onError: () => showPush('Não foi possível enviar o incentivo. Tente de novo.'),
  })

  return (
    <section className="app-screen active" id="screen-social" aria-label="Comunidade">
      <div className="screen-title-row">
        <div>
          <h1 className="screen-heading">Comunidade</h1>
          <p className="screen-sub">As conquistas de quem estuda com você.</p>
        </div>
      </div>

      {posts.length === 0 && (
        <section className="panel invite">
          <img src={asset('/assets/lumi-celebrate.webp')} alt="" />
          <div>
            <h2>{isError ? 'Não foi possível carregar a comunidade' : 'Chame quem vai fazer a mesma prova'}</h2>
            <p>
              {isError
                ? 'Confira a sua conexão e tente de novo mais tarde.'
                : 'As conquistas dos colegas aparecem aqui quando o GoLumi tiver contas. Por enquanto, cada um estuda no seu aparelho.'}
            </p>
            {!isError && (
              <ShareResult
                label="Convidar um colega"
                text={`Estou estudando para ${career.label} no GoLumi. Ele mostra se a sua nota passaria do mínimo do edital.`}
              />
            )}
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <ul className="feed">
          {posts.map((post) => {
            const done = sent.has(post.id)
            return (
              <li key={post.id}>
                <span className="leader-avatar">{post.avatar}</span>
                <div>
                  <strong>{post.title}</strong>
                  <p>{post.detail}</p>
                </div>
                <button
                  type="button"
                  className="quiet-btn"
                  disabled={done || cheer.isPending}
                  onClick={() => cheer.mutate(post)}
                >
                  {done ? 'Incentivo enviado' : 'Incentivar'}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
