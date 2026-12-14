import { useState } from 'react'
import { Link } from 'react-router-dom'
import Campo from '../components/Campo.jsx'

const CURSOS = [
  'Ciência da Computação',
  'Engenharia de Computação',
  'Engenharia Elétrica',
  'Matemática',
  'Física',
  'Estatística',
  'Outro (Não listado ainda...)'
]

const ANO_ATUAL = new Date().getFullYear()
const ANOS = Array.from({ length: 11 }, (_, i) => ANO_ATUAL - i)

export default function Cadastro({ aoSalvar }) {
  // aoSalvar vem do App com setUsuario filho avisa o pai pra atualizar o usuário
  // Estado = memória da tela; os campos são controlados com value e onChange
  // useState é a forma que os estados são controlados aqui
  const [nome, setNome] = useState('')
  const [curso, setCurso] = useState('')
  const [ingresso, setIngresso] = useState(ANO_ATUAL)
  const [erros, setErros] = useState({})
  const [perfil, setPerfil] = useState(null) // null = formulário; preenchido = resumo

  function validar() {
    const novosErros = {}
    if (nome.trim().length < 2) {
      novosErros.nome = 'Digite seu nome (pelo menos 2 letras).'
    }
    if (curso.trim() === '') {
      novosErros.curso = 'Informe o seu curso.'
    }
    return novosErros
  }

  function enviar(evento) {
    evento.preventDefault()

    const novosErros = validar()
    setErros(novosErros)
    if (Object.keys(novosErros).length > 0) return

    const salvo = { id: '1', nome: nome.trim(), curso: curso.trim(), ingresso }
    aoSalvar(salvo) // avisa o App: o avatar do topo muda
    setPerfil(salvo) // troca a tela para o resumo
  }

  // Duas telas na mesma função: se tem perfil, mostra o resumo
  if (perfil) {
    return (
      <div className="form-card mx-auto">
        <h2 className="mb-3 text-[19px]">Perfil criado</h2>
        <dl className="mt-0 mb-4 ml-0">
          <dt className="text-[12px] text-ink-soft">Nome</dt>
          <dd className="ml-0 mb-2.5 text-[14px]">{perfil.nome}</dd>
          <dt className="text-[12px] text-ink-soft">Curso</dt>
          <dd className="ml-0 mb-2.5 text-[14px]">{perfil.curso}</dd>
          <dt className="text-[12px] text-ink-soft">Ano de ingresso</dt>
          <dd className="ml-0 mb-2.5 text-[14px]">{perfil.ingresso}</dd>
        </dl>
        <button type="button" className="primary-btn leading-[1.5]" onClick={() => setPerfil(null)}>
          Editar perfil
        </button>
        <Link className="mt-3.5 block text-center text-[13px] text-ink-soft" to="/">← Voltar ao início</Link>
      </div>
    )
  }

  return (
    <>
      <div className="mx-auto mt-2 mb-5 max-w-120">
        <h1 className="text-[26px]">Crie seu perfil</h1>
        <p className="mt-1.5 mb-0 text-[14px] text-ink-soft">Com essas informações sugerimos grupos de estudo de pessoas parecidas com você.</p>
      </div>

      <form className="form-card mx-auto" onSubmit={enviar}>
        <Campo id="nome" rotulo="Nome" erro={erros.nome}>
          <input
            id="nome"
            type="text"
            placeholder="Como você quer ser chamado(a)"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className={erros.nome ? 'border-erro' : ''}
          />
        </Campo>

        <Campo id="curso" rotulo="Curso" erro={erros.curso}>
          <input
            id="curso"
            type="text"
            list="cursos"
            placeholder="Ex: Ciência da Computação"
            value={curso}
            onChange={(e) => setCurso(e.target.value)}
            className={erros.curso ? 'border-erro' : ''}
          />
          <datalist id="cursos">
            {CURSOS.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </Campo>

        <Campo id="ingresso" rotulo="Ano de ingresso">
          <select
            id="ingresso"
            value={ingresso}
            onChange={(e) => setIngresso(Number(e.target.value))}
          >
            {ANOS.map((ano) => (
              <option key={ano} value={ano}>{ano}</option>
            ))}
          </select>
        </Campo>

        <button type="submit" className="primary-btn leading-[1.5]">Criar perfil</button>
      </form>
    </>
  )
}
