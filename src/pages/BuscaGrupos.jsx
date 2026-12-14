import { useState } from 'react'
import Pagina from '../components/Pagina.jsx'
import { BARRA } from '../utils/cores.js'
import { membros } from '../utils/formatos.js'

export default function BuscaGrupos({ grupos: todos, setGrupos }) {
  // Campos controlados value mais onChange, igual nos exemplos de formulário
  const [texto, setTexto] = useState('')
  const [materia, setMateria] = useState('Todos')
  // Guarda ao abrir quem ainda não é meu, senão o cartão some ao clicar Participar
  const [abertos] = useState(() => todos.filter((g) => !g.participa).map((g) => g.id))
  const grupos = todos.filter((g) => abertos.includes(g.id))

  // Calculado a cada desenho, não precisa de estado nem useEffect
  const materias = [...new Set(grupos.map((g) => g.materia))]
  const busca = texto.trim().toLowerCase()
  const encontrados = grupos.filter((g) =>
    (materia === 'Todos' || g.materia === materia) &&
    `${g.nome} ${g.materia} ${g.professor}`.toLowerCase().includes(busca)
  )

  // Copia o grupo, muda participa/membros e troca na lista sem mutar o estado direto
  function alternarParticipacao(grupo) {
    const participa = !grupo.participa
    const atualizado = { ...grupo, participa, membros: grupo.membros + (participa ? 1 : -1) }
    setGrupos(todos.map((g) => (g.id === grupo.id ? atualizado : g)))
  }

  return (
    <Pagina titulo="Buscar grupos" sub="Encontre um grupo da sua matéria">
      <label className="search-box">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>
        <input
          type="search"
          placeholder="Matéria, professor ou nome do grupo"
          aria-label="Buscar grupos"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
      </label>

      <div className="chips">
        {['Todos', ...materias].map((m) => (
          <button
            key={m}
            type="button"
            className={m === materia ? 'chip active' : 'chip'}
            onClick={() => setMateria(m)}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="section-title">
        <h2>Grupos encontrados</h2>
        <span className="hint">{`${encontrados.length} ${encontrados.length === 1 ? 'resultado' : 'resultados'}`}</span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-3.5 lg:grid-cols-3">
        {encontrados.map((grupo) => (
          <div key={grupo.id} className="result-card">
            <span className={`tag-bar ${BARRA[grupo.cor]}`}></span>
            <div className="group-info">
              <h3>{grupo.nome}</h3>
              <div className="materia">{grupo.materia}</div>
              <div className="prof">{grupo.professor}</div>
              <div className="stats">{`${membros(grupo.membros)} · ${grupo.dia}, ${grupo.hora}`}</div>
            </div>
            <button
              type="button"
              className={grupo.participa ? 'btn-joined' : 'btn-join'}
              onClick={() => alternarParticipacao(grupo)}
            >
              {grupo.participa ? 'Participando ✓' : 'Participar'}
            </button>
          </div>
        ))}
      </div>

    </Pagina>
  )
}
