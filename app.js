let listaDeNumerosSorteados = []; 
let numeroLimite = 10
let numeroSecreto=gerarNumeroAleatorio(); 
let tentativas=1; 

function gerarNumeroAleatorio()
{
    let numeroEscolhido = parseInt(Math.random()*numeroLimite+1);    
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length; 
    if(quantidadeDeElementosNaLista == numeroLimite)
    {
        listaDeNumerosSorteados = []; 
    }

    if(listaDeNumerosSorteados.includes(numeroEscolhido)) 
    {
        return gerarNumeroAleatorio(); 
    }

    else 
    {
        listaDeNumerosSorteados.push(numeroEscolhido); 
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido; 
    }
}     

console.log(`O número secreto gerado foi: ${numeroSecreto}`)

function exibirTextoNaTela(tag, texto)
{
    let campo = document.querySelector(tag); 
    campo.innerHTML = texto; 
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.8; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function exibirMensagemInicial()
{
    exibirTextoNaTela('h1', 'Jogo do número Secreto'); 
    exibirTextoNaTela('p',`Escolha um número entre 1 e ${numeroLimite}`); 
}

exibirMensagemInicial(); 

function verificarChute()
{
    let chute = document.querySelector('Input').value; 
    console.log(`O seu chute foi igual a ${chute}`); 

    if(chute==numeroSecreto)
    {
        exibirTextoNaTela('h1', 'Parabéns!'); 
        let palavraTentativa = tentativas>1? 'tentativas': 'tentativa'; 
        let mensagemTentativas = `você acertou o número secreto em ${tentativas} ${palavraTentativa}`;  
        exibirTextoNaTela('p', mensagemTentativas); 
        document.getElementById('reiniciar').removeAttribute('disabled');
    }

    else if(chute>numeroSecreto)
    { 
        exibirTextoNaTela('h1', 'Jogo do número Secreto'); 
        exibirTextoNaTela('p', 'O número secreto é menor!');
    }

    else 
    {
        exibirTextoNaTela('h1', 'Jogo do número Secreto');  
        exibirTextoNaTela('p', 'O número secreto é um valor maior!'); 
    }

    tentativas++;
    limparCampo(); 
}

function limparCampo()
{
    chute = document.querySelector('input'); 
    chute.value = ''; 
}

function reiniciarJogo()
{
    numeroSecreto=gerarNumeroAleatorio(); 
    console.log(`Novo jogo! O número secreto é igual a ${numeroSecreto}`); 
    limparCampo(); 
    tentativas=1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);   

}
          

