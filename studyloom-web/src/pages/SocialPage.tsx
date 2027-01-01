import { useState } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useFeedback } from '../hooks/useFeedback'
import { socialApi, type CommunityPost } from '../services/social'
import { useLumiPush } from '../store/useLumiPush'

export default function SocialPage() {
  const showPush = useLumiPush((s) => s.show)
  const fx = useFeedback()
  const [sent, setSent] = useState<Set<string>>(new Set())
  const { data: posts = [], isError } = useQuery({ queryKey: ['feed'], queryFn: socialApi.listFeed })
  const cheer = useMutation({
    mutationFn: (post: CommunityPost) => socialApi.sendCheer(post.id),
    onSuccess: (_, post) => {
      setSent((prev) => new Set(prev).add(post.id))
      fx('highFive')
      showPush(`🙌 Incentivo enviado para ${post.friend}!`)
    },
    onError: () => showPush('Não foi possível enviar o incentivo. Tente de novo.'),
  })

  return (
    <section className="app-screen active" id="screen-social" aria-label="Comunidade de estudos">
      <div className="screen-title-row">
        <div>
          <h1 className="screen-heading">❤️ Comunidade Studyloom</h1>
          <p className="screen-sub">Conquistas de quem estuda com você</p>
        </div>
      </div>

      {posts.length === 0 && (
        <div className="empty-state">
          <strong>{isError ? 'Não foi possível carregar a Comunidade' : 'Ainda não há publicações'}</strong>
          <p>
            {isError
              ? 'Confira a sua conexão e tente de novo mais tarde.'
              : 'Quando outros concurseiros entrarem, as conquistas deles aparecem aqui, e você poderá mandar um incentivo.'}
          </p>
        </div>
      )}

      {posts.map((post) => {
        const done = sent.has(post.id)
        return (
          <div key={post.id} className="friend-streak-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="leader-avatar">{post.avatar}</div>
              <div>
                <div style={{ fontWeight: 900, fontSize: '0.95rem' }}>{post.title}</div>
                <div style={{ fontSize: '0.78rem', marginTop: 2, color: 'var(--text-secondary)' }}>
                  {post.detail}
                </div>
              </div>
            </div>
            <button
              type="button"
              className="high-five-btn"
              disabled={done || cheer.isPending}
              onClick={() => cheer.mutate(post)}
            >
              {done ? '🔥 Incentivo Enviado!' : '👋 Incentivar'}
            </button>
          </div>
        )
      })}
    </section>
  )
}
