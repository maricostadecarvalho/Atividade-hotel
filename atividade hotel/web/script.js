let quartos = JSON.parse(localStorage.getItem("quartos")) || [];

document.addEventListener("DOMContentLoaded", renderizarTabela);

function abrirModal() {
    document.getElementById("modal").style.display = "block";
}

function fecharModal() {
    document.getElementById("modal").style.display = "none";
    limparCampos();
}

function salvarQuarto() {

    const numero = document.getElementById("numero").value.trim();
    const tipo = document.getElementById("tipo").value.trim();

    if (!numero || !tipo) {
        alert("");
        return;
    }

    const existe = quartos.find(
        quarto => quarto.numero === numero
    );

    if (existe) {
        alert("quarto ja esta ocupado");
        return;
    }

    const novoQuarto = {
        id: Date.now(),
        numero,
        tipo,
        reservas: []
    };

    quartos.push(novoQuarto);

    atualizarLocalStorage();
    renderizarTabela();
    fecharModal();
}

function renderizarTabela() {

    const tabela = document.getElementById("dados");

    tabela.innerHTML = "";

    quartos.forEach(quarto => {

        tabela.innerHTML += `
        <tr>
            <td>${quarto.numero}</td>
            <td>${quarto.tipo}</td>

            <td>
                <button onclick="abrirReservas(${quarto.id})">
                    Reservas
                </button>

                <button onclick="excluirQuarto(${quarto.id})">
                    Excluir
                </button>
            </td>
        </tr>
        `;
    });
}

function excluirQuarto(id) {

    if (!confirm("Deseja realmente excluir o quarto?"))
        return;

    quartos = quartos.filter(
        quarto => quarto.id !== id
    );

    atualizarLocalStorage();
    renderizarTabela();
}

function atualizarLocalStorage() {
    localStorage.setItem(
        "quartos",
        JSON.stringify(quartos)
    );
}

function limparCampos() {

    document.getElementById("numero").value = "";
    document.getElementById("tipo").value = "";
}

let quartoAtual = null;

function abrirReservas(id) {

    quartoAtual = quartos.find(
        quarto => quarto.id === id
    );

    document.getElementById("modalReserva")
        .style.display = "block";

    document.getElementById("infoQuarto")
        .innerHTML =
        `Quarto ${quartoAtual.numero} - ${quartoAtual.tipo}`;

    renderizarReservas();
}

function fecharReserva() {

    document.getElementById("modalReserva")
        .style.display = "none";

    document.getElementById("hospede").value = "";
    document.getElementById("entrada").value = "";
    document.getElementById("saida").value = "";
}

function salvarReserva() {

    const hospede =
        document.getElementById("hospede").value.trim();

    const entrada =
        document.getElementById("entrada").value;

    const saida =
        document.getElementById("saida").value;

    if (!hospede || !entrada || !saida) {
        alert("Preencha todos os campos!");
        return;
    }

    const novaReserva = {
        id: Date.now(),
        hospede,
        entrada,
        saida
    };

    quartoAtual.reservas.push(novaReserva);

    atualizarLocalStorage();
    renderizarReservas();

    document.getElementById("hospede").value = "";
    document.getElementById("entrada").value = "";
    document.getElementById("saida").value = "";
}

function renderizarReservas() {

    const tabela =
        document.getElementById("dadosReservas");

    tabela.innerHTML = "";

    quartoAtual.reservas.forEach(reserva => {

        tabela.innerHTML += `
        <tr>
            <td>${reserva.id}</td>
            <td>${reserva.hospede}</td>
            <td>${reserva.entrada}</td>
            <td>${reserva.saida}</td>

            <td>
                <button onclick="excluirReserva(${reserva.id})">
                    Excluir
                </button>
            </td>
        </tr>
        `;
    });
}

function excluirReserva(id) {

    if (!confirm("Deseja excluir a reserva?"))
        return;

    quartoAtual.reservas =
        quartoAtual.reservas.filter(
            reserva => reserva.id !== id
        );

    atualizarLocalStorage();
    renderizarReservas();
}