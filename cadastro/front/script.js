const cadastroBtnLink = document.querySelector(".cadastroBtn-link");
const logarBtnLink = document.querySelector(".logarBtn-link");
const pacote = document.querySelector(".pacote");

//CADASTRO
const formCadastro = document.getElementById("form-cadastro");
const Inome = document.getElementById("campo-nome");
const Icpf = document.getElementById("campo-cpf");
const Iemail = document.getElementById("campo-email");
const Isenha = document.getElementById("senhaCadastro");
const Itermos = document.getElementById("campo-termos");

//LOGIN
const formLogin = document.getElementById("form-login");
const IemailLogin = document.getElementById("emailLogin");
const IsenhaLogin = document.getElementById("senhaLogin");

cadastroBtnLink.addEventListener("click", (e) => {
  e.preventDefault();
  pacote.classList.toggle("active");
});

logarBtnLink.addEventListener("click", (e) => {
  e.preventDefault();
  pacote.classList.toggle("active");
});

document.addEventListener("DOMContentLoaded", () => {
  const toggles = document.querySelectorAll(".toggleSenha");

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const targetId = toggle.getAttribute("data-target");
      const input = document.getElementById(targetId);
      if (!input) return;

      if (input.type === "password") {
        input.type = "text";
        toggle.textContent = "🙈";
      } else {
        input.type = "password";
        toggle.textContent = "👁️";
      }
      input.focus();
    });
  });
});

function cadastrar() {
  fetch("http://localhost:8080/usuarios", {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    method: "POST",
    body: JSON.stringify({
      nome: Inome.value,
      cpf: Icpf.value,
      email: Iemail.value,
      senha: Isenha.value,
    }),
  })
    .then(function (res) {
      console.log(res);
      limpar();
      alert("Cadastro realizado com sucesso !");
    })
    .catch(function (res) {
      console.log(res);
      alert("Erro ao cadastrar !");
    });
}

function logar() {
  fetch("http://localhost:8080/usuarios/login", {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    method: "POST",
    body: JSON.stringify({
      email: IemailLogin.value,
      senha: IsenhaLogin.value,
    }),
  })
    .then(function (res) {
      return res.text();
    })
    .then(function (texto) {
      return texto ? JSON.parse(texto) : null;
    })
    .then(function (usuario) {
      if (usuario) {
        console.log(usuario);
        alert("Login realizado com sucesso! Bem-vindo " + usuario.nome);
      } else {
        alert("Usuario não encontrado || Email ou senha incorretos!");
      }
    })
    .catch(function (res) {
      console.log("Erro no sistema", res);
      alert("Erro de conexão com o servidor.");
    });
}

function excluir(id) {
  if (confirm("Tem certeza que deseja excluir este usuário?")) {
    fetch("http://localhost:8080/usuarios/" + id, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      method: "DELETE",
    })
      .then(function (res) {
        if (res.ok) {
          alert("Usuário excluído!");
          location.reload();
        } else {
          alert("Erro ao excluir usuário.");
        }
      })
      .catch(function (res) {
        console.log(res);
        alert("Erro de conexão.");
      });
  }
}
function deletarManualmente() {
  const id = document.getElementById("id-para-deletar").value;
  excluir(id);
}
function limpar() {
  Inome.value = "";
  Icpf.value = "";
  Iemail.value = "";
  Isenha.value = "";
  Itermos.checked = false;
}

formCadastro.addEventListener("submit", function (event) {
  event.preventDefault();
  cadastrar();
});

if (formLogin) {
  formLogin.addEventListener("submit", function (event) {
    event.preventDefault();
    logar();
  });
}
