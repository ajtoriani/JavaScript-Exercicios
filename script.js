//Faceis

//1. Exercicio

let numero1 = parseInt(prompt("Digite o primeiro número:"));

let numero2 = parseInt(prompt("Digite o segundo número "));

let soma = numero1 + numero2;

alert("A soma é: "  + soma);

//2. Exercicio

let numero3 = parseInt(prompt("Digite o primeiro número:"));

let numero4 = parseInt(prompt("Digite o segundo número "));

let subtracao = numero3 - numero4;

alert("A subtração é: "  + subtracao);

//3. Exercicio

let numero5 = parseInt(prompt("Digite o primeiro número:"));
let numero6 = parseInt(prompt("Digite o segundo número:"));

let multiplicacao = numero5 * numero6;

alert("A multiplicação é: " + multiplicacao);


//4. Exercicio

let numero7 = parseInt(prompt("Digite o primeiro número"));
let numero8 = parseInt(prompt("Digite o segundo número"));

let divisao = numero7 / numero8;

alert("A divisão é: " + divisao);

//5. Exercicio

let numero9 = parseInt(prompt("Digite um número"));

if (numero9 === 2) {
    alert("O número é par");
} else {
    alert("O número é impar");
}

//6. Exercicios

let numero10 = parseInt(prompt("Digite um número"));

if (numero10 >=1){
    alert("O número é positivo");
} else if (numero10 === 0) {
    alert ("O número é zero");
} else {
    alert("O número é negativo");
}

//7. Exercicio

let nomeDoUsuario = prompt("Digite o seu nome:");

alert("Olá " + nomeDoUsuario);

//8. Exercicio

let numero11 = parseInt(prompt("Digite sua idade"));

if (numero11 >= 18) {
    alert("Você é maior de idade");
} else {
    alert("Você é menor de idade");
}

//9. Exercicio

let numero12 = parseInt(prompt("Digite o primeiro número: "));

let numero13 = parseInt(prompt("Digite o segundo número"));

if (numero12 <= numero13) {
    alert("O " + numero13 + " é maior");
} else {
    alert("O " + numero12 + " é maior");
}


//10. Exercicio

let numero14 = parseInt(prompt("Digite o primeiro número: "));

let numero15 = parseInt(prompt("Digite o segundo número: "));

if (numero14 === numero15) {
    alert("Os números são iguais")
} else {
    alert("Os números são diferentes")
}

//11. Exercicio

let numero16 = parseInt(prompt("Digite a primeira nota: "));

let numero17 = parseInt(prompt("Digite a segunda nota: "));

let numero18 = parseInt(prompt("Digite a terceira nota: "));


let somaDasNotas = (numero16 + numero17 + numero18) / 3;

if (somaDasNotas >= 7) {
    alert("Você foi aprovado!")
} else if ( somaDasNotas ==5) {
    alert("Você está de recuperação")
} else {
    alert("Você foi reprovado")
}

//12. Exercicio

let anoAtual = 2025;

let anoNascimento = parseInt(prompt("Digite o ano do seu nascimento"))

let idadeVoto =  anoAtual - anoNascimento;

if (idadeVoto >= 16) {
    alert("Você já pode votar nas eleições!");
} else {
    alert("Você ainda não pode votar.")
}

//13. Exercicio

let numero19 = parseInt(prompt("Digite um número"));

if (numero19 >= 10 && numero19 <= 50){
    alert("O numero está entre 10 e 50");
} else{
    alert("O número não está entre 10 e 50");
}

//14. Exercicio

let numero20 = parseInt(prompt("Digite um número"));

if ( numero20 % 5 === 0) {
    alert("Este número é multiplo de 5");
} else{
    alert("Este número não é múltiplo de 5");
}


//15. Exercicio

let numero21 = parseInt(prompt("Digite o primeiro número"));

let numero22 = parseInt(prompt("Digite o segundo número"));

let operacao = prompt("Digite o simbolo da oeração (+, -, *, /)");

let resultadoOperacao;

switch (operacao) {
    case "+":
        resultadoOperacao = numero21 + numero22;
        break
    
    case "-":
        resultadoOperacao = numero21 - numero22;
        break

    case "*":
        resultadoOperacao = numero21 * numero22;
        break

    case "/":
        resultadoOperacao = numero21 / numero22;
        break
    
    default:
        alert(" Operação Inválida, use +, -, * ou /")
    }

    if(resultadoOperacao !== undefined) {
        alert("O resultado da operação é: "+ resultadoOperacao);
    }

    //16. Exercicio 

    let numero23 = parseFloat(prompt("Digite o preço"));

    let desconto = numero23 * 0.10;

    let precoComDesconto = numero23 - desconto;

    alert("Preço com desconto de 10% : " + precoComDesconto)

    //17. Exercicio

    let numero24 = parseInt(prompt("Digite um número"));

    if (numero24  % 3 === 0 && numero24 % 5 === 0) {
        alert(" O número é divisivél por 3 e 5 ao mesmo tempo");
    } else {
        alert("O número não é divisivél por 3 e 5 ao mesmo tempo")
    }

    //18. Exercicio

    let numero25 = parseInt(prompt("Digite a sua idade"));

    if (numero25 <= 12) {
        alert("Você é uma criança");
    } else if ( numero25 <= 17){
        alert("Você é um adolescente");
    } else if (numero25 <= 64){
        alert("Você é um adulto");
    } else  {
        alert("Você é um idoso")
    }


    //19. Exercicio

