// let umNumero =5;

// if(umNumero == 5) {
//     console.log('Verá essa msg');
// }
// if (umNumero ==6){
//     console.log('Não verá a mensagem')
// }
// let cor = prompt('Digite uma cor');
// if (cor == vermelho){
//     alert('A cor é vermelho')
// }else {
//     alert('A cor não é vermelho')
// }

// let nomeUsuario = prompt ('Digite seu nome:');

// if ((nomeUsuario == '') || (nomeUsuario == null)){
//     alert('Nome não definido');
// }else {
//     alert(`Nome do usuário: ${nomeUsuario}!`)
// }

// let combustivel = prompt('Qual é o tipo de combustivel que voce usa?');

// if (combustivel == 'GNV') {
//     alert ('O veiculo se move a gás!')
// }else if (combustivel == 'gasolina'){
//     alert ('O veiculo se move a gasolina')
// }
// else if (combustivel == 'alcool'){
//     alert('O veiculo se move a diesel')
// }else{
//     alert ('O veiculo so pode ser elétrico')
// }

let nomeUsuario = parseInt(prompt('Digite um numero entre 1 e 50'));

if(numeroUsuario <=10){
    alert(`Múmero digitado: ${nomeUsuario}, está entre 1 e 10`);
} else if (numeroUsuario <=20){
    alert (`Múmero digitado: ${nomeUsuario}, está entre 11 e 20`);
} else if (numeroUsuario <=30){
    alert (`Múmero digitado: ${nomeUsuario}, está entre 21 e 30`);
} else if (numeroUsuario <=40){
    alert (`Múmero digitado: ${nomeUsuario}, está entre 31 e 40`);
} else if (numeroUsuario <=50){
    alert (`Múmero digitado: ${nomeUsuario}, está entre 41 e 50`);
} else {
    alert(`Múmero digitado: ${nomeUsuario}, é maior que 50`); 
}