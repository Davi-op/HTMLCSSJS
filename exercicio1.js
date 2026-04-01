function enviarNome(){
    //pegar uma variável
    const input = document.querySelector('input')
    //criar uma variavel para armazenar o valor de input
    const nome = input.value
    //criando o paragrafo
    const paragrafo = document.createElement('p')
    //vamos pegar esse paragrafo e colocar o texto que o usuario digitou
    paragrafo.innerText = nome
    //usadno o appendChild para colocar o <p> no body
    document.body.appendChild(paragrafo)
}

