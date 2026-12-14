const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

export function diaDaSemana(data) {
  return DIAS[new Date(data + 'T12:00:00').getDay()]
}

export function diaDoMes(data) {
  return data.slice(8, 10)
}

export function hora(texto) {
  const [h, m] = texto.split(':')
  return m === '00' ? `${h}h` : `${h}h${m}`
}

export function membros(n) {
  return `${n} ${n === 1 ? 'membro' : 'membros'}`
}
