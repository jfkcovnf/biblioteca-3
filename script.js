"use strict";


/* =========================================
   LOGIN
========================================= */

const USUARIO_CORRETO = "admin";
const SENHA_CORRETA = "123456";

const CHAVE_LOGIN = "biblioteca_logado";


document.addEventListener(
    "DOMContentLoaded",
    iniciarLogin
);


function iniciarLogin() {

    const telaLogin =
        document.getElementById(
            "telaLogin"
        );


    const sistema =
        document.getElementById(
            "sistemaBiblioteca"
        );


    const formLogin =
        document.getElementById(
            "formLogin"
        );


    const mostrarSenha =
        document.getElementById(
            "mostrarSenha"
        );


    const btnSair =
        document.getElementById(
            "btnSair"
        );


    if (
        sessionStorage.getItem(
            CHAVE_LOGIN
        ) === "true"
    ) {

        entrarNoSistema();

    } else {

        if (telaLogin) {

            telaLogin.style.display =
                "flex";

        }

        if (sistema) {

            sistema.classList.remove(
                "sistema-visivel"
            );

            sistema.classList.add(
                "sistema-oculto"
            );

        }

    }


    if (formLogin) {

        formLogin.addEventListener(
            "submit",
            fazerLogin
        );

    }


    if (mostrarSenha) {

        mostrarSenha.addEventListener(
            "click",
            alternarSenha
        );

    }


    if (btnSair) {

        btnSair.addEventListener(
            "click",
            sairSistema
        );

    }

}


function fazerLogin(event) {

    event.preventDefault();


    const usuario =
        document
            .getElementById(
                "usuarioLogin"
            )
            .value
            .trim();


    const senha =
        document
            .getElementById(
                "senhaLogin"
            )
            .value;


    const erro =
        document.getElementById(
            "erroLogin"
        );


    if (
        usuario === USUARIO_CORRETO &&
        senha === SENHA_CORRETA
    ) {

        sessionStorage.setItem(
            CHAVE_LOGIN,
            "true"
        );


        if (erro) {

            erro.textContent = "";

        }


        entrarNoSistema();

    } else {

        if (erro) {

            erro.textContent =
                "Usuário ou senha incorretos.";

        }

    }

}


function entrarNoSistema() {

    const telaLogin =
        document.getElementById(
            "telaLogin"
        );


    const sistema =
        document.getElementById(
            "sistemaBiblioteca"
        );


    if (telaLogin) {

        telaLogin.style.display =
            "none";

    }


    if (sistema) {

        sistema.classList.remove(
            "sistema-oculto"
        );

        sistema.classList.add(
            "sistema-visivel"
        );

    }


    iniciarBiblioteca();

}


function sairSistema() {

    sessionStorage.removeItem(
        CHAVE_LOGIN
    );


    const sistema =
        document.getElementById(
            "sistemaBiblioteca"
        );


    const telaLogin =
        document.getElementById(
            "telaLogin"
        );


    if (sistema) {

        sistema.classList.remove(
            "sistema-visivel"
        );

        sistema.classList.add(
            "sistema-oculto"
        );

    }


    if (telaLogin) {

        telaLogin.style.display =
            "flex";

    }


    const usuario =
        document.getElementById(
            "usuarioLogin"
        );


    const senha =
        document.getElementById(
            "senhaLogin"
        );


    const erro =
        document.getElementById(
            "erroLogin"
        );


    if (usuario) {
        usuario.value = "";
    }


    if (senha) {
        senha.value = "";
    }


    if (erro) {
        erro.textContent = "";
    }

}


function alternarSenha() {

    const campo =
        document.getElementById(
            "senhaLogin"
        );


    const botao =
        document.getElementById(
            "mostrarSenha"
        );


    if (!campo) {
        return;
    }


    if (
        campo.type === "password"
    ) {

        campo.type = "text";


        if (botao) {
            botao.textContent = "🙈";
        }

    } else {

        campo.type = "password";


        if (botao) {
            botao.textContent = "👁️";
        }

    }

}


/* =========================================
   BIBLIOTECA
========================================= */

const CHAVES = {

    alunos:
        "biblioteca_alunos",

    livros:
        "biblioteca_livros",

    emprestimos:
        "biblioteca_emprestimos"

};


let alunos =
    carregarDados(
        CHAVES.alunos
    );


let livros =
    carregarDados(
        CHAVES.livros
    );


let emprestimos =
    carregarDados(
        CHAVES.emprestimos
    );


let timeoutNotificacao = null;


/* =========================================
   INICIALIZAÇÃO
========================================= */

function iniciarBiblioteca() {

    corrigirDadosAntigos();

    configurarNavegacao();

    configurarFormularios();

    configurarModal();

    configurarPesquisa();

    atualizarDataAtual();

    definirDatas();

    renderTudo();

}


/* =========================================
   NAVEGAÇÃO
========================================= */

