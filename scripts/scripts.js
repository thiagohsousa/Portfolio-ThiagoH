'use strict';

document.addEventListener("DOMContentLoaded", function () {

    /* ========================================
       DADOS PRINCIPAIS
    ======================================== */

    const NOME = "Thiago Henrique";

    const tituloProfissional = "Backend Developer";

    const minhaBio =
        "Sou estudante de tecnologia, concluí o curso de Desenvolvimento de Sistemas pela Proz e estou me preparando para iniciar minha graduação em Ciência da Computação. Atualmente, estudo e desenvolvo projetos utilizando Python, MySQL, HTML, CSS e Git. Estou sempre explorando novas tecnologias, aprimorando minhas habilidades e construindo minha jornada no mundo da programação.";


    /* ========================================
       DARK / LIGHT MODE
    ======================================== */

    const botaoTema = document.getElementById("modoEscuroClaro");

    function atualizarTema() {

        const modoClaro = document.body.classList.contains("light-mode");

        botaoTema.innerText = modoClaro ? "Dark" : "Light";

    }

    botaoTema.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        atualizarTema();

    });

    atualizarTema();


    /* ========================================
       EXIBIR INFORMAÇÕES
    ======================================== */

    function exibirInformacoes() {

        document.getElementById("meuNome").innerText = NOME;

        document.getElementById("tituloProfissional").innerText = tituloProfissional;

        document.getElementById("minhaBio").innerText = minhaBio;

    }


    /* ========================================
       HABILIDADES
    ======================================== */

    const habilidades = [

        {
            nome: "Python",
            icone: "devicon-python-plain"
        },

        {
            nome: "Flask",
            icone: "devicon-flask-original"
        },

        {
            nome: "JavaScript",
            icone: "devicon-javascript-plain"
        },

        {
            nome: "FastAPI",
            icone: "devicon-fastapi-plain"
        },

        {
            nome: "HTML5",
            icone: "devicon-html5-plain"
        },

        {
            nome: "CSS3",
            icone: "devicon-css3-plain"
        },

        {
            nome: "Git",
            icone: "devicon-git-plain"
        },

        {
            nome: "MySQL",
            icone: "devicon-mysql-plain"
        }

    ];


    function listarHabilidades() {

        let resultado = "";

        for (let habilidade of habilidades) {

            resultado += `

                <div class="skill-card">

                    <i class="${habilidade.icone}"></i>

                    <h3>
                        ${habilidade.nome}
                    </h3>

                </div>

            `;

        }

        return resultado;

    }


    function exibirHabilidades() {

        document.getElementById("habilidades").innerHTML =
            listarHabilidades();

    }


    /* ========================================
       CERTIFICAÇÕES
    ======================================== */

    const certificacoes = [

        {
            titulo: "Introdução à Programação Orientada a Objetos (POO)",

            instituicao: "Fundação Bradesco",

            descricao:
                "Conceitos fundamentais de orientação a objetos, incluindo classes, objetos, encapsulamento e herança.",

            imagem:
                "https://tse3.mm.bing.net/th/id/OIP.CivRTg3HTixxeagr8YE8DwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",

            link:
                "https://drive.google.com/file/d/1yUCqwlWXrBxG-DlwyrSQwH4lG-MWBhWQ/view?usp=sharing"
        },

        {
            titulo: "Linguagem de Programação Python - Básico",

            instituicao: "Fundação Bradesco",

            descricao:
                "Fundamentos da linguagem Python, lógica de programação, estruturas condicionais e repetição.",

            imagem:
                "https://tse3.mm.bing.net/th/id/OIP.CivRTg3HTixxeagr8YE8DwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",

            link:
                "https://drive.google.com/file/d/1fQJxcQWABZ8WdpM37zL-2HWl776CHnsF/view?usp=sharing"
        },

        {
            titulo: "Desenvolvimento Orientado a Objetos Utilizando Python",

            instituicao: "Fundação Bradesco",

            descricao:
                "Aplicação prática de orientação a objetos utilizando Python e modularização de código.",

            imagem:
                "https://tse3.mm.bing.net/th/id/OIP.CivRTg3HTixxeagr8YE8DwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",

            link:
                "https://drive.google.com/file/d/1oFneiGsEhUvXkmzQ38Qi1R_p78oC4hNA/view"
        }

    ];


    let mostrandoTodosCertificados = false;


    function listarCertificacoes() {

        let resultado = "";

        const lista = mostrandoTodosCertificados
            ? certificacoes
            : certificacoes.slice(0, 2);

        for (let cert of lista) {

            resultado += `

                <a
                    href="${cert.link}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="cert-card"
                >

                    <img
                        src="${cert.imagem}"
                        alt="${cert.instituicao}"
                        class="cert-logo"
                    >

                    <h3>
                        ${cert.titulo}
                    </h3>

                    <p>
                        ${cert.instituicao}
                    </p>

                    <span>
                        ${cert.descricao}
                    </span>

                </a>

            `;

        }

        return resultado;

    }


    function exibirCertificacoes() {

        document.getElementById("certificacoes-grid").innerHTML =
            listarCertificacoes();

    }


    document.getElementById("btnVerCertificados").addEventListener(
        "click",
        function () {

            mostrandoTodosCertificados = !mostrandoTodosCertificados;

            exibirCertificacoes();

            this.innerText = mostrandoTodosCertificados
                ? "Ver Menos"
                : "Ver Mais Certificações";

        }
    );


    /* ========================================
       PROJETOS
    ======================================== */

    const projetos = [

        {
            nome: "YouResum-IA",

            descricao:
                "Resumidor inteligente de vídeos do YouTube com IA (Groq/Llama 3), extração de transcrições e fallback de resiliência.",

            tecnologias:
                ["Python", "Flask", "Groq API", "yt-dlp"],

            imagem:
                "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe",

            repo:
                "https://github.com/thiagohsousa/YouResum-IA"
        },

        {
            nome: "Sistema Financeiro",

            descricao:
                "Sistema para controle financeiro com receitas e despesas.",

            tecnologias:
                ["Python", "SQLite", "Tkinter"],

            imagem:
                "https://images.unsplash.com/photo-1554224155-6726b3ff858f",

            repo:
                "https://github.com/thiagohsousa/expense_Control"
        },

        {
            nome: "API de Clientes",

            descricao:
                "API REST para gerenciamento de clientes.",

            tecnologias:
                ["FastAPI", "SQLAlchemy", "SQLite"],

            imagem:
                "https://images.unsplash.com/photo-1555949963-aa79dcee981c",

            repo:
                "https://github.com/thiagohsousa/AuthFlow-API"
        },

        {
            nome: "Sistema de Estacionamento",

            descricao:
                "Controle completo para redes de estacionamento.",

            tecnologias:
                ["Python", "Tkinter", "SQLite", "Fpdf"],

            imagem:
                "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a",

            repo:
                "https://github.com/thiagohsousa/divagas"
        },

        {
            nome: "Task-Manager",

            descricao:
                "Sistema de gerenciamento de tarefas do dia a dia.",

            tecnologias:
                ["HTML", "Python", "SQLite", "FastAPI", "SQLAlchemy"],

            imagem:
                "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b",

            repo:
                "https://github.com/thiagohsousa/task-manager"
        }

    ];


    let quantidadeProjetos = 2;


    function listarProjetos() {

        let resultado = "";

        for (let i = 0; i < quantidadeProjetos; i++) {

            const projeto = projetos[i];

            if (!projeto) continue;

            resultado += `

                <a
                    class="projeto-card"
                    href="${projeto.repo}"
                    target="_blank"
                    rel="noopener noreferrer"
                >

                    <img
                        src="${projeto.imagem}"
                        alt="${projeto.nome}"
                        loading="lazy"
                    >

                    <div class="projeto-info">

                        <h3>
                            ${projeto.nome}
                        </h3>

                        <p>
                            ${projeto.descricao}
                        </p>

                        <div class="techs">

                            ${projeto.tecnologias.join(" • ")}

                        </div>

                    </div>

                </a>

            `;

        }

        return resultado;

    }


    function exibirProjetos() {

        document.getElementById("projetos").innerHTML =
            listarProjetos();

    }


    document.getElementById("btnVerMais").addEventListener(
        "click",
        function () {

            if (quantidadeProjetos >= projetos.length) {

                quantidadeProjetos = 2;

                this.innerText = "Ver Mais Projetos";

            } else {

                quantidadeProjetos = projetos.length;

                this.innerText = "Ver Menos";

            }

            exibirProjetos();

        }
    );


    /* ========================================
       GITHUB API
    ======================================== */

    async function buscarGithub() {

        const githubCard = document.getElementById("github-card");

        try {

            const resposta = await fetch(
                "https://api.github.com/users/thiagohsousa"
            );

            if (!resposta.ok) {

                throw new Error("Não foi possível acessar o GitHub.");

            }

            const dados = await resposta.json();

            githubCard.innerHTML = `

                <img
                    src="${dados.avatar_url}"
                    alt="Foto de perfil do GitHub"
                    loading="lazy"
                >

                <h3>
                    ${dados.name ?? "Thiago Henrique"}
                </h3>

                <p>
                    Seguidores:
                    <strong>
                        ${dados.followers}
                    </strong>
                </p>

                <p>
                    Repositórios:
                    <strong>
                        ${dados.public_repos}
                    </strong>
                </p>

                <a
                    href="${dados.html_url}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn"
                >
                    Ver perfil
                </a>

            `;

        } catch (erro) {

            githubCard.innerHTML = `

                <p>
                    Não foi possível carregar as informações do GitHub.
                </p>

                <a
                    href="https://github.com/thiagohsousa"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn"
                >
                    Acessar GitHub
                </a>

            `;

            console.error(erro);

        }

    }


    /* ========================================
       INICIAR
    ======================================== */

    function iniciar() {

        exibirInformacoes();

        exibirHabilidades();

        exibirCertificacoes();

        exibirProjetos();

        buscarGithub();

    }


    iniciar();

});