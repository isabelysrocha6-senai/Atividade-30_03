// function calcularMedia(aluno){
//     let soma = 0;
//     for(let i = 0; i < aluno.notas.length; i++){
//         soma += notas[i];
//     }
//     let media = soma / notas.length;
//     return media;
// }

// function classificar(media){
//     if(media >= 7) {
//         return "Aprovado";
//     }
//     else if(media >= 5){
//         return "Recuperação";
//     }
//     else{
//         return "Reprovado";
//     }
// }

import promptSync from "prompt-sync";
const prompt = promptSync();

// function calcular(num){
//     for(let i = 1; i < 11; i++){
//         console.log(`${num} x ${i} = ${num * i}`);
//     }
// }

// function qtd(num) {
//   let numeros = [];
//   for (let i = 0; i < num; i++) {
//     let valor = Number(prompt(`Digite o número ${i + 1}: `));
//     numeros.push(valor);
//   }
//   return numeros;
// }
// function classificar(numeros) {
//   const maior = Math.max(...numeros);
//   const menor = Math.min(...numeros);
//   console.log("O maior número é:", maior);
//   console.log("O menor número é:", menor);
// }

// function qtd(num){
//     let numeros = [];
//     for(let i = 0; i < num; i++){
//         let valor = Number(prompt(`Digite o número ${i + 1}: `));
//         if(valor % 2 == 0){
//             numeros.push(valor);
//         }
//     }
//     return numeros;
// }

export { qtd };