function configurarNavegacao() {

    const botoes =
        document.querySelectorAll(
            ".menu-btn"
        );


    botoes.forEach(botao => {

        botao.addEventListener(
            "click",
            () => {

                const secao =
                    botao.dataset.section;

                mostrarSecao(
                    secao,
                    botao
                );

            }
        );

    });

}


function mostrarSecao(
    id,
    botao = null
) {

    document
        .querySelectorAll(".section")
        .forEach(secao => {

            secao.classList.remove(
                "active"
            );

        });


    const secao =
        document.getElementById(id);


    if (!secao) {
        return;
    }


    secao.classList.add(
        "active"
    );


    document
        .querySelectorAll(".menu-btn")
        .forEach(btn => {

            btn.classList.remove(
                "active"
            );

        });


    if (botao) {

        botao.classList.add(
            "active"
        );

    } else {

        const menuBotao =
            document.querySelector(
                `.menu-btn[data-section="${id}"]`
            );


        if (menuBotao) {

            menuBotao.classList.add(
                "active"
            );

        }

    }


    const titulos = {

        dashboard:
            "Dashboard",

        alunos:
            "Alunos",

        livros:
            "Livros",

        emprestimos:
            "Empréstimos"

    };


    const titulo =
        document.getElementById(
            "tituloPagina"
        );


    if (titulo) {

        titulo.textContent =
            titulos[id] ||
            "Biblioteca";

    }


    renderTudo();

}


/* =========================================
   DATA ATUAL
========================================= */

function atualizarDataAtual() {

    const elemento =
        document.getElementById(
            "dataAtual"
        );


    if (!elemento) {
        return;
    }


    elemento.textContent =
        new Date().toLocaleDateString(
            "pt-BR",
            {
                weekday: "long",
                day: "2-digit",
                month: "long",
                year: "numeric"
            }
        );

}


/* =========================================
   FORMULÁRIOS
========================================= */

function configurarFormularios() {

    const formAluno =
        document.getElementById(
            "formAluno"
        );


    if (formAluno) {

        formAluno.addEventListener(
            "submit",
            cadastrarAluno
        );

    }


    const formLivro =
        document.getElementById(
            "formLivro"
        );


    if (formLivro) {

        formLivro.addEventListener(
            "submit",
            cadastrarLivro
        );

    }


    const formEmprestimo =
        document.getElementById(
            "formEmprestimo"
        );


    if (formEmprestimo) {

        formEmprestimo.addEventListener(
            "submit",
            registrarEmprestimo
        );

    }

}


/* =========================================
   ALUNOS
========================================= */

function cadastrarAluno(event) {

    event.preventDefault();


    const nome =
        document
            .getElementById("nomeAluno")
            .value
            .trim();


    const cgm =
        document
            .getElementById("cgmAluno")
            .value
            .trim();


    const email =
        document
            .getElementById("emailAluno")
            .value
            .trim();


    const telefone =
        document
            .getElementById("telefoneAluno")
            .value
            .trim();


    if (
        !nome ||
        !cgm ||
        !email ||
        !telefone
    ) {

        mostrarNotificacao(
            "Preencha todos os campos obrigatórios.",
            "erro"
        );

        return;

    }


    const cgmExiste =
        alunos.some(
            aluno =>
                normalizarTexto(
                    aluno.cgm
                ) ===
                normalizarTexto(cgm)
        );


    if (cgmExiste) {

        mostrarNotificacao(
            "Já existe um aluno com esse CGM.",
            "erro"
        );

        return;

    }


    if (!validarEmail(email)) {

        mostrarNotificacao(
            "Digite um e-mail válido.",
            "erro"
        );

        return;

    }


    const aluno = {

        id:
            gerarID("ALU"),

        nome,

        cgm,

        email,

        telefone

    };


    alunos.push(aluno);


    if (!salvarDados()) {

        alunos.pop();

        return;

    }


    event.target.reset();

    renderTudo();


    mostrarNotificacao(
        "Aluno cadastrado com sucesso!"
    );

}


function renderAlunos() {

    const tabela =
        document.getElementById(
            "tabelaAlunos"
        );


    const contador =
        document.getElementById(
            "contadorAlunos"
        );


    if (!tabela) {
        return;
    }


    if (contador) {

        contador.textContent =
            `${alunos.length} ${
                alunos.length === 1
                    ? "aluno"
                    : "alunos"
            }`;

    }


    if (alunos.length === 0) {

        tabela.innerHTML = `
            <tr>
                <td colspan="6" class="empty">
                    Nenhum aluno cadastrado.
                </td>
            </tr>
        `;

        return;

    }


    tabela.innerHTML =
        alunos.map(
            aluno => `

            <tr>

                <td>
                    <strong>
                        ${escapeHTML(aluno.id)}
                    </strong>
                </td>

                <td>
                    ${escapeHTML(aluno.nome)}
                </td>

                <td>
                    ${escapeHTML(aluno.cgm)}
                </td>

                <td>
                    ${escapeHTML(aluno.email)}
                </td>

                <td>
                    ${escapeHTML(aluno.telefone)}
                </td>

                <td>

                    <button
                        class="btn btn-danger btn-small"
                        data-action="excluir-aluno"
                        data-id="${escapeHTML(aluno.id)}"
                    >
                        Excluir
                    </button>

                </td>

            </tr>

        `
        ).join("");


    tabela
        .querySelectorAll(
            '[data-action="excluir-aluno"]'
        )
        .forEach(botao => {

            botao.addEventListener(
                "click",
                () => {

                    excluirAluno(
                        botao.dataset.id
                    );

                }
            );

        });

}


