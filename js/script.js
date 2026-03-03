
// Exemplo 1

// const btn = document.getElementById("btn");

// btn.addEventListener("click", gerarTexto);

// function gerarTexto() {
//     for (let i = 0; i <= 10; i++) {
//         texto = document.createElement("h1");
//         texto.textContent = "2E a melhor sala do SENAI.";
//         document.body.appendChild(texto);
//     }
// }


// Exemplo 2

const btn = document.getElementById("btn");

btn.addEventListener("click", gerarTexto);

function gerarTexto() {
    const valor = document.getElementById("nvezes").value; // Adicionou + uma const
    for (let i = 1; i <= valor; i++) { // Trocou o número do i
        texto = document.createElement("h1");
        texto.textContent = "2E a melhor sala do SENAI.";
        document.body.appendChild(texto);
    }
}