let numero26 = prompt("Digite o primeiro número:");
let numero27 = prompt("Digite o segundo número:");
let numero28 = prompt("Digite o terceiro número:");

let maior, menor;

if (numero26 >= numero27 && numero26 >= numero28) {
    maior = numero26;
} else if (numero27 >= numero26 && numero27 >= numero28) {
    maior = numero27;
} else {
    maior = numero28;
}


if (numero26 <= numero27 && numero26 <= numero28) {
    menor = numero26;
} else if (numero27 <= numero26 && numero27 <= numero28) {
    menor = numero27;
} else {
    menor = numero28;
}

alert(`Os números digitados foram: ${numero26}, ${numero27}, ${numero28}
O maior número é: ${maior}
O menor número é: ${menor}`);

//20. Exercicio

 let numero29 = parseInt(prompt("Digite um número"));

    if (numero29 >= 1 && numero29 <= 100) {
        alert(" O número é positivo e menor que 100 ao mesmo tempo");
    } else {
        alert("O número é positivo e maiorf[v] que 100 ao mesmo tempo");
    }

    //21. Exercicio

    let numero30 = parseInt(prompt("Digite um número de 1 a 7"))

    switch (numero30) {
        case 1: 
        alert("Domingo");
        break

        case 2: 
        alert("Segunda-feira");
        break

        case 3:
        alert("Terça-feira");
        break

        case 4:
        alert("Quarta-feira");
        break

        case 5:
        alert("Quinta-feira");
        break

        case 6:
        alert("Sexta-feira");
        break

        case 7:
        alert("Sábado");
        break
        
        default:
        alert("Número inválido! Por favor digite um número válido");
    }

    //22. Exercicio 

    let numero31 = parseInt(prompt("Digite um número de 1 a 12"))

    switch (numero31) {
        case 1:
        alert("Janeiro");
        break

        case 2:
        alert("Feveiro");

        case 3:
        alert("Março");
        break

        case 4:
        alert("Abril");
        break

        case 5:
        alert("Maio");
        break

        case 6:
        alert("Junho");
        break

        case 7:
        alert("Julho");
        break

        case 8:
        alert("Agosto");
        break

        case 9:
        alert("Setembro");
        break

        case 10:
        alert("Outubro");
        break

        case 11:
        alert("Novembro");
        break

        case 12:
        alert("Dezembro");
        break

        default:
        alert("Número inválido! Digite um número válido");
    }

    //23. Exercicio

    let numero32 = parseInt(prompt("Digite um número de 1 a 12 representando os meses do ano"))

    switch(numero32) {
        case 1:
        alert("Janeiro tem 31 dias");
        break

        case 2:
        alert("Fevereiro tem 28 dias");
        break
        case 3:
        alert("Março tem 31 dias");
        break
        case 4:
        alert("Abril tem 30 dias");
        break
        case 5:
        alert("Maio tem 31 dias");
        break
        case 6:
        alert("Junho tem 30 dias");
        break
        case 7:
        alert("Julho tem 31 dias");
        break
        case 8:
        alert("Agosto tem 31 dias");
        break
        case 9:
        alert("Setembro tem 30 dias");
        break
        case 10:
        alert("Outubro tem 31 dias");
        break
        case 11:
        alert("Novembro tem 30 dias");
        break
        case 12:
        alert("Dezembro tem 31 dias");
        break

        default:
        alert("Número inválido! Digite um número válido");
    }

    //24. Exercicio

    let nomeDaFruta = prompt("Digite o nome da fruta")

    switch(nomeDaFruta) {
        case "maça":
        alert("2.99 Kg");
        break

        case "banana":
        alert("4.99 Kg");
        break

        case "melancia":
        alert("9.99 Kg");
        break

        case "uva":
        alert("7.99 Kg")
        break

        default:
        alert("Fruta sem estoque, tente novamente.");
    }

    //25. Exercicio

    let numero34 = prompt("Digite uma nota A,B,C,D ou F")

    switch(numero34) {
        case "A":
        alert("Excelente!");
        break

        case "B":
        alert("Bom");
        break

        case "C":
        alert("Regular");
        break

        case "D":
        alert("Ruim");
        break

        case "F":
        alert("Reprovado");
        break
        
        default:
        alert("Comando inválido! Digite A,B,C. D ou F");
    }

    //26. Exercicio

    let numero35 = prompt("Digite o nome de um time: Palmeiras, Corinthians ou São Paulo")

    switch(numero35) {
        case "Palmeiras":
        alert("O Palmeiras é o time que mais ganhou clássicos na história entre os quatro grandes do estado. Em 1917, na primeira partida contra o Corinthians, o clube, ainda com o nome de Palestra Italia, venceu por 3 a 0. Os três gols foram marcados por Caetano Izzo.");
        break

        case "Corinthians":
        alert("Embora a Neo Química Arena seja a casa do Corinthians, o maior público da história do clube como mandante ocorreu no Morumbi. Em 1977, mais de 146 mil torcedores assistiram à vitória que quebrou o jejum de quase 23 anos sem títulos.");
        break

        case "Sao Paulo":
        alert("O São Paulo é o único clube do Brasil a ser tricampeão mundial, tendo vencido a Copa Intercontinental e o Mundial de Clubes em 1992, 1993 e 2005.");
        break

        default:
        alert("Gol contra! Digite Palmeiras, Corinthians ou São Paulo");
    }

    //28. Exercicio

    let numero36 = prompt("Digite o nome de uma cor: verde, preto ou vermelho")
 
    switch(numero36) {
        case "verde":
        alert("A cor verde, que acalma e remete à natureza, já foi considerada perigosa no passado. Até o século XIX, o pigmento verde-esmeralda, usado para colorir papéis de parede e roupas, era produzido a partir de um composto tóxico à base de arsênico. A exposição constante a essa cor podia causar intoxicações e, em casos extremos, até a morte.");
        break

        case "preto":
        alert("A cor mais escura do mundo não é o preto comum, mas sim o Vantablack, um material tão escuro que absorve até 99,96% da luz. Quando usado em objetos, ele anula a percepção de profundidade e forma, dando a impressão de um buraco ou vazio. A tecnologia por trás dele é tão complexa que seu uso é restrito a aplicações muito específicas, como na astronomia e em projetos científicos.");
        break

        case "vermelho":
        alert("O vermelho foi a primeira cor a ser nomeada pelo ser humano na maioria das línguas, e em muitas culturas a palavra para cor e vermelho era a mesma. Ele também é a primeira cor que os bebês conseguem enxergar, pois possui o maior comprimento de onda no espectro visível.");
        break

        default:
        alert("Paint deu erro! Escolha verde, preto ou vermelho.");
    }

    //28. Exercicio
     let numero37 = parseInt(prompt("Digite o primeiro número"));

    let numero38 = parseInt(prompt("Digite o segundo número"));

    let operacaoConta = prompt("Digite o simbolo da oeração (+, -, *, /)");

    let resultadoOperacaoConta;

