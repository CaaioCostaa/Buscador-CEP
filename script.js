// Os elementos do HTML
const formCep = document.querySelector("#form-cep");
const inputCep = document.querySelector("#input-cep");
const btnBuscar = document.querySelector("#btn-buscar");
const mensagem = document.querySelector("#mensagem");
const resultado = document.querySelector("#resultado");
const resCep = document.querySelector("#res-cep");
const resLogradouro = document.querySelector("#res-logradouro");
const resBairro = document.querySelector("#res-bairro");
const resCidade = document.querySelector("#res-cidade");

// Função para buscar o endereço
async function buscarCep(cep) {

    mensagem.textContent = "Buscando endereço...";
    mensagem.classList.remove("erro");
    mensagem.classList.add("info");
    resultado.classList.add("oculto");
    btnBuscar.disabled = true;

    try {

        // Fazendo a consulta na API ViaCEP
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        if (!resposta.ok) {
            throw new Error("Não foi possível consultar o CEP.");
        }

        const dados = await resposta.json();

        // Verificando se o CEP existe
        if (dados.erro) {
            throw new Error("CEP não encontrado.");
        }

        // Preenchendo os campos com os dados recebidos
        resCep.textContent = dados.cep;
        resLogradouro.textContent = dados.logradouro;
        resBairro.textContent = dados.bairro;
        resCidade.textContent = `${dados.localidade} - ${dados.uf}`;

        // Limpando a mensagem e mostrando o resultado
        mensagem.textContent = "";
        mensagem.classList.remove("info");
        resultado.classList.remove("oculto");

    } catch (erro) {

        // Mostrando uma mensagem caso aconteça algum erro
        mensagem.textContent = erro.message;
        mensagem.classList.remove("info");
        mensagem.classList.add("erro");
        resultado.classList.add("oculto");

    } finally {

        // Liberando o botão novamente
        btnBuscar.disabled = false;

    }
}

// Evento de envio do formulário
formCep.addEventListener("submit", function(event) {

    event.preventDefault();

    // Removendo traços, pontos e outros caracteres
    const cepLimpo = inputCep.value.replace(/\D/g, "");

    // Mostrando o CEP sem caracteres especiais no campo
    inputCep.value = cepLimpo;

    mensagem.classList.remove("info", "erro");
    resultado.classList.add("oculto");

    // Verificando se o CEP possui 8 números
    if (cepLimpo.length !== 8) {

        mensagem.textContent = "Digite um CEP válido com 8 números.";
        mensagem.classList.add("erro");

        return;
    }

    // Chamando a função de busca
    buscarCep(cepLimpo);

});