function excluirAluno(id) {

    const aluno =
        alunos.find(
            item =>
                item.id === id
        );


    if (!aluno) {

        mostrarNotificacao(
            "Aluno não encontrado.",
            "erro"
        );

        return;

    }


    const possuiAtivo =
        emprestimos.some(
            emprestimo =>
                emprestimo.alunoId === id &&
                emprestimo.status ===
                    "Ativo"
        );


    if (possuiAtivo) {

        mostrarNotificacao(
            "Não é possível excluir um aluno com empréstimo ativo.",
            "erro"
        );

        return;

    }


    const possuiHistorico =
        emprestimos.some(
            emprestimo =>
                emprestimo.alunoId === id
        );


    if (possuiHistorico) {

        mostrarNotificacao(
            "Este aluno possui histórico de empréstimos e não pode ser excluído.",
            "erro"
        );

        return;

    }


    if (
        !confirm(
            `Deseja excluir o aluno "${aluno.nome}"?`
        )
    ) {

        return;

    }


    alunos =
        alunos.filter(
            item =>
                item.id !== id
        );


    salvarDados();

    renderTudo();


    mostrarNotificacao(
        "Aluno excluído com sucesso."
    );

}


/* =========================================
   LIVROS
========================================= */

function cadastrarLivro(event) {

    event.preventDefault();


    const titulo =
        document
            .getElementById("tituloLivro")
            .value
            .trim();


    const autor =
        document
            .getElementById("autorLivro")
            .value
            .trim();


    const isbn =
        document
            .getElementById("isbnLivro")
            .value
            .trim();


    const ano =
        document
            .getElementById("anoLivro")
            .value
            .trim();


    if (!titulo || !autor) {

        mostrarNotificacao(
            "Preencha o título e o autor.",
            "erro"
        );

        return;

    }


    if (
        isbn &&
        !validarISBN(isbn)
    ) {

        mostrarNotificacao(
            "Digite um ISBN-10 ou ISBN-13 válido.",
            "erro"
        );

        return;

    }


    if (ano) {

        const anoNumero =
            Number(ano);


        const anoAtual =
            new Date().getFullYear();


        if (
            !Number.isInteger(
                anoNumero
            ) ||
            anoNumero < 1000 ||
            anoNumero > anoAtual
        ) {

            mostrarNotificacao(
                `O ano deve estar entre 1000 e ${anoAtual}.`,
                "erro"
            );

            return;

        }

    }


    if (
        isbn &&
        livros.some(
            livro =>
                livro.isbn &&
                normalizarISBN(
                    livro.isbn
                ) ===
                normalizarISBN(isbn)
        )
    ) {

        mostrarNotificacao(
            "Já existe um livro com esse ISBN.",
            "erro"
        );

        return;

    }


    const livro = {

        id:
            gerarID("LIV"),

        titulo,

        autor,

        isbn,

        ano,

        disponivel: true

    };


    livros.push(livro);


    if (!salvarDados()) {

        livros.pop();

        return;

    }


    event.target.reset();

    renderTudo();


    mostrarNotificacao(
        "Livro cadastrado com sucesso!"
    );

}


function renderLivros() {

    const tabela =
        document.getElementById(
            "tabelaLivros"
        );


    const contador =
        document.getElementById(
            "contadorLivros"
        );


    if (!tabela) {
        return;
    }


    if (contador) {

        contador.textContent =
            `${livros.length} ${
                livros.length === 1
                    ? "livro"
                    : "livros"
            }`;

    }


    if (livros.length === 0) {

        tabela.innerHTML = `
            <tr>
                <td colspan="7" class="empty">
                    Nenhum livro cadastrado.
                </td>
            </tr>
        `;

        return;

    }


    tabela.innerHTML =
        livros.map(
            livro => `

            <tr>

                <td>
                    <strong>
                        ${escapeHTML(livro.id)}
                    </strong>
                </td>

                <td>
                    ${escapeHTML(livro.titulo)}
                </td>

                <td>
                    ${escapeHTML(livro.autor)}
                </td>

                <td>
                    ${escapeHTML(
                        livro.isbn || "-"
                    )}
                </td>

                <td>
                    ${escapeHTML(
                        livro.ano || "-"
                    )}
                </td>

                <td>

                    ${
                        livro.disponivel

                            ? `
                                <span class="badge badge-active">
                                    Disponível
                                </span>
                              `

                            : `
                                <span class="badge badge-late">
                                    Emprestado
                                </span>
                              `
                    }

                </td>

                <td>

                    <button
                        class="btn btn-danger btn-small"
                        data-action="excluir-livro"
                        data-id="${escapeHTML(livro.id)}"
                    >
                        Excluir
                    </button>

                </td>

            </tr>

        `
        ).join("");


    tabela
        .querySelectorAll(
            '[data-action="excluir-livro"]'
        )
        .forEach(botao => {

            botao.addEventListener(
                "click",
                () => {

                    excluirLivro(
                        botao.dataset.id
                    );

                }
            );

        });

}


