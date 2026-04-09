function transformar() {
    const corpo = document.getElementById('cenario');
    const texto = document.getElementById('status');
    const botao = document.getElementById('btnTransformar');

    // O toggle adiciona a classe se não tiver, e remove se tiver
    corpo.classList.toggle('ssj');

    if (corpo.classList.contains('ssj')) {
        texto.innerText = "Estado: SUPER SAIYAJIN!";
        botao.innerText = "VOLTAR AO NORMAL";
        console.log("O poder de luta é de mais de 8000!");
    } else {
        texto.innerText = "Estado: Normal";
        botao.innerText = "LIBERAR PODER!";
    }
}