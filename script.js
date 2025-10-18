// Exercício 2: Classe Aluno
class Aluno {
    constructor(nome, idade, curso, notaFinal) {
        this.nome = nome;
        this.idade = idade;
        this.curso = curso;
        this.notaFinal = notaFinal;
    }

    isAprovado() {
        return this.notaFinal >= 7;
    }

    toString() {
        return `Nome: ${this.nome}, Idade: ${this.idade}, Curso: ${this.curso}, Nota: ${this.notaFinal.toFixed(1)}, Situação: ${this.isAprovado() ? 'Aprovado' : 'Reprovado'}`;
    }
}

// Array para armazenar os alunos
let alunos = [];
let alunoEmEdicao = null;

// Exercício 3: Eventos, Funções Anônimas e Arrow Functions
document.addEventListener('DOMContentLoaded', () => {
    // Botões do formulário com arrow functions
    document.getElementById('btnCadastrar').addEventListener('click', () => {
        adicionarAluno();
        alert('Aluno cadastrado com sucesso!');
    });

    document.getElementById('btnAtualizar').addEventListener('click', () => {
        atualizarAluno();
        alert('Aluno atualizado com sucesso!');
    });

    document.getElementById('btnCancelar').addEventListener('click', cancelarEdicao);

    // Botões de relatórios
    document.getElementById('btnAprovados').addEventListener('click', listarAprovados);
    document.getElementById('btnMediaNotas').addEventListener('click', calcularMediaNotas);
    document.getElementById('btnMediaIdades').addEventListener('click', calcularMediaIdades);
    document.getElementById('btnOrdemAlfabetica').addEventListener('click', listarOrdemAlfabetica);
    document.getElementById('btnAlunosPorCurso').addEventListener('click', contarAlunosPorCurso);
});

// Função para adicionar um aluno à tabela
const adicionarAluno = () => {
    const nome = document.getElementById('nome').value;
    const idade = parseInt(document.getElementById('idade').value);
    const curso = document.getElementById('curso').value;
    const notaFinal = parseFloat(document.getElementById('notaFinal').value);

    if (!nome || isNaN(idade) || !curso || isNaN(notaFinal)) {
        alert('Por favor, preencha todos os campos corretamente!');
        return;
    }

    // Usando a classe Aluno
    const aluno = new Aluno(nome, idade, curso, notaFinal);
    alunos.push(aluno);
    
    atualizarTabela();
    limparFormulario();
    console.log('Aluno cadastrado com sucesso!');
};

// Função para atualizar a tabela com os dados dos alunos
const atualizarTabela = () => {
    const tabela = document.getElementById('tabelaAlunos');
    tabela.innerHTML = '';

    alunos.forEach((aluno, index) => {
        const tr = document.createElement('tr');
        
        tr.innerHTML = `
            <td>${aluno.nome}</td>
            <td>${aluno.idade}</td>
            <td>${aluno.curso}</td>
            <td>${aluno.notaFinal.toFixed(1)}</td>
            <td>${aluno.isAprovado() ? 'Aprovado' : 'Reprovado'}</td>
            <td>
                <button class="btn-editar" data-index="${index}">Editar</button>
                <button class="btn-excluir" data-index="${index}">Excluir</button>
            </td>
        `;
        
        tabela.appendChild(tr);
    });

    // Adicionando eventos aos botões da tabela
    document.querySelectorAll('.btn-editar').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            editarAluno(index);
        });
    });

    document.querySelectorAll('.btn-excluir').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            excluirAluno(index);
        });
    });
};

// Função para limpar o formulário
const limparFormulario = () => {
    document.getElementById('nome').value = '';
    document.getElementById('idade').value = '';
    document.getElementById('curso').value = '';
    document.getElementById('notaFinal').value = '';
};

// Função para editar um aluno
const editarAluno = (index) => {
    alunoEmEdicao = index;
    const aluno = alunos[index];
    
    document.getElementById('nome').value = aluno.nome;
    document.getElementById('idade').value = aluno.idade;
    document.getElementById('curso').value = aluno.curso;
    document.getElementById('notaFinal').value = aluno.notaFinal;
    
    document.getElementById('btnCadastrar').style.display = 'none';
    document.getElementById('btnAtualizar').style.display = 'inline';
    document.getElementById('btnCancelar').style.display = 'inline';
};

