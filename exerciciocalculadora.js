function calcularDesconto() {
    let preco = parseFloat(document.getElementById("preco").value);
    let desconto = parseFloat(document.getElementById("desconto").value);

    let valorDesconto = (preco * desconto) / 100;
    let precoFinal = preco - valorDesconto;

    document.getElementById("valorDesconto").innerHTML = `Valor do desconto: R$ ${valorDesconto.toFixed(2)}`;
    document.getElementById("precoFinal").innerHTML = `Preço final com desconto: R$ ${precoFinal.toFixed(2)}`;
}