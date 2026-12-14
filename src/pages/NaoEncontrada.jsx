import { Link } from 'react-router-dom'

// Rota path="*" no App: qualquer endereço que sobrou cai aqui,
//caso não exista, mostra a página de erro
export default function NaoEncontrada() {
  return (
    <div className="mx-auto mt-2 max-w-120">
      <h1 className="text-[26px]">Página não encontrada</h1>
      <p className="mt-1.5 mb-3.5 text-[14px] text-ink-soft">O endereço digitado não existe.</p>
      <Link to="/" className="text-[14px] text-teal-deep">← Voltar para o início</Link>
    </div>
  )
}