function excluirLivro(id) {

    const livro =
        livros.find(
            item =>
                item.id === id
        );


    if (!livro) {

        mostrarNotificacao(
            "Livro não encontrado.",
            "erro"
        );

        return;

    }


    if (!livro.disponivel) {

        mostrarNotificacao(
            "Não é possível excluir um livro emprestado.",
            "erro"
        );

        return;

    }


    const possuiHistorico =
        emprestimos.some(
            emprestimo =>
                emprestimo.livroId === id
        );


    if (possuiHistorico) {

        mostrarNotificacao(
            "Este livro possui histórico de empréstimos e não pode ser excluído.",
            "erro"
        );

        return;

    }


    if (
        !confirm(
            `Deseja excluir o livro "${livro.titulo}"?`
        )
    ) {

        return;

    }


    livros =
        livros.filter(
            item =>
                item.id !== id
        );


    salvarDados();

    renderTudo();


    mostrarNotificacao(
        "Livro excluído com sucesso."
    );

}


/* =========================================
   MODAL
========================================= */

function configurarModal() {

    const btnAbrir =
        document.getElementById(
            "btnNovoEmprestimo"
        );


    const btnAbrir2 =
        document.getElementById(
            "btnNovoEmprestimo2"
        );


    const btnFechar =
        document.getElementById(
            "btnFecharModal"
        );


    const btnCancelar =
        document.getElementById(
            "btnCancelarModal"
        );


    if (btnAbrir) {

        btnAbrir.addEventListener(
            "click",
            abrirModalEmprestimo
        );

    }


    if (btnAbrir2) {

        btnAbrir2.addEventListener(
            "click",
            abrirModalEmprestimo
        );

    }


    if (btnFechar) {

        btnFechar.addEventListener(
            "click",
            fecharModal
        );

    }


    if (btnCancelar) {

        btnCancelar.addEventListener(
            "click",
            fecharModal
        );

    }


    const modal =
        document.getElementById(
            "modalEmprestimo"
        );


    if (modal) {

        modal.addEventListener(
            "click",
            event => {

                if (
                    event.target === modal
                ) {

                    fecharModal();

                }

            }
        );

    }


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                const modal =
                    document.getElementById(
                        "modalEmprestimo"
                    );


                if (
                    modal &&
                    modal.classList.contains(
                        "show"
                    )
                ) {

                    fecharModal();

                }

            }

        }
    );

}


function abrirModalEmprestimo() {

    if (alunos.length === 0) {

        mostrarNotificacao(
            "Cadastre pelo menos um aluno primeiro.",
            "erro"
        );


        const botao =
            document.querySelector(
                '.menu-btn[data-section="alunos"]'
            );


        mostrarSecao(
            "alunos",
            botao
        );


        return;

    }


    const disponiveis =
        livros.filter(
            livro =>
                livro.disponivel
        );


    if (
        disponiveis.length === 0
    ) {

        mostrarNotificacao(
            "Não existem livros disponíveis.",
            "erro"
        );


        const botao =
            document.querySelector(
                '.menu-btn[data-section="livros"]'
            );


        mostrarSecao(
            "livros",
            botao
        );


        return;

    }


    atualizarSelects();

    definirDatas();


    const modal =
        document.getElementById(
            "modalEmprestimo"
        );


    if (modal) {

        modal.classList.add(
            "show"
        );

    }

}


function fecharModal() {

    const modal =
        document.getElementById(
            "modalEmprestimo"
        );


    const form =
        document.getElementById(
            "formEmprestimo"
        );


    if (modal) {

        modal.classList.remove(
            "show"
        );

    }


    if (form) {

        form.reset();

    }


    definirDatas();

}


/* =========================================
   SELECTS
========================================= */

function atualizarSelects() {

    const selectAluno =
        document.getElementById(
            "selectAluno"
        );


    const selectLivro =
        document.getElementById(
            "selectLivro"
        );


    if (
        !selectAluno ||
        !selectLivro
    ) {

        return;

    }


    selectAluno.innerHTML = `
        <option value="">
            Selecione o aluno
        </option>
    `;


    alunos.forEach(
        aluno => {

            const option =
                document.createElement(
                    "option"
                );


            option.value =
                aluno.id;


            option.textContent =
                `${aluno.nome} — CGM: ${aluno.cgm}`;


            selectAluno.appendChild(
                option
            );

        }
    );


    selectLivro.innerHTML = `
        <option value="">
            Selecione o livro
        </option>
    `;


    livros
        .filter(
            livro =>
                livro.disponivel
        )
        .forEach(
            livro => {

                const option =
                    document.createElement(
                        "option"
                    );


                option.value =
                    livro.id;


                option.textContent =
                    `${livro.titulo} — ${livro.autor}`;


                selectLivro.appendChild(
                    option
                );

            }
        );

}


