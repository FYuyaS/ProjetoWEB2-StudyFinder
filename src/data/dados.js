// Dados iniciais: o App coloca isso no useState; F5 volta tudo pra cá
export const usuarioInicial = {"id": "1", "nome": "Felipe", "curso": "Ciência da Computação", "ingresso": 2021}

export const gruposIniciais = [
  {"id": "1", "nome": "Noturno de Cálculo", "materia": "Cálculo Diferencial e Séries", "professor": "Profa. Renata Lima", "cor": "coral", "dia": "Qua", "hora": "19h", "membros": 8, "criadoEm": "02/09", "participa": true},
  {"id": "2", "nome": "Trabalho Grupo C", "materia": "Algoritmo e Estrutura de Dados 2", "professor": "Prof. Alexandre Levada", "cor": "teal", "dia": "Qui", "hora": "14h30", "membros": 5, "criadoEm": "15/09", "participa": true},
  {"id": "3", "nome": "Revisão provas", "materia": "Álgebra Linear", "professor": "Profa. Elisa Bastos", "cor": "lavanda", "dia": "Sex", "hora": "10h", "membros": 3, "criadoEm": "21/09", "participa": true},
  {"id": "4", "nome": "Monitoria sem complicação", "materia": "Cálculo Diferencial e Séries", "professor": "Profa. Renata Lima", "cor": "coral", "dia": "Seg", "hora": "20h", "membros": 12, "criadoEm": "28/08", "participa": false},
  {"id": "5", "nome": "Fila de Heap pra estudo?", "materia": "Algoritmo e Estrutura de Dados 2", "professor": "Prof. Alexandre Levada", "cor": "teal", "dia": "Ter", "hora": "16h", "membros": 7, "criadoEm": "30/08", "participa": false},
  {"id": "6", "nome": "Turma de Sexta", "materia": "Álgebra Linear", "professor": "Prof. Nazareno", "cor": "lavanda", "dia": "Qui", "hora": "18h", "membros": 4, "criadoEm": "05/09", "participa": false},
  {"id": "7", "nome": "Álgebra em Dupla", "materia": "Álgebra Linear", "professor": "Profa. Marcos Teixeira", "cor": "mostarda", "dia": "Qua", "hora": "10h", "membros": 3, "criadoEm": "10/09", "participa": false},
  {"id": "8", "nome": "Probabilidade Aplicada", "materia": "Probabilidade", "professor": "Profa. Cláudia Reis", "cor": "teal", "dia": "Sex", "hora": "14h", "membros": 9, "criadoEm": "12/09", "participa": false},
  {"id": "9", "nome": "Integrais Sem Medo", "materia": "Cálculo Diferencial e Séries", "professor": "Profa. Vera Lúcia", "cor": "coral", "dia": "Qui", "hora": "19h", "membros": 6, "criadoEm": "18/09", "participa": false},
]

export const sessoesIniciais = [
  {"id": "1", "grupoId": "1", "titulo": "Revisão — Integrais", "data": "2026-12-09", "inicio": "19:00", "fim": "21:00", "local": "Biblioteca, sala 2", "confirmados": 6, "confirmou": false},
  {"id": "2", "grupoId": "1", "titulo": "Lista de exercícios 4", "data": "2026-12-11", "inicio": "15:00", "fim": "17:00", "local": "Online (chamada)", "confirmados": 2, "confirmou": true},
  {"id": "3", "grupoId": "3", "titulo": "Simulado — P2", "data": "2026-12-14", "inicio": "19:00", "fim": "21:30", "local": "Biblioteca, sala 2", "confirmados": 4, "confirmou": false},
  {"id": "4", "grupoId": "4", "titulo": "Dúvidas de listas", "data": "2026-12-10", "inicio": "14:30", "fim": "16:00", "local": "Online", "confirmados": 3, "confirmou": false},
]
