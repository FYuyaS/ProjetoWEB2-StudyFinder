import { Link } from 'react-router-dom'

// Cabeçalho das telas que usam Layout; Link troca a rota sem recarregar
export default function Topo({ usuario }) {
  return (
    <header className="topbar">
      <Link className="brand" to="/">StudyFinder<span>.</span></Link>
      <Link className="avatar" to="/cadastro" aria-label="Meu perfil">{usuario.nome[0]}</Link>
    </header>
  )
}