/* =========================================
   EMPRÉSTIMOS
========================================= */

function registrarEmprestimo(event) {

    event.preventDefault();


    const alunoId =
        document
            .getElementById(
                "selectAluno"
            )
            .value;


    const livroId =
        document
            .getElementById(
                "selectLivro"
            )
            .value;


    const dataEmprestimo =
        document
            .getElementById(
                "dataEmprestimo"
            )
            .value;


    const dataDevolucao =
        document
            .getElementById(
                "dataDevolucao"
            )
            .value;


    const aluno =
        alunos.find(
            item =>
                item.id === alunoId
        );


    const livro =
        livros.find(
            item =>
                item.id === livroId
        );


    if (!aluno || !livro) {

        mostrarNotificacao(
            "Selecione um aluno e um livro.",
            "erro"
        );

        return;

    }


    if (
        !dataValida(dataEmprestimo) ||
        !dataValida(dataDevolucao)
    ) {

        mostrarNotificacao(
            "Informe datas válidas.",
            "erro"
        );

        return;

    }


    if (
        dataParaNumero(
            dataDevolucao
        ) <
        dataParaNumero(
            dataEmprestimo
        )
    ) {

        mostrarNotificacao(
            "A devolução não pode ser anterior ao empréstimo.",
            "erro"
        );

        return;

    }


    if (!livro.disponivel) {

        mostrarNotificacao(
            "Este livro não está disponível.",
            "erro"
        );


        atualizarSelects();

        return;

    }


    const ativo =
        emprestimos.some(
            emprestimo =>
                emprestimo.livroId ===
                    livroId &&
                emprestimo.status ===
                    "Ativo"
        );


    if (ativo) {

        livro.disponivel = false;

        salvarDados();

        atualizarSelects();


        mostrarNotificacao(
            "Este livro já possui um empréstimo ativo.",
            "erro"
        );

        return;

    }


    const emprestimo = {

        id:
            gerarID("EMP"),

        alunoId,

        livroId,

        dataEmprestimo,

        dataDevolucao,

        dataRetorno: null,

        status:
            "Ativo"

    };


    emprestimos.push(
        emprestimo
    );


    livro.disponivel =
        false;


    if (!salvarDados()) {

        emprestimos.pop();

        livro.disponivel =
            true;

        return;

    }


    fecharModal();

    renderTudo();


    mostrarNotificacao(
        "Empréstimo registrado com sucesso!"
    );

}


/* =========================================
   RENDERIZAÇÃO
========================================= */

function renderEmprestimos() {

    const tabela =
        document.getElementById(
            "tabelaEmprestimos"
        );


    const campoPesquisa =
        document.getElementById(
            "pesquisaEmprestimo"
        );


    if (
        !tabela ||
        !campoPesquisa
    ) {

        return;

    }


    const pesquisa =
        normalizarTexto(
            campoPesquisa.value
        );


    let lista =
        emprestimos.map(
            emprestimo => {

                const aluno =
                    alunos.find(
                        item =>
                            item.id ===
                            emprestimo.alunoId
                    );


                const livro =
                    livros.find(
                        item =>
                            item.id ===
                            emprestimo.livroId
                    );


                return {

                    emprestimo,

                    aluno,

                    livro

                };

            }
        );


    if (pesquisa) {

        lista =
            lista.filter(
                item => {

                    const texto =
                        [

                            item.emprestimo.id,

                            item.aluno?.nome,

                            item.aluno?.cgm,

                            item.aluno?.email,

                            item.aluno?.telefone,

                            item.livro?.titulo,

                            item.livro?.autor

                        ]
                            .filter(Boolean)
                            .join(" ");


                    return normalizarTexto(
                        texto
                    ).includes(
                        pesquisa
                    );

                }
            );

    }


    lista.sort(
        (a, b) =>
            dataParaNumero(
                b.emprestimo
                    .dataEmprestimo
            ) -
            dataParaNumero(
                a.emprestimo
                    .dataEmprestimo
            )
    );


    if (lista.length === 0) {

        tabela.innerHTML = `
            <tr>
                <td colspan="10" class="empty">
                    Nenhum empréstimo encontrado.
                </td>
            </tr>
        `;

        return;

    }


    tabela.innerHTML =
        lista.map(
            item => {

                const e =
                    item.emprestimo;

                const a =
                    item.aluno;

                const l =
                    item.livro;


                const atrasado =
                    e.status === "Ativo" &&
                    dataParaNumero(
                        e.dataDevolucao
                    ) <
                    dataParaNumero(
                        dataHojeLocal()
                    );


                let statusHTML;


                if (
                    e.status ===
                    "Devolvido"
                ) {

                    statusHTML = `
                        <span class="badge badge-returned">
                            Devolvido
                        </span>
                    `;

                } else if (atrasado) {

                    statusHTML = `
                        <span class="badge badge-late">
                            Em atraso
                        </span>
                    `;

                } else {

                    statusHTML = `
                        <span class="badge badge-active">
                            Ativo
                        </span>
                    `;

                }


                return `

                    <tr>

                        <td>
                            <strong>
                                ${escapeHTML(e.id)}
                            </strong>
                        </td>

                        <td>
                            ${escapeHTML(
                                a?.nome ||
                                "Aluno removido"
                            )}
                        </td>

                        <td>
                            ${escapeHTML(
                                a?.cgm ||
                                "-"
                            )}
                        </td>

                        <td>
                            ${escapeHTML(
                                a?.email ||
                                "-"
                            )}
                        </td>

                        <td>
                            ${escapeHTML(
                                a?.telefone ||
                                "-"
                            )}
                        </td>

                        <td>
                            ${escapeHTML(
                                l?.titulo ||
                                "Livro removido"
                            )}
                        </td>

                        <td>
                            ${formatarData(
                                e.dataEmprestimo
                            )}
                        </td>

                        <td>
                            ${formatarData(
                                e.dataDevolucao
                            )}
                        </td>

                        <td>
                            ${statusHTML}
                        </td>

                        <td>

                            ${
                                e.status ===
                                "Ativo"

                                    ? `
                                        <button
                                            class="btn btn-success btn-small"
                                            data-action="devolver"
                                            data-id="${escapeHTML(e.id)}"
                                        >
                                            Devolver
                                        </button>
                                      `

                                    : `
                                        <span class="badge badge-returned">
                                            Histórico
                                        </span>
                                      `
                            }

                        </td>

                    </tr>

                `;

            }
        ).join("");


    tabela
        .querySelectorAll(
            '[data-action="devolver"]'
        )
        .forEach(botao => {

            botao.addEventListener(
                "click",
                () => {

                    devolverLivro(
                        botao.dataset.id
                    );

                }
            );

        });

}


