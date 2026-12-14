// Componente reutilizável, label + children (input) e erro opcional,
//como o campo é reutilizável, ele é usado em todos os formulários
export default function Campo({ id, rotulo, erro, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{rotulo}</label>
      {children}
      {erro && <p role="alert" className="mt-1.5 mb-0 text-[12px] text-erro">{erro}</p>}
    </div>
  )
}
