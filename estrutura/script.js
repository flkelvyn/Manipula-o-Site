// 1
const idade = 18;

if (idade >= 18) {
  console.log("Maior de idade");
} else {
  console.log("Menor de idade");
}

// 2
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 3
const tecnologias = ["HTML", "CSS", "JavaScript", "Git"];

tecnologias.forEach((item) => {
  console.log(item);
});

// 4
const titulo = document.querySelector("#titulo-p4");
const btnTitulo = document.querySelector("#btn-p4");

btnTitulo.addEventListener("click", () => {
  titulo.textContent = "BOA NOITEE!";
});

// 5
const caixa = document.querySelector("#caixa-p5");
const btnCaixa = document.querySelector("#btn-p5");

btnCaixa.addEventListener("click", () => {
  caixa.classList.toggle("ativa");
});

// 6
const inputTexto = document.querySelector("#input-p6");
const btnTexto = document.querySelector("#btn-p6");
const paragrafoTexto = document.querySelector("#texto-p6");

btnTexto.addEventListener("click", () => {
  paragrafoTexto.textContent = inputTexto.value;
});

// 7
const inputIdade = document.querySelector("#input-p7");
const btnIdade = document.querySelector("#btn-p7");
const resultadoIdade = document.querySelector("#resultado-p7");

btnIdade.addEventListener("click", () => {
  if (inputIdade.value === "" || Number(inputIdade.value) < 0) {
    resultadoIdade.textContent = "Digite uma idade válida";
    return;
  }

  const valorIdade = Number(inputIdade.value);

  if (valorIdade >= 18) {
    resultadoIdade.textContent = "Acesso liberado";
  } else {
    resultadoIdade.textContent = "Acesso negado";
  }
});

// 8
const btnAddFixo = document.querySelector("#btn-p8");
const listaFixa = document.querySelector("#lista-p8");

btnAddFixo.addEventListener("click", () => {
  const novoItem = document.createElement("li");
  novoItem.textContent = "Novo item";
  listaFixa.appendChild(novoItem);
});

// 9
const inputTarefa = document.querySelector("#input-p9");
const btnAddTarefa = document.querySelector("#btn-p9");
const listaTarefas = document.querySelector("#lista-p9");

btnAddTarefa.addEventListener("click", () => {
  const textoTarefa = inputTarefa.value.trim();

  if (textoTarefa !== "") {
    const item = document.createElement("li");
    item.textContent = textoTarefa;

    item.addEventListener("click", () => {
      item.remove();
    });

    listaTarefas.appendChild(item);
    inputTarefa.value = "";
  }
});

// 10
const form = document.querySelector("#form-p10");
const inputNome = document.querySelector("#nome-p10");
const feedback = document.querySelector("#feedback-p10");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  feedback.textContent = `Cadastro realizado, ${inputNome.value}!`;
  inputNome.value = "";
});