switch (operacaoConta) {
    case "+":
        resultadoOperacaoConta = numero37 + numero38;
        break
    
    case "-":
        resultadoOperacaoConta = numero37 - numero38;
        break

    case "*":
        resultadoOperacaoConta = numero37 * numero38;
        break

    case "/":
        resultadoOperacaoConta = numero37 / numero38;
        break
    
    default:
        alert(" Operação Inválida, use +, -, * ou /")
    }

    if(resultadoOperacaoConta !== undefined) {
        alert("O resultado da operação é: "+ resultadoOperacaoConta);
    }

    //29. Exercicio 

    let nomeSaudacao = prompt("Qual é o seu nome?");

    let horaSaudacao = parseInt(prompt("Que horas são agora? (Digite um número de 0 a 23)"));

if (horaSaudacao >= 0 && horaSaudacao <= 11) {
  alert(`Bom dia, ${nomeSaudacao}! `);
} else if (horaSaudacao >= 12 && horaSaudacao <= 17) {
  alert(`Boa tarde, ${nomeSaudacao}! `);
} else if (horaSaudacao >= 18 && horaSaudacao <= 23) {
  alert(`Boa noite, ${nomeSaudacao}! `);
} else {
  alert("Hora inválida! Digite um número entre 0 e 23.");
}

//30. Exercicio

let opcao = parseInt(prompt(
  "Escolha uma opção:" +
  "1 - Somar dois números" +
  "2 - Descobrir se um número é par ou ímpar" +
  "3 - Calcular média de três notas" +
  "4 - Sair"
));

switch (opcao) {
  case 1:
    let num1 = parseFloat(prompt("Digite o primeiro número:"));
    let num2 = parseFloat(prompt("Digite o segundo número:"));
    let soma = num1 + num2;
    alert(`A soma de ${num1} + ${num2} é = ${soma}`);
    break;

  case 2:
    let numero = parseInt(prompt("Digite um número:"));
    if (numero % 2 === 0) {
      alert(`O número ${numero} é par! `);
    } else {
      alert(`O número ${numero} é ímpar! `);
    }
    break;

  case 3:
    let n1 = parseFloat(prompt("Digite a primeira nota:"));
    let n2 = parseFloat(prompt("Digite a segunda nota:"));
    let n3 = parseFloat(prompt("Digite a terceira nota:"));
    let media = (n1 + n2 + n3) / 3;
    alert(`A média das notas é ${media.toFixed(2)} `);
    break;

  case 4:
    alert("Encerrando o programa... Até logo! ");
    break;

  default:
    alert("Opção inválida! Escolha um número de 1 a 4");
}
