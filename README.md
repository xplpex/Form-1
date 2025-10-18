# Sistema de Cadastro de Alunos

Sistema simples de cadastro de alunos com formulário HTML e JavaScript, implementando operações CRUD e relatórios.

## Funcionalidades

- Cadastro de alunos com nome, idade, curso e nota final
- Edição e exclusão de registros
- Relatórios:
  - Alunos aprovados
  - Média das notas
  - Média das idades
  - Lista em ordem alfabética
  - Contagem de alunos por curso

## Tecnologias

- HTML
- JavaScript (ES6+)
- Programação Orientada a Objetos
- Métodos de array (filter, map, reduce, sort)

## Como executar

### Sem Docker

Abra o arquivo `index.html` em qualquer navegador moderno.

### Com Docker

1. Construa a imagem Docker:
```
docker build -t cadastro-alunos .
```

2. Execute o container:
```
docker run -p 8080:80 cadastro-alunos
```

3. Acesse no navegador:
```
http://localhost:8080
```