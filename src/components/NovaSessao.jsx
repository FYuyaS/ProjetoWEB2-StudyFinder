import { useState } from 'react'
import Campo from './Campo.jsx'

// aoFechar e aoCriar vêm do pai por props: o filho avisa quando precisa
export default function NovaSessao({ grupo, aoFechar, aoCriar }) {
  // Campos controlados do formulário da sessão
  const [titulo, setTitulo] = useState('')
  const [data, setData] = useState('')
  const [inicio, setInicio] = useState('19:00')
  const [fim, setFim] = useState('21:00')
  const [local, setLocal] = useState('')
  const [erros, setErros] = useState({})

  function enviar(evento) {
    evento.preventDefault()

    const novosErros = {}
    if (titulo.trim().length < 2) novosErros.titulo = 'Digite um título.'
    if (data === '') novosErros.data = 'Escolha a data.'
    if (fim <= inicio) novosErros.fim = 'O fim deve ser depois do início.'
    if (local.trim() === '') novosErros.local = 'Informe o local.'
    setErros(novosErros)
    if (Object.keys(novosErros).length > 0) return

    // Monta o objeto e devolve pro pai (Grupo) atualizar o estado
    aoCriar({
      id: String(Date.now()),
      grupoId: grupo.id,
      titulo: titulo.trim(),
      data,
      inicio,
      fim,
      local: local.trim(),
      confirmados: 0,
      confirmou: false,
    })
  }

  const borda = (erro) => (erro ? 'border-erro' : '')

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center md:items-center">
      <div className="absolute inset-0 bg-ink/55" onClick={aoFechar}></div>
      <form
        onSubmit={enviar}
        className="relative w-full max-w-120 rounded-t-[18px] bg-card p-5.5 pb-[calc(1.375rem+env(safe-area-inset-bottom,0px))] md:max-w-105 md:rounded-2xl md:p-7"
      >
        <div className="mb-1 flex items-center justify-between">
          <h2 className="text-[19px]">Nova sessão</h2>
          <button type="button" className="cursor-pointer bg-transparent p-0 text-[14px] leading-[1.5] text-ink-soft" onClick={aoFechar}>Fechar</button>
        </div>
        <p className="mt-1 mb-4.5 text-[13px] text-ink-soft">Combine um horário para o grupo {grupo.nome}.</p>

        <Campo id="titulo" rotulo="Título" erro={erros.titulo}>
          <input id="titulo" type="text" placeholder="Ex: Revisão — Limites" value={titulo} onChange={(e) => setTitulo(e.target.value)} className={borda(erros.titulo)} />
        </Campo>

        <Campo id="data" rotulo="Data" erro={erros.data}>
          <input id="data" type="date" value={data} onChange={(e) => setData(e.target.value)} className={borda(erros.data)} />
        </Campo>

        <Campo id="inicio" rotulo="Das">
          <input id="inicio" type="time" value={inicio} onChange={(e) => setInicio(e.target.value)} />
        </Campo>

        <Campo id="fim" rotulo="Até" erro={erros.fim}>
          <input id="fim" type="time" value={fim} onChange={(e) => setFim(e.target.value)} className={borda(erros.fim)} />
        </Campo>

        <Campo id="local" rotulo="Local" erro={erros.local}>
          <input id="local" type="text" placeholder="Ex: Biblioteca, sala 2 ou Online" value={local} onChange={(e) => setLocal(e.target.value)} className={borda(erros.local)} />
        </Campo>

        <button type="submit" className="primary-btn">Criar sessão</button>
      </form>
    </div>
  )
}
