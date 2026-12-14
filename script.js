const entrada = document.getElementById("moeda-entrada");
const saida = document.getElementById("moeda-saida");
const botao = document.getElementById("converter");
const valor = document.getElementById("valor");
const results = document.getElementById("resultado");
const valorOriginal = document.getElementById("valor-original");
const valorConvertido = document.getElementById("valor-convertido");
const resul = document.getElementById("results");

let moedaOrigem = ""
let moedaDestino = ""
const nomesMoedas = {};

async function carregarMoedas() {
    
        const resposta = await fetch(
            "https://api.frankfurter.dev/v2/currencies"
         );

        const moedas = await resposta.json();

        entrada.innerHTML = "";
        saida.innerHTML = "";

        moedas.forEach(moeda => {
        
            const opcaoEntrada = new Option(

                `🌐 ${moeda.iso_code} - ${moeda.name}`,
                moeda.iso_code

            );

            const opcaoSaida = new Option(

                `🌐 ${moeda.iso_code} - ${moeda.name}`,
                moeda.iso_code

            );

            entrada.add(opcaoEntrada)
            saida.add(opcaoSaida)

            nomesMoedas[moeda.iso_code] = moeda.name;

        });

        new TomSelect("#moeda-entrada", {
            create: false,
            sortField: {
                field: "text",
                direction: "asc",
            },
        }); 

        new TomSelect("#moeda-saida", {
            create: false,
            sortField: {
                field: "text",
                direction: "asc",
            },
        });

}

carregarMoedas();

async function converterMoedas(quantia) {

    botao.innerText = "Convertendo...";
    botao.disabled = true;

    try {

        const url = `https://api.frankfurter.dev/v2/rates?base=${moedaOrigem}&quotes=${moedaDestino}`;

        const resposta = await fetch(url);
        const dados = await resposta.json();

            if (!resposta.ok) {

                throw new Error("Erro na requisição");

            }

        const taxa = dados[0].rate;
        const resultado = quantia * taxa;

    const formatador = new Intl.NumberFormat("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    const quantiaFormatada = formatador.format(quantia);
    const resultadoFormatado = formatador.format(resultado);

    valorOriginal.innerText = `${quantiaFormatada} ${moedaOrigem}`;
    valorConvertido.innerText = `${resultadoFormatado} ${moedaDestino}`;

    resul.style.display = "flex";

} catch (erro) {

    results.innerText = "Não foi possível realizar a conversão.";

} finally {

    botao.innerText = "Converter";
    botao.disabled = false;

}

}

botao.addEventListener("click", function() {

    moedaOrigem = entrada.value;
    moedaDestino = saida.value;
    const quantia = Number(valor.value);

    console.log(moedaOrigem);
    console.log(moedaDestino);
    console.log(quantia);

    if (quantia <= 0 || !Number.isFinite(quantia) || Number()) {
        results.innerText = "Erro na conversão, tente novamente"
        return;
    }

    if (moedaOrigem === moedaDestino) {
        results.innerText = "Algo deu errado! Selecione moedas diferentes para fazer a conversão"
        return;
    }

    converterMoedas(quantia);

});