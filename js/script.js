// Exercício 2: Classe Aluno com atributos, construtor e métodos
class Aluno {
    constructor(nome, idade, curso, notaFinal) {
        this.nome = nome;
        this.idade = idade;
        this.curso = curso;
        this.notaFinal = notaFinal;
        this.id = Date.now() + Math.random(); // ID único para cada aluno
    }

    // Método que verifica se o aluno está aprovado
    isAprovado() {
        return this.notaFinal >= 7;
    }

    // Método que retorna os dados do aluno formatados
    toString() {
        const status = this.isAprovado() ? 'Aprovado' : 'Reprovado';
        return `Nome: ${this.nome}, Idade: ${this.idade}, Curso: ${this.curso}, Nota: ${this.notaFinal}, Status: ${status}`;
    }
}

// Array para armazenar os alunos
let alunos = [];
let alunoEditando = null;

// Elementos do DOM
const formAluno = document.getElementById('formAluno');
const btnCadastrar = document.getElementById('btnCadastrar');
const btnCancelar = document.getElementById('btnCancelar');
const corpoTabela = document.getElementById('corpoTabela');
const mensagemVazia = document.getElementById('mensagemVazia');
const resultadoRelatorio = document.getElementById('resultadoRelatorio');

// Exercício 3: Eventos com addEventListener, funções anônimas e arrow functions
document.addEventListener('DOMContentLoaded', () => {
    console.log('Sistema de cadastro de alunos carregado!');
    
    // Event listener para o formulário usando função anônima
    formAluno.addEventListener('submit', function(event) {
        event.preventDefault();
        salvarAluno();
    });

    // Event listeners para botões de relatório usando arrow functions
    document.getElementById('btnAlunosAprovados').addEventListener('click', () => listarAlunosAprovados());
    document.getElementById('btnMediaNotas').addEventListener('click', () => calcularMediaNotas());
    document.getElementById('btnMediaIdades').addEventListener('click', () => calcularMediaIdades());
    document.getElementById('btnOrdenarNomes').addEventListener('click', () => ordenarPorNome());
    document.getElementById('btnAlunosPorCurso').addEventListener('click', () => mostrarAlunosPorCurso());

    // Event listener para botão cancelar
    btnCancelar.addEventListener('click', () => {
        cancelarEdicao();
        alert('Edição cancelada!');
    });

    // Renderizar tabela inicial
    renderizarTabela();
});

// Função para salvar aluno (criar ou editar)
const salvarAluno = () => {
    const nome = document.getElementById('nome').value.trim();
    const idade = parseInt(document.getElementById('idade').value);
    const curso = document.getElementById('curso').value;
    const notaFinal = parseFloat(document.getElementById('notaFinal').value);

    // Validações
    if (!nome || !idade || !curso || isNaN(notaFinal)) {
        alert('Por favor, preencha todos os campos corretamente!');
        return;
    }

    if (notaFinal < 0 || notaFinal > 10) {
        alert('A nota final deve estar entre 0 e 10!');
        return;
    }

    if (alunoEditando) {
        // Editando aluno existente
        const index = alunos.findIndex(aluno => aluno.id === alunoEditando.id);
        if (index !== -1) {
            alunos[index] = new Aluno(nome, idade, curso, notaFinal);
            alunos[index].id = alunoEditando.id; // Manter o mesmo ID
            alert('Aluno editado com sucesso!');
            console.log('Aluno editado:', alunos[index].toString());
        }
        cancelarEdicao();
    } else {
        // Criando novo aluno
        const novoAluno = new Aluno(nome, idade, curso, notaFinal);
        alunos.push(novoAluno);
        alert('Aluno cadastrado com sucesso!');
        console.log('Novo aluno cadastrado:', novoAluno.toString());
    }

    formAluno.reset();
    renderizarTabela();
};

// Função para editar aluno
const editarAluno = (id) => {
    const aluno = alunos.find(a => a.id === id);
    if (aluno) {
        document.getElementById('nome').value = aluno.nome;
        document.getElementById('idade').value = aluno.idade;
        document.getElementById('curso').value = aluno.curso;
        document.getElementById('notaFinal').value = aluno.notaFinal;
        
        alunoEditando = aluno;
        btnCadastrar.textContent = 'Atualizar';
        btnCancelar.style.display = 'inline-block';
        
        alert('Modo de edição ativado!');
        console.log('Editando aluno:', aluno.toString());
    }
};

// Função para cancelar edição
const cancelarEdicao = () => {
    alunoEditando = null;
    btnCadastrar.textContent = 'Cadastrar';
    btnCancelar.style.display = 'none';
    formAluno.reset();
};

// Função para excluir aluno
const excluirAluno = (id) => {
    const aluno = alunos.find(a => a.id === id);
    if (aluno && confirm(`Tem certeza que deseja excluir o aluno ${aluno.nome}?`)) {
        alunos = alunos.filter(a => a.id !== id);
        alert('Aluno excluído com sucesso!');
        console.log('Aluno excluído:', aluno.toString());
        renderizarTabela();
    }
};

