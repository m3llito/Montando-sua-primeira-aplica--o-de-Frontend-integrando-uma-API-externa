
// Captura dos elementos do HTML
const form = document.getElementById("formulario-endereco");
const campoCep = document.getElementById("campo-cep");
const campoLogradouro = document.getElementById("campo-logradouro");
const campoBairro = document.getElementById("campo-bairro");
const campoCidade = document.getElementById("campo-cidade");
const campoEstado = document.getElementById("campo-estado");
const campoNumero = document.getElementById("campo-numero");
const campoComplemento = document.getElementById("campo-complemento");

const mensagemStatus = document.getElementById("mensagem-status");
const botaoBuscar = document.getElementById("botao-buscar");
const botaoConcluir = document.getElementById("botao-concluir");


// Desafio 1: Máscara automática do CEP
campoCep.addEventListener("input", () => {
    let cep = campoCep.value.replace(/\D/g, "");

    cep = cep.slice(0, 8);

    if (cep.length > 5) {
        cep = cep.slice(0, 5) + "-" + cep.slice(5);
    }

    campoCep.value = cep;
    limparCamposEndereco();
    exibirMensagem("", "");
});


// Consulta à API ViaCEP
form.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    if (botaoBuscar.disabled) {
        return;
    }

    const cep = campoCep.value.replace(/\D/g, "");

    // Validação do CEP
    if (cep.length !== 8) {
        exibirMensagem("O CEP deve conter 8 dígitos.", "erro");
        limparCamposEndereco();
        return;
    }

    const url = `https://viacep.com.br/ws/${cep}/json/`;

    try {
        // Desafio 2: Bloquear o botão durante a consulta
        botaoBuscar.disabled = true;
        campoCep.disabled = true;
        botaoBuscar.textContent = "Buscando...";

        limparCamposEndereco();
        exibirMensagem("Consultando CEP...", "carregando");

        // Requisição HTTP GET
        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error("Erro HTTP");
        }

        // Conversão da resposta JSON
        const dados = await resposta.json();

        // Verifica se o CEP existe
        if (dados.erro) {
            exibirMensagem("CEP não encontrado.", "erro");
            limparCamposEndereco();
            return;
        }

        // Preenchimento automático
        campoLogradouro.value = dados.logradouro;
        campoBairro.value = dados.bairro;
        campoCidade.value = dados.localidade;
        campoEstado.value = dados.uf;

        exibirMensagem("Endereço encontrado!", "sucesso");

        campoNumero.focus();

    } catch (erro) {
        console.error(erro);

        exibirMensagem(
            "Falha de conexão ao buscar o CEP.",
            "erro"
        );

        limparCamposEndereco();

    } finally {
        // Reativa o botão após a requisição
        botaoBuscar.disabled = false;
        campoCep.disabled = false;
        botaoBuscar.textContent = "Buscar";
    }
});


// Função para limpar os campos
function limparCamposEndereco() {
    campoLogradouro.value = "";
    campoBairro.value = "";
    campoCidade.value = "";
    campoEstado.value = "";
}


// Função para exibir mensagens
function exibirMensagem(texto, tipo) {
    mensagemStatus.textContent = texto;
    mensagemStatus.className = `mensagem ${tipo}`;
}


// Desafio 3: Conclusão do cadastro
botaoConcluir.addEventListener("click", () => {

    if (
        !campoLogradouro.value.trim() ||
        !campoBairro.value.trim() ||
        !campoCidade.value.trim() ||
        !campoEstado.value.trim() ||
        !campoNumero.value.trim()
    ) {
        exibirMensagem(
            "Preencha todos os campos obrigatórios.",
            "erro"
        );

        return;
    }

    const endereco = `
CEP: ${campoCep.value}
Rua: ${campoLogradouro.value}
Número: ${campoNumero.value}
Bairro: ${campoBairro.value}
Cidade: ${campoCidade.value}
Estado: ${campoEstado.value}
Complemento: ${campoComplemento.value || "Não informado"}
    `;

    alert("Cadastro concluído com sucesso!\n" + endereco);

    exibirMensagem(
        "Cadastro concluído com sucesso!",
        "sucesso"
    );
});
