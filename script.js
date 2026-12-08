const btnPesquisarClima = document.getElementById("btnpesquisar");
const btnLimparClima = document.getElementById("btnlimpar");

btnPesquisarClima.addEventListener("click", event => {
    event.preventDefault();
    const inputCidade = document.getElementById("cidade");
    const valorCidade = inputCidade.value.trim();

    if (valorCidade === "") {
        alert("Por favor, insira o nome de uma cidade.");
        return;
    }

    const urlCidade = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(valorCidade)}&count=1&language=pt&format=json`;

    fetch(urlCidade)
        .then(response => response.json())
        .then(dadosCidade => {
            if (!dadosCidade.results) {
                alert("A cidade digitada não foi encontrada!");
                return;
            }

            const cidadeInfo = dadosCidade.results[0];
            const lat = cidadeInfo.latitude;
            const lon = cidadeInfo.longitude;

            const urlClima = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code`;

            return fetch(urlClima)
                .then(response => response.json())
                .then(dadosClima => {
                    atribuirCampos(cidadeInfo, dadosClima.current);
                });
        })
        .catch(erro => {
            console.error("Erro ao buscar o clima:", erro);
            alert("Erro ao buscar informações do clima.");
        });
});

function atribuirCampos(cidadeInfo, clima) {
    document.querySelector("#cidade").value = cidadeInfo.name;
    document.querySelector("#pais").value = cidadeInfo.country_code;
    document.querySelector("#temperatura").value = clima.temperature_2m + " °C";
    document.querySelector("#sensacao").value = clima.apparent_temperature + " °C";
    document.querySelector("#umidade").value = clima.relative_humidity_2m + "%";
    document.querySelector("#descricao").value = traduzirClima(clima.weather_code);
}

function traduzirClima(codigo) {
    if (codigo === 0) return "Céu limpo";
    if (codigo <= 3) return "Parcialmente nublado";
    if (codigo <= 48) return "Neblina";
    if (codigo <= 67) return "Chuva";
    if (codigo <= 77) return "Neve";
    if (codigo <= 82) return "Pancadas de chuva";
    return "Tempestade";
}

btnLimparClima.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelector("#cidade").value = "";
    document.querySelector("#pais").value = "";
    document.querySelector("#temperatura").value = "";
    document.querySelector("#sensacao").value = "";
    document.querySelector("#umidade").value = "";
    document.querySelector("#descricao").value = "";
});