// Função para renderizar a tabela
const renderizarTabela = () => {
    corpoTabela.innerHTML = '';
    
    if (alunos.length === 0) {
        mensagemVazia.style.display = 'block';
        return;
    }
    
    mensagemVazia.style.display = 'none';
    
    alunos.forEach(aluno => {
        const linha = document.createElement('tr');
        const statusClass = aluno.isAprovado() ? 'aprovado' : 'reprovado';
        const statusTexto = aluno.isAprovado() ? 'Aprovado' : 'Reprovado';
        
        linha.innerHTML = `
            <td>${aluno.nome}</td>
            <td>${aluno.idade}</td>
            <td>${aluno.curso}</td>
            <td>${aluno.notaFinal}</td>
            <td class="${statusClass}">${statusTexto}</td>
            <td>
                <button onclick="editarAluno(${aluno.id})">Editar</button>
                <button onclick="excluirAluno(${aluno.id})">Excluir</button>
            </td>
        `;
        
        corpoTabela.appendChild(linha);
    });
};

// Exercício 4: Relatórios com filter, map, reduce, sort

// Função para listar alunos aprovados usando filter
const listarAlunosAprovados = () => {
    const aprovados = alunos.filter(aluno => aluno.isAprovado());
    
    if (aprovados.length === 0) {
        resultadoRelatorio.innerHTML = '<h3>Alunos Aprovados</h3><p>Nenhum aluno aprovado encontrado.</p>';
        return;
    }
    
    const listaAprovados = aprovados.map(aluno => `<li>${aluno.nome} - Nota: ${aluno.notaFinal}</li>`).join('');
    resultadoRelatorio.innerHTML = `
        <h3>Alunos Aprovados (${aprovados.length})</h3>
        <ul>${listaAprovados}</ul>
    `;
    
    console.log('Alunos aprovados:', aprovados.map(a => a.toString()));
};

// Função para calcular média das notas usando reduce
const calcularMediaNotas = () => {
    if (alunos.length === 0) {
        resultadoRelatorio.innerHTML = '<h3>Média das Notas</h3><p>Nenhum aluno cadastrado.</p>';
        return;
    }
    
    const somaNotas = alunos.reduce((soma, aluno) => soma + aluno.notaFinal, 0);
    const media = (somaNotas / alunos.length).toFixed(2);
    
    resultadoRelatorio.innerHTML = `
        <h3>Média das Notas</h3>
        <p>Média geral: <strong>${media}</strong></p>
        <p>Total de alunos: ${alunos.length}</p>
    `;
    
    console.log(`Média das notas: ${media}`);
};

// Função para calcular média das idades usando reduce
const calcularMediaIdades = () => {
    if (alunos.length === 0) {
        resultadoRelatorio.innerHTML = '<h3>Média das Idades</h3><p>Nenhum aluno cadastrado.</p>';
        return;
    }
    
    const somaIdades = alunos.reduce((soma, aluno) => soma + aluno.idade, 0);
    const media = (somaIdades / alunos.length).toFixed(1);
    
    resultadoRelatorio.innerHTML = `
        <h3>Média das Idades</h3>
        <p>Média geral: <strong>${media} anos</strong></p>
        <p>Total de alunos: ${alunos.length}</p>
    `;
    
    console.log(`Média das idades: ${media} anos`);
};

// Função para ordenar alunos por nome usando sort
const ordenarPorNome = () => {
    if (alunos.length === 0) {
        resultadoRelatorio.innerHTML = '<h3>Alunos Ordenados por Nome</h3><p>Nenhum aluno cadastrado.</p>';
        return;
    }
    
    const alunosOrdenados = [...alunos].sort((a, b) => a.nome.localeCompare(b.nome));
    const listaNomes = alunosOrdenados.map((aluno, index) => 
        `<li>${index + 1}. ${aluno.nome} (${aluno.curso})</li>`
    ).join('');
    
    resultadoRelatorio.innerHTML = `
        <h3>Alunos Ordenados por Nome</h3>
        <ol>${listaNomes}</ol>
    `;
    
    console.log('Alunos ordenados por nome:', alunosOrdenados.map(a => a.nome));
};

// Função para mostrar quantidade de alunos por curso usando reduce
const mostrarAlunosPorCurso = () => {
    if (alunos.length === 0) {
        resultadoRelatorio.innerHTML = '<h3>Alunos por Curso</h3><p>Nenhum aluno cadastrado.</p>';
        return;
    }
    
    const alunosPorCurso = alunos.reduce((acc, aluno) => {
        acc[aluno.curso] = (acc[aluno.curso] || 0) + 1;
        return acc;
    }, {});
    
    const listaCursos = Object.entries(alunosPorCurso)
        .map(([curso, quantidade]) => `<li><strong>${curso}:</strong> ${quantidade} aluno(s)</li>`)
        .join('');
    
    resultadoRelatorio.innerHTML = `
        <h3>Quantidade de Alunos por Curso</h3>
        <ul>${listaCursos}</ul>
    `;
    
    console.log('Alunos por curso:', alunosPorCurso);
};

// Função para adicionar alguns dados de exemplo (opcional)
const adicionarDadosExemplo = () => {
    const exemplos = [
        new Aluno('João Silva', 20, 'JavaScript', 8.5),
        new Aluno('Maria Santos', 22, 'Python', 6.0),
        new Aluno('Pedro Oliveira', 19, 'Java', 9.2),
        new Aluno('Ana Costa', 21, 'JavaScript', 7.8)
    ];
    
    alunos.push(...exemplos);
    renderizarTabela();
    console.log('Dados de exemplo adicionados!');
};

// Descomente a linha abaixo para adicionar dados de exemplo automaticamente
// adicionarDadosExemplo();