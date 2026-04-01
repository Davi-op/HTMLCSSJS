function converter(){
    let dolar = document.getElementById("valorDolar").value;
    let cotacao = 5.70;
    let real = dolar * cotacao;
    document.getElementById("resultado").innerHTML = `U$ ${parseFloat(dolar).toFixed(2)} = R$ ${real.toFixed(2)}`;
}