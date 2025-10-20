# Sistema de Cadastro de Alunos (HTML + JavaScript)

Aplicação CRUD simples para cadastrar alunos, construída com HTML e JavaScript puro. Inclui relatórios usando métodos de array e está containerizada com Docker (Nginx).

## Funcionalidades
- Formulário com campos: `Nome`, `Idade`, `Curso (JavaScript/Python/Java)`, `Nota Final`
- Criar, editar e excluir alunos (armazenamento em memória)
- Renderização dinâmica em tabela
- Classe `Aluno` com métodos: `isAprovado()` e `toString()`
- Eventos com `addEventListener`, funções anônimas e arrow functions
- Relatórios usando `filter`, `map`, `reduce`, `sort`:
  - Alunos aprovados (nota >= 7)
  - Média das notas finais
  - Média das idades
  - Nomes ordenados alfabeticamente
  - Quantidade de alunos por curso

## Estrutura do Projeto
```
├── index.html
├── js/
│   └── script.js
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## Como Executar Localmente
- Abra `index.html` diretamente no navegador, ou
- Inicie um servidor simples a partir da raiz do projeto:
  ```bash
  python -m http.server 8000
  # Acesse http://localhost:8000
  ```

## Docker
### Usando Docker Compose (recomendado)
```bash
docker-compose up -d
# Acesse http://localhost:8080
```

### Build manual com Docker
```bash
docker build -t cadastro-alunos .
docker run -d -p 8080:80 --name cadastro-alunos-container cadastro-alunos
```

### Parar containers
```bash
docker-compose down
# ou
docker stop cadastro-alunos-container && docker rm cadastro-alunos-container
```

## Git e Push
Este projeto já está versionado em `git`. Para configurar o remoto e enviar para seu repositório:
```bash
git branch -M main
git remote add origin https://github.com/xplpex/Form-1.git
git push -u origin main
```

## Observações
- Os dados são armazenados em memória e são reiniciados ao atualizar a página.
- Para testar rapidamente, descomente a última linha em `js/script.js` para carregar dados de exemplo.