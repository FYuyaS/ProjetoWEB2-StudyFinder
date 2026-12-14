import { Outlet } from 'react-router-dom'
import Topo from './Topo.jsx'

// Layout com Outlet: o cabeçalho fica fixo e a tela da rota entra no meio
export default function Layout({ usuario }) {
  return (
    <>
      <Topo usuario={usuario} />
      <main>
        <Outlet />
      </main>
    </>
  )
}
