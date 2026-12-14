import { useState } from 'react'
import { useParams } from 'react-router-dom'
import Pagina from '../components/Pagina.jsx'
import NovaSessao from '../components/NovaSessao.jsx'
import { BARRA } from '../utils/cores.js'
import { diaDaSemana, diaDoMes, hora, membros } from '../utils/formatos.js'

export default function Grupo({ grupos, sessoes, setSessoes }) {
  const { id } = useParams() // o :id da rota /grupos/:id
  const grupo = grupos.find((g) => g.id === id)
  const [modalAberto, setModalAberto] = useState(false)

  // Retorno antecipado se o id não existir, caso não exista, mostra a página de erro
  if (!grupo) {
    return <Pagina titulo="Grupo não encontrado"><p className="text-[14px] text-ink-soft">Esse grupo não existe.</p></Pagina>
  }

  // Agenda calculada: filtra pelo grupo e ordena, filter já devolve lista nova
  const agenda = sessoes
    .filter((s) => s.grupoId === id)
    .sort((a, b) => (a.data + a.inicio).localeCompare(b.data + b.inicio))

  // Copia a sessão, muda dois campos e troca só ela na lista
  function alternarPresenca(sessao) {
    const confirmou = !sessao.confirmou
    const atualizada = { ...sessao, confirmou, confirmados: sessao.confirmados + (confirmou ? 1 : -1) }
    setSessoes(sessoes.map((s) => (s.id === sessao.id ? atualizada : s)))
  }

  // aoCriar vem do NovaSessao filho avisa o pai pra atualizar 
  //a sessão e fecha o modal, com setSessoes
  function sessaoCriada(nova) {
    setSessoes([...sessoes, nova])
    setModalAberto(false)
  }

  return (
    <Pagina titulo={grupo.nome} sub={grupo.professor ? `${grupo.materia} · ${grupo.professor}` : grupo.materia}>
      <div className="group-banner">
        <span className={`tag-bar ${BARRA[grupo.cor]}`}></span>
        <div>
          <strong className="text-[15px]">{membros(grupo.membros)}</strong>
          <div className="mt-0.5 text-[13px] text-ink-soft">Grupo aberto para novos participantes</div>
        </div>
        <span className="count">{`Criado em ${grupo.criadoEm}`}</span>
      </div>

      <div className="section-title">
        <h2>Agenda de sessões</h2>
        <span className="hint">{agenda.length === 0 ? 'Nenhuma sessão marcada' : 'Marque presença ou crie uma nova'}</span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-3.5">
        {agenda.map((sessao) => (
          <div key={sessao.id} className="session-card">
            <div className="session-date">
              <div className="dow">{diaDaSemana(sessao.data)}</div>
              <div className="day">{diaDoMes(sessao.data)}</div>
            </div>
            <div className="session-body">
              <h3>{sessao.titulo}</h3>
              <div className="meta">{`${hora(sessao.inicio)}–${hora(sessao.fim)} · ${sessao.local} · ${sessao.confirmados} confirmados`}</div>
            </div>
            <div className="session-action">
              <button
                type="button"
                className={sessao.confirmou ? 'btn-joined' : 'btn-join'}
                onClick={() => alternarPresenca(sessao)}
              >
                {sessao.confirmou ? 'Presença confirmada ✓' : 'Confirmar presença'}
              </button>
            </div>
          </div>
        ))}

        <button type="button" className="new-session-card bg-transparent leading-[1.5] md:col-span-2" onClick={() => setModalAberto(true)}>+ Marcar nova sessão</button>
      </div>

      {/* Modal só aparece se modalAberto for true */}
      {modalAberto && <NovaSessao grupo={grupo} aoFechar={() => setModalAberto(false)} aoCriar={sessaoCriada} />}
    </Pagina>
  )
}