function devolverLivro(id) {

    const emprestimo =
        emprestimos.find(
            item =>
                item.id === id
        );


    if (!emprestimo) {

        mostrarNotificacao(
            "Empréstimo não encontrado.",
            "erro"
        );

        return;

    }


    if (
        emprestimo.status !==
        "Ativo"
    ) {

        mostrarNotificacao(
            "Este empréstimo já foi devolvido.",
            "erro"
        );

        return;

    }


    if (
        !confirm(
            "Confirmar devolução deste livro?"
        )
    ) {

        return;

    }


    emprestimo.status =
        "Devolvido";


    emprestimo.dataRetorno =
        dataHojeLocal();


    const livro =
        livros.find(
            item =>
                item.id ===
                emprestimo.livroId
        );


    if (livro) {

        livro.disponivel =
            true;

    }


    salvarDados();

    renderTudo();


    mostrarNotificacao(
        "Livro devolvido com sucesso!"
    );

}


/* =========================================
   PESQUISA
========================================= */

function configurarPesquisa() {

    const pesquisa =
        document.getElementById(
            "pesquisaEmprestimo"
        );


    if (pesquisa) {

        pesquisa.addEventListener(
            "input",
            renderEmprestimos
        );

    }

}


/* =========================================
   DASHBOARD
========================================= */

function atualizarDashboard() {

    const totalLivros =
        document.getElementById(
            "totalLivros"
        );


    const totalAlunos =
        document.getElementById(
            "totalAlunos"
        );


    const emprestimosAtivos =
        document.getElementById(
            "emprestimosAtivos"
        );


    const emprestimosAtrasados =
        document.getElementById(
            "emprestimosAtrasados"
        );


    if (totalLivros) {

        totalLivros.textContent =
            livros.length;

    }


    if (totalAlunos) {

        totalAlunos.textContent =
            alunos.length;

    }


    const ativos =
        emprestimos.filter(
            emprestimo =>
                emprestimo.status ===
                "Ativo"
        );


    if (emprestimosAtivos) {

        emprestimosAtivos.textContent =
            ativos.length;

    }


    const hoje =
        dataHojeLocal();


    const atrasados =
        ativos.filter(
            emprestimo =>
                dataParaNumero(
                    emprestimo.dataDevolucao
                ) <
                dataParaNumero(
                    hoje
                )
        );


    if (emprestimosAtrasados) {

        emprestimosAtrasados.textContent =
            atrasados.length;

    }


    renderUltimosEmprestimos();

}


