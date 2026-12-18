const nota1 = document.getElementById("nota1");
const nota2 = document.getElementById("nota2");
const botao = document.getElementById("botao");
const resultado = document.getElementById("resultado");

function calcular() {
    const primeiraNota = Number(nota1.value);
    const segundaNota = Number(nota2.value);

    if (nota1.value === "" || nota2.value === "") {
        resultado.textContent = "Digite as duas notas.";
        return;
    }

    const media = (primeiraNota + segundaNota) / 2;
    resultado.textContent = "O resultado é: " + media;
}

botao.addEventListener("click", calcular);
