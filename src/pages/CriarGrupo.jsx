import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Pagina from '../components/Pagina.jsx'
import Campo from '../components/Campo.jsx'
import { COR_DA_MATERIA } from '../utils/cores.js'

const MATERIAS = [
  'Cálculo Diferencial e Séries',
  'Algoritmo e Estrutura de Dados 2',
  'Álgebra Linear',
  'Probabilidade',
  'Banco de Dados',
  'Outra',
]

export default function CriarGrupo({ grupos, setGrupos }) {
  const navegar = useNavigate() // troca de rota por código, depois do submit
  // useState controla cada campo do formulário
  const [nome, setNome] = useState('')
  const [materia, setMateria] = useState(MATERIAS[0])
  const [professor, setProfessor] = useState('')
  const [erros, setErros] = useState({})

  function enviar(evento) {
    evento.preventDefault() // evita o reload padrão do form

    const novosErros = {}
    if (nome.trim().length < 2) {
      novosErros.nome = 'Digite o nome do grupo (pelo menos 2 letras).'
    }
    setErros(novosErros)
    if (Object.keys(novosErros).length > 0) return

    // Lista antiga mais item novo spread, igual no exemplo de adicionar na lista
    const criado = {
      id: String(Date.now()),
      nome: nome.trim(),
      materia,
      professor: professor.trim(),
      cor: COR_DA_MATERIA[materia] || 'mostarda',
      membros: 1,
      criadoEm: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
      participa: true,
    }
    setGrupos([...grupos, criado])
    navegar(`/grupos/${criado.id}`)
  }

  return (
    <Pagina titulo="Criar grupo de estudo" sub="Preencha o essencial — você pode ajustar depois">
      <form className="form-card" onSubmit={enviar}>
        <Campo id="nome" rotulo="Nome do grupo" erro={erros.nome}>
          <input
            id="nome"
            type="text"
            placeholder="Ex: Noturno de Cálculo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className={erros.nome ? 'border-erro' : ''}
          />
        </Campo>

        <Campo id="materia" rotulo="Matéria">
          <select id="materia" value={materia} onChange={(e) => setMateria(e.target.value)}>
            {MATERIAS.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </Campo>

        <Campo id="professor" rotulo={<>Professor(a) <span className="opt">(opcional)</span></>}>
          <input
            id="professor"
            type="text"
            placeholder="Ex: Profa. Renata Lima"
            value={professor}
            onChange={(e) => setProfessor(e.target.value)}
          />
        </Campo>

        <button type="submit" className="primary-btn leading-[1.5]">Criar grupo</button>
        <Link className="mt-3.5 block text-center text-[13px] text-ink-soft" to="/">Cancelar</Link>
      </form>
    </Pagina>
  )
}