function renderUltimosEmprestimos() {

    const tabela =
        document.getElementById(
            "ultimosEmprestimos"
        );


    if (!tabela) {
        return;
    }


    const ultimos =
        [...emprestimos]
            .sort(
                (a, b) =>
                    dataParaNumero(
                        b.dataEmprestimo
                    ) -
                    dataParaNumero(
                        a.dataEmprestimo
                    )
            )
            .slice(0, 5);


    if (ultimos.length === 0) {

        tabela.innerHTML = `
            <tr>
                <td colspan="5" class="empty">
                    Nenhum empréstimo realizado.
                </td>
            </tr>
        `;

        return;

    }


    tabela.innerHTML =
        ultimos.map(
            e => {

                const aluno =
                    alunos.find(
                        a =>
                            a.id ===
                            e.alunoId
                    );


                const livro =
                    livros.find(
                        l =>
                            l.id ===
                            e.livroId
                    );


                const atrasado =
                    e.status === "Ativo" &&
                    dataParaNumero(
                        e.dataDevolucao
                    ) <
                    dataParaNumero(
                        dataHojeLocal()
                    );


                let status;


                if (
                    e.status ===
                    "Devolvido"
                ) {

                    status = `
                        <span class="badge badge-returned">
                            Devolvido
                        </span>
                    `;

                } else if (atrasado) {

                    status = `
                        <span class="badge badge-late">
                            Em atraso
                        </span>
                    `;

                } else {

                    status = `
                        <span class="badge badge-active">
                            Ativo
                        </span>
                    `;

                }


                return `

                    <tr>

                        <td>
                            ${escapeHTML(e.id)}
                        </td>

                        <td>
                            ${escapeHTML(
                                aluno?.nome ||
                                "-"
                            )}
                        </td>

                        <td>
                            ${escapeHTML(
                                livro?.titulo ||
                                "-"
                            )}
                        </td>

                        <td>
                            ${formatarData(
                                e.dataEmprestimo
                            )}
                        </td>

                        <td>
                            ${status}
                        </td>

                    </tr>

                `;

            }
        ).join("");

}


/* =========================================
   DATAS
========================================= */

function dataHojeLocal() {

    const hoje =
        new Date();


    const ano =
        hoje.getFullYear();


    const mes =
        String(
            hoje.getMonth() + 1
        ).padStart(
            2,
            "0"
        );


    const dia =
        String(
            hoje.getDate()
        ).padStart(
            2,
            "0"
        );


    return `${ano}-${mes}-${dia}`;

}


function definirDatas() {

    const campoEmprestimo =
        document.getElementById(
            "dataEmprestimo"
        );


    const campoDevolucao =
        document.getElementById(
            "dataDevolucao"
        );


    if (
        !campoEmprestimo ||
        !campoDevolucao
    ) {

        return;

    }


    const hoje =
        new Date();


    const devolucao =
        new Date(
            hoje.getFullYear(),
            hoje.getMonth(),
            hoje.getDate()
        );


    devolucao.setDate(
        devolucao.getDate() + 14
    );


    campoEmprestimo.value =
        dataHojeLocal();


    campoDevolucao.value =
        converterDataInput(
            devolucao
        );

}


function converterDataInput(data) {

    const ano =
        data.getFullYear();


    const mes =
        String(
            data.getMonth() + 1
        ).padStart(
            2,
            "0"
        );


    const dia =
        String(
            data.getDate()
        ).padStart(
            2,
            "0"
        );


    return `${ano}-${mes}-${dia}`;

}


function dataValida(data) {

    if (
        typeof data !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(
            data
        )
    ) {

        return false;

    }


    const [
        ano,
        mes,
        dia
    ] =
        data
            .split("-")
            .map(Number);


    const objeto =
        new Date(
            ano,
            mes - 1,
            dia
        );


    return (
        objeto.getFullYear() === ano &&
        objeto.getMonth() === mes - 1 &&
        objeto.getDate() === dia
    );

}


function dataParaNumero(data) {

    if (
        !dataValida(data)
    ) {

        return 0;

    }


    const partes =
        data.split("-");


    return (
        Number(partes[0]) * 10000 +
        Number(partes[1]) * 100 +
        Number(partes[2])
    );

}


function formatarData(data) {

    if (
        !dataValida(data)
    ) {

        return "-";

    }


    const [
        ano,
        mes,
        dia
    ] =
        data.split("-");


    return `${dia}/${mes}/${ano}`;

}


/* =========================================
   IDs
========================================= */

function gerarID(prefixo) {

    if (
        window.crypto &&
        typeof crypto.randomUUID ===
            "function"
    ) {

        return (
            prefixo +
            "-" +
            crypto
                .randomUUID()
                .split("-")[0]
                .toUpperCase()
        );

    }


    return (
        prefixo +
        "-" +
        Date.now()
            .toString(36)
            .toUpperCase() +
        "-" +
        Math.random()
            .toString(36)
            .substring(
                2,
                8
            )
            .toUpperCase()
    );

}


/* =========================================
   LOCAL STORAGE
========================================= */

function carregarDados(chave) {

    try {

        const dados =
            localStorage.getItem(
                chave
            );


        if (!dados) {

            return [];

        }


        const resultado =
            JSON.parse(
                dados
            );


        return Array.isArray(
            resultado
        )
            ? resultado
            : [];

    } catch (erro) {

        console.error(
            "Erro ao carregar dados:",
            erro
        );


        return [];

    }

}


