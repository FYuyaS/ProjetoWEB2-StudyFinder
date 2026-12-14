import { Link } from 'react-router-dom'
import { BARRA } from '../utils/cores.js'
import { diaDaSemana, hora, membros } from '../utils/formatos.js'

export default function Home({ grupos: todos, sessoes }) {
  // Só os grupos em que participa: valor calculado, não precisa de useState
  const grupos = todos.filter((g) => g.participa)

  // Ordena sessões e pega a próxima de cada grupo, find na lista já ordenada
  const porData = [...sessoes].sort((a, b) => (a.data + a.inicio).localeCompare(b.data + b.inicio))
  const proximas = grupos
    .map((grupo) => ({ grupo, sessao: porData.find((s) => s.grupoId === grupo.id) }))
    .filter((item) => item.sessao)

  return (
    <>
      <Link className="search-link search-box" to="/busca">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>
        Buscar grupos de estudo
      </Link>

      <div className="section-title">
        <h2>Meus grupos de estudo</h2>
        <span className="hint">{`${grupos.length} ${grupos.length === 1 ? 'grupo' : 'grupos'}`}</span>
      </div>

      {/* map + key: cada item da lista vira um Link */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-3.5 lg:grid-cols-3">
        {grupos.map((grupo) => (
          <Link key={grupo.id} className="group-card" to={`/grupos/${grupo.id}`}>
            <span className={`tag-bar ${BARRA[grupo.cor]}`}></span>
            <div className="group-info">
              <h3>{grupo.nome}</h3>
              <div className="materia">{grupo.materia}</div>
            </div>
            <div className="group-meta">
              <div className="next">{grupo.dia ? `${grupo.dia} · ${grupo.hora}` : 'Sem horário'}</div>
              <div className="members">{membros(grupo.membros)}</div>
            </div>
          </Link>
        ))}
        <Link className="add-group md:col-span-2 lg:col-span-1" to="/criar-grupo">+ Criar grupo de estudo</Link>
      </div>

      {/* Só desenha a seção se tiver alguma sessão */}
      {proximas.length > 0 && (
        <>
          <div className="section-title">
            <h2>Próximas sessões</h2>
            <span className="hint">Dos seus grupos</span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-3">
            {proximas.map(({ grupo, sessao }) => (
              <Link key={sessao.id} className="session-row" to={`/grupos/${grupo.id}`}>
                <span className="dot"></span>
                <div className="info">
                  <strong>{grupo.nome}</strong>
                  <span>{`${diaDaSemana(sessao.data)}, ${hora(sessao.inicio)} · ${sessao.local}`}</span>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </>
  )
}
