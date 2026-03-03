const btn = document.getElementById("btn");
const valor = document.getElementById("nquad");

btn.addEventListener("click", gerarQuad);

function gerarQuad() {
    
    for (let i = 1; i <= valor.value; i++) {
        const quadrado = document.createElement("div");

        quadrado.style.width = "50px";
        quadrado.style.height = "50px";
        quadrado.style.backgroundColor = "red";
        quadrado.style.margin = "10px";
        quadrado.style.display = "inline-block";

        document.body.appendChild(quadrado);
    }
}