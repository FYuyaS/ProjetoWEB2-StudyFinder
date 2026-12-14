import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Cadastro from './pages/Cadastro.jsx'
import BuscaGrupos from './pages/BuscaGrupos.jsx'
import CriarGrupo from './pages/CriarGrupo.jsx'
import Grupo from './pages/Grupo.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'
import { usuarioInicial, gruposIniciais, sessoesIniciais } from './data/dados.js'

export default function App() {
  //Aqui fica o useState, nele que os dados vão ficar, e são usados para renderizar a página
  const [usuario, setUsuario] = useState(usuarioInicial)
  const [grupos, setGrupos] = useState(gruposIniciais)
  const [sessoes, setSessoes] = useState(sessoesIniciais)

  // Tabela de rotas: cada endereço abre uma tela usando BrowserRouter
  // Separação entre rotas, /, cadastro usam cabeçalho, no layout
  //as outras não usam e são colocadas como rotas separadas
  //O layout é chamado com usuário como param
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route element={<Layout usuario={usuario} />}>
            <Route path="/" element={<Home grupos={grupos} sessoes={sessoes} />} />
            <Route path="/cadastro" element={<Cadastro aoSalvar={setUsuario} />} />
            <Route path="*" element={<NaoEncontrada />} />
          </Route>
          <Route path="/busca" element={<BuscaGrupos grupos={grupos} setGrupos={setGrupos} />} />
          <Route path="/criar-grupo" element={<CriarGrupo grupos={grupos} setGrupos={setGrupos} />} />
          <Route path="/grupos/:id" element={<Grupo grupos={grupos} sessoes={sessoes} setSessoes={setSessoes} />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