function salvarDados() {

    try {

        localStorage.setItem(
            CHAVES.alunos,
            JSON.stringify(
                alunos
            )
        );


        localStorage.setItem(
            CHAVES.livros,
            JSON.stringify(
                livros
            )
        );


        localStorage.setItem(
            CHAVES.emprestimos,
            JSON.stringify(
                emprestimos
            )
        );


        return true;

    } catch (erro) {

        console.error(
            "Erro ao salvar dados:",
            erro
        );


        mostrarNotificacao(
            "Não foi possível salvar os dados no navegador.",
            "erro"
        );


        return false;

    }

}


/* =========================================
   ISBN
========================================= */

function normalizarISBN(isbn) {

    return String(isbn)
        .replace(
            /[-\s]/g,
            ""
        )
        .toUpperCase();

}


function validarISBN(isbn) {

    const valor =
        normalizarISBN(
            isbn
        );


    if (
        /^[0-9]{9}[0-9X]$/
            .test(valor)
    ) {

        let soma = 0;


        for (
            let i = 0;
            i < 9;
            i++
        ) {

            soma +=
                Number(
                    valor[i]
                ) *
                (10 - i);

        }


        const ultimo =
            valor[9] === "X"
                ? 10
                : Number(
                    valor[9]
                );


        soma += ultimo;


        return soma % 11 === 0;

    }


    if (
        /^[0-9]{13}$/
            .test(valor)
    ) {

        let soma = 0;


        for (
            let i = 0;
            i < 12;
            i++
        ) {

            soma +=
                Number(
                    valor[i]
                ) *
                (
                    i % 2 === 0
                        ? 1
                        : 3
                );

        }


        const digito =
            (
                10 -
                (
                    soma % 10
                )
            ) % 10;


        return (
            digito ===
            Number(
                valor[12]
            )
        );

    }


    return false;

}


/* =========================================
   E-MAIL
========================================= */

function validarEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);

}


/* =========================================
   NORMALIZAÇÃO
========================================= */

function normalizarTexto(texto) {

    return String(
        texto || ""
    )
        .trim()
        .toLowerCase();

}


/* =========================================
   SEGURANÇA
========================================= */

function escapeHTML(texto) {

    if (
        texto === null ||
        texto === undefined
    ) {

        return "";

    }


    return String(texto)

        .replace(
            /&/g,
            "&amp;"
        )

        .replace(
            /</g,
            "&lt;"
        )

        .replace(
            />/g,
            "&gt;"
        )

        .replace(
            /"/g,
            "&quot;"
        )

        .replace(
            /'/g,
            "&#039;"
        );

}


/* =========================================
   NOTIFICAÇÕES
========================================= */

function mostrarNotificacao(
    mensagem,
    tipo = "sucesso"
) {

    const notification =
        document.getElementById(
            "notification"
        );


    if (!notification) {
        return;
    }


    notification.textContent =
        mensagem;


    notification.style.background =
        tipo === "erro"
            ? "#dc2626"
            : "#16a34a";


    notification.classList.add(
        "show"
    );


    clearTimeout(
        timeoutNotificacao
    );


    timeoutNotificacao =
        setTimeout(
            () => {

                notification.classList.remove(
                    "show"
                );

            },
            3000
        );

}


/* =========================================
   INTEGRIDADE DOS DADOS
========================================= */

function corrigirDadosAntigos() {

    alunos =
        alunos.filter(
            aluno =>
                aluno &&
                aluno.id &&
                aluno.nome &&
                aluno.cgm
        );


    livros =
        livros.filter(
            livro =>
                livro &&
                livro.id &&
                livro.titulo &&
                livro.autor
        );


    emprestimos =
        emprestimos.filter(
            emprestimo =>
                emprestimo &&
                emprestimo.id &&
                emprestimo.alunoId &&
                emprestimo.livroId &&
                emprestimo.dataEmprestimo &&
                emprestimo.dataDevolucao
        );


    emprestimos.forEach(
        emprestimo => {

            if (
                emprestimo.status !==
                    "Ativo" &&
                emprestimo.status !==
                    "Devolvido"
            ) {

                emprestimo.status =
                    "Ativo";

            }


            if (
                !Object.prototype
                    .hasOwnProperty.call(
                        emprestimo,
                        "dataRetorno"
                    )
            ) {

                emprestimo.dataRetorno =
                    null;

            }

        }
    );


    sincronizarDisponibilidadeLivros();

    salvarDados();

}


/* =========================================
   SINCRONIZA LIVROS
========================================= */

function sincronizarDisponibilidadeLivros() {

    livros.forEach(
        livro => {

            const possuiAtivo =
                emprestimos.some(
                    emprestimo =>
                        emprestimo.livroId ===
                            livro.id &&
                        emprestimo.status ===
                            "Ativo"
                );


            livro.disponivel =
                !possuiAtivo;

        }
    );

}


/* =========================================
   RENDERIZAÇÃO GERAL
========================================= */

function renderTudo() {

    sincronizarDisponibilidadeLivros();

    renderAlunos();

    renderLivros();

    renderEmprestimos();

    atualizarDashboard();

    atualizarSelects();

}
