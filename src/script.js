let oficinas = [
  {
    id: 1,
    nome: "Introdução à impressão 3D",
    categoria: "Tecnologia",
    vagas: 12,
    data: "2026-12-08",
    turno: "Manhã",
    cargaHoraria: 4,
    descricao: "Prepare um modelo simples para impressão.",
  },
  {
    id: 2,
    nome: "Prototipagem de interfaces",
    categoria: "Design",
    vagas: 18,
    data: "2026-12-10",
    turno: "Noite",
    cargaHoraria: 3,
    descricao: "Esboce as telas de um aplicativo.",
  },
];

let id = 3;
let idEmEdicao = null;

function mostrarOficinas() {
  const listaOficinas = document.getElementById("lista-oficinas");

  listaOficinas.innerHTML = "";
  oficinas.forEach((oficina) => {
    const dataFormatada = oficina.data.split("-").reverse().join("/");
    listaOficinas.innerHTML += `
    <li>
      <span class="categoria">${oficina.categoria}</span>
      <h3>${oficina.nome}</h3>
      <p class="detalhes">${dataFormatada} - ${oficina.turno}</p>
      <p class="detalhes">${oficina.cargaHoraria} - ${oficina.vagas}</p>
      <p>${oficina.descricao}</p>
      <div class="funcoes">
        <button onclick="atualizarOficina(${oficina.id})">Atualizar</button>
        <button onclick="excluirOficina(${oficina.id})">Deletar</button>
      </div>
    </li>
    `;
  });
}

function limparFormulario() {
  document.getElementById("nome").value = "";
  document.getElementById("categoria").value = "";
  document.getElementById("data").value = "";
  document.getElementById("descricao").value = "";
  document.getElementById("turno").value = "";
  document.getElementById("vagas").value = "";
  document.getElementById("carga-horaria").value = "";
}

function cadastrarOficina() {
  var nome = document.getElementById("nome").value;
  var categoria = document.getElementById("categoria").value;
  var data = document.getElementById("data").value;
  var descricao = document.getElementById("descricao").value;
  var turno = document.getElementById("turno").value;
  var vagas = document.getElementById("vagas").value;
  var cargaHoraria = document.getElementById("carga-horaria").value;

  if (!nome || !categoria || !vagas || !data || !turno || !cargaHoraria) {
    alert("Preencha os campos antes de prosseguir! ⚠️");
    return;
  }

  var novaOficina = {
    id: id,
    nome,
    categoria,
    vagas,
    data,
    turno,
    cargaHoraria,
    descricao,
  };

  id++; // Incrementa o ID apenas quando o cadastro é validado com sucesso

  oficinas.push(novaOficina);

  limparFormulario();
  mostrarOficinas();
}

function excluirOficina(idOficina) {
  var oficina = oficinas.find((item) => item.id === idOficina);
  var deletar = confirm("Deseja mesmo apagar o cadastro da oficina " + oficina.nome + "? ⚠️");

  if (!deletar) {
    return;
  }
  oficinas = oficinas.filter((item) => item.id !== idOficina);
  mostrarOficinas();
}

function atualizarOficina(idOficina) {
  var i = oficinas.findIndex((item) => item.id === idOficina);
  if (i === -1) return;

  idEmEdicao = idOficina;

  document.getElementById("nome").value = oficinas[i].nome;
  document.getElementById("categoria").value = oficinas[i].categoria;
  document.getElementById("data").value = oficinas[i].data;
  document.getElementById("descricao").value = oficinas[i].descricao;
  document.getElementById("turno").value = oficinas[i].turno;
  document.getElementById("vagas").value = oficinas[i].vagas;
  document.getElementById("carga-horaria").value = oficinas[i].cargaHoraria;

  document.getElementById("botao-cadastrar").classList.add("hidden");
  document.getElementById("botao-salvar").classList.remove("hidden");
  document.getElementById("botao-cancelar").classList.remove("hidden");
}

function salvarAlteracoes() {
  var nome = document.getElementById("nome").value;
  var categoria = document.getElementById("categoria").value;
  var data = document.getElementById("data").value;
  var descricao = document.getElementById("descricao").value;
  var turno = document.getElementById("turno").value;
  var vagas = document.getElementById("vagas").value;
  var cargaHoraria = document.getElementById("carga-horaria").value;

  if (!nome || !categoria || !vagas || !data || !turno || !cargaHoraria) {
    alert("Preencha os campos antes de prosseguir! ⚠️");
    return;
  }

  var i = oficinas.findIndex((item) => item.id === idEmEdicao);
  if (i !== -1) {
    oficinas[i] = {
      id: idEmEdicao,
      nome,
      categoria,
      vagas,
      data,
      turno,
      cargaHoraria,
      descricao,
    };
  }

  idEmEdicao = null;
  limparFormulario();

  document.getElementById("botao-cadastrar").classList.remove("hidden");
  document.getElementById("botao-cancelar").classList.add("hidden");
  document.getElementById("botao-salvar").classList.add("hidden");

  mostrarOficinas();
}

function cancelarEdicao() {
  idEmEdicao = null;
  limparFormulario();

  document.getElementById("botao-cadastrar").classList.remove("hidden");
  document.getElementById("botao-salvar").classList.add("hidden");
  document.getElementById("botao-cancelar").classList.add("hidden");
}

mostrarOficinas();