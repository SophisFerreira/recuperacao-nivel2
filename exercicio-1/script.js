const inputTarefa = document.getElementById("inputTarefa");
const listaTarefas = document.getElementById("listaTarefas");
const aviso = document.getElementById("aviso");
const contador = document.getElementById("contador");

function atualizarContador() {
  const total = listaTarefas.children.length;
  contador.textContent = total === 1 ? "1 tarefa" : `${total} tarefas`;
}

function adicionarTarefa() {
  const texto = inputTarefa.value.trim();

  if (texto === "") {
    aviso.textContent = "Por favor, digite uma tarefa antes de adicionar.";
    return;
  }

  aviso.textContent = "";

  const item = document.createElement("li");
  const spanTexto = document.createElement("span");
  spanTexto.textContent = texto;

  const botaoRemover = document.createElement("button");
  botaoRemover.textContent = "Remover";
  botaoRemover.onclick = function () {
    item.remove();
    atualizarContador();
  };

  item.appendChild(spanTexto);
  item.appendChild(botaoRemover);
  listaTarefas.appendChild(item);

  inputTarefa.value = "";
  inputTarefa.focus();

  atualizarContador();
}