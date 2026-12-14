import { Link } from 'react-router-dom'

// Moldura das telas fora do Layout: seta + título + children no main
export default function Pagina({ titulo, sub, children }) {
  return (
    <>
      <header className="page-head">
        <Link className="back-link" to="/" aria-label="Voltar">←</Link>
        <div>
          <h1>{titulo}</h1>
          {sub && <div className="sub">{sub}</div>}
        </div>
      </header>
      <main>{children}</main>
    </>
  )
}