// Função para atualizar um aluno
const atualizarAluno = () => {
    const nome = document.getElementById('nome').value;
    const idade = parseInt(document.getElementById('idade').value);
    const curso = document.getElementById('curso').value;
    const notaFinal = parseFloat(document.getElementById('notaFinal').value);

    if (!nome || isNaN(idade) || !curso || isNaN(notaFinal)) {
        alert('Por favor, preencha todos os campos corretamente!');
        return;
    }

    alunos[alunoEmEdicao] = new Aluno(nome, idade, curso, notaFinal);

    atualizarTabela();
    cancelarEdicao();
    console.log('Aluno atualizado com sucesso!');
};

// Função para cancelar a edição
const cancelarEdicao = () => {
    alunoEmEdicao = null;
    limparFormulario();
    document.getElementById('btnCadastrar').style.display = 'inline';
    document.getElementById('btnAtualizar').style.display = 'none';
    document.getElementById('btnCancelar').style.display = 'none';
};

// Função para excluir um aluno
const excluirAluno = (index) => {
    if (confirm('Tem certeza que deseja excluir este aluno?')) {
        alunos.splice(index, 1);
        atualizarTabela();
        alert('Aluno excluído com sucesso!');
    }
};

// Exercício 4: Relatórios com filter, map, reduce, sort

// Listar alunos aprovados
const listarAprovados = () => {
    const aprovados = alunos.filter(aluno => aluno.isAprovado());
    
    exibirRelatorio('Alunos Aprovados', 
        aprovados.length > 0 
            ? aprovados.map(aluno => aluno.toString()).join('<br>') 
            : 'Nenhum aluno aprovado encontrado.');
};

// Calcular média das notas
const calcularMediaNotas = () => {
    if (alunos.length === 0) {
        exibirRelatorio('Média das Notas', 'Nenhum aluno cadastrado.');
        return;
    }
    
    const somaNotas = alunos.reduce((total, aluno) => total + aluno.notaFinal, 0);
    const media = somaNotas / alunos.length;
    
    exibirRelatorio('Média das Notas', `A média das notas finais é: ${media.toFixed(2)}`);
};

// Calcular média das idades
const calcularMediaIdades = () => {
    if (alunos.length === 0) {
        exibirRelatorio('Média das Idades', 'Nenhum aluno cadastrado.');
        return;
    }
    
    const somaIdades = alunos.reduce((total, aluno) => total + aluno.idade, 0);
    const media = somaIdades / alunos.length;
    
    exibirRelatorio('Média das Idades', `A média das idades é: ${media.toFixed(1)} anos`);
};

// Listar alunos em ordem alfabética
const listarOrdemAlfabetica = () => {
    if (alunos.length === 0) {
        exibirRelatorio('Alunos em Ordem Alfabética', 'Nenhum aluno cadastrado.');
        return;
    }
    
    const alunosOrdenados = [...alunos].sort((a, b) => a.nome.localeCompare(b.nome));
    const listaOrdenada = alunosOrdenados.map(aluno => aluno.nome).join('<br>');
    
    exibirRelatorio('Alunos em Ordem Alfabética', listaOrdenada);
};

// Contar alunos por curso
const contarAlunosPorCurso = () => {
    if (alunos.length === 0) {
        exibirRelatorio('Alunos por Curso', 'Nenhum aluno cadastrado.');
        return;
    }
    
    const cursos = {};
    
    alunos.forEach(aluno => {
        if (cursos[aluno.curso]) {
            cursos[aluno.curso]++;
        } else {
            cursos[aluno.curso] = 1;
        }
    });
    
    let resultado = '';
    for (const curso in cursos) {
        resultado += `${curso}: ${cursos[curso]} aluno(s)<br>`;
    }
    
    exibirRelatorio('Alunos por Curso', resultado);
};

// Função auxiliar para exibir relatórios
const exibirRelatorio = (titulo, conteudo) => {
    const divRelatorio = document.getElementById('resultadoRelatorio');
    divRelatorio.innerHTML = `
        <h3>${titulo}</h3>
        <div>${conteudo}</div>
    `;
};