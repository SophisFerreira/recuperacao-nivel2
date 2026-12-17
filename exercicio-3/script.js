const form = document.getElementById("formCadastro");
const inputNome = document.getElementById("nome");
const inputEmail = document.getElementById("email");
const inputIdade = document.getElementById("idade");
const inputSenha = document.getElementById("senha");

const erroNome = document.getElementById("erroNome");
const erroEmail = document.getElementById("erroEmail");
const erroIdade = document.getElementById("erroIdade");
const erroSenha = document.getElementById("erroSenha");
const mensagemSucesso = document.getElementById("mensagemSucesso");

function validarFormulario(event) {
  event.preventDefault();

  erroNome.textContent = "";
  erroEmail.textContent = "";
  erroIdade.textContent = "";
  erroSenha.textContent = "";
  mensagemSucesso.textContent = "";

  const nome = inputNome.value.trim();
  const email = inputEmail.value.trim();
  const idade = Number(inputIdade.value);
  const senha = inputSenha.value;

  let valido = true;

  if (nome.length < 3) {
    erroNome.textContent = "O nome deve ter pelo menos 3 letras.";
    valido = false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    erroEmail.textContent = "Digite um e-mail válido contendo @ e ponto (.).";
    valido = false;
  }

  if (inputIdade.value === "" || idade < 16) {
    erroIdade.textContent = "A idade deve ser igual ou maior que 16.";
    valido = false;
  }

  if (senha.length < 6) {
    erroSenha.textContent = "A senha deve ter pelo menos 6 caracteres.";
    valido = false;
  }

  if (valido) {
    mensagemSucesso.textContent = `Cadastro realizado, ${nome}!`;
    form.reset();
  }
}