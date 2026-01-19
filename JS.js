const questoes = [
    {
        pergunta: "Um polígono de 4 lados se chama?",
        opcoes: ["A) Triângulo ", "B) Hexágono", "C) Quadrilátero", "D) Pentágono"],
        correta: 2,
        resposta: null
    },
    {
        pergunta: "A metade de um diâmetro é...",
        opcoes: ["A) Raio", "B) Circunferência", "C) Mediatriz", "D) Baricentro"],
        correta: 0,
        resposta: null
    },
    {
        pergunta: "√(9×4) = √9 × √4?",
        opcoes: ["Verdadeiro", "Falso"],
        correta: 0,
        resposta: null
    },
    {
        pergunta: "O parâmetro (a) na fórmula de equação geral do 1°grau, denotada por Y = aX+b, é chamado de...",
        opcoes: ["A) Coeficiente linear", "B) Incógnita", "C) Solução", "D) Coeficiente angular"],
        correta: 3,
        resposta: null
    },
    {
        pergunta: "O teorema de Pitágoras é criado para qual tipo de triângulo?",
        opcoes: ["A) Equilátero", "B) Retângulo", "C) Escaleno", "D) Oblíquo"],
        correta: 1,
        resposta: null
    },
    {
        pergunta: "Para calcular a área de um círculo, é usado a fórmula 2πr.",
        opcoes: ["Verdadeiro", "Falso"],
        correta: 1,
        resposta: null
    },
    {
        pergunta: "Quantas operações inversas a potenciação possui?",
        opcoes: ["A) 0", "B) 1", "C) 2", "D) 3"],
        correta: 2,
        resposta: null
    },
    {
        pergunta: "Qual o nome dado ao polígono que possui 7 lados?",
        opcoes: ["A) Pentágono ", "B) Heptágono", "C) Decágono ", "D) Hexágono"],
        correta: 1,
        resposta: null
    },
    {
        pergunta: "Uma reta que possui apenas um ponto em comum com uma circunferência é chamada de reta senoide.",
        opcoes: ["Verdadeiro", "Falso"],
        correta: 1,
        resposta: null
    },
    {
        pergunta: "Se o professor Erick possui 3 camisas e 2 calças diferentes entre si, de quantos looks diferentes ele pode fazer?",
        opcoes: ["A) 8", "B) 6", "C) 4", "D) 5"],
        correta: 1,
        resposta: null
    }
];

let questaoAtual = 0;
let enviado = false;

function carregarQuestao() {
    const q = questoes[questaoAtual];

    document.getElementById("numero").innerText =
        "Questão " + (questaoAtual + 1) + " de " + questoes.length;

    document.getElementById("pergunta").innerText = q.pergunta;

    const opcoesDiv = document.getElementById("opcoes");
    opcoesDiv.innerHTML = "";

    for (let i = 0; i < q.opcoes.length; i++) {
        let classe = "opcao";

        if (q.resposta === i) {
            classe += " selecionada";
        }
       
        if (enviado) {
            if (i === q.correta) {
                classe += " certa";
            } else if (i === q.resposta) {
                classe += " errada";
            }
        }

        const checked = q.resposta === i ? "checked" : "";

        opcoesDiv.innerHTML +=
            '<label class="' + classe + '">' +
            '<input type="radio" name="opcao" ' + checked +
            (enviado ? " disabled" : "") +
            ' onclick="selecionarOpcao(' + i + ')">' +
            q.opcoes[i] +
            '</label>';
        
    }

    document.getElementById("btnVoltar").disabled = questaoAtual === 0;

    const btnProximo = document.getElementById("btnProximo");

    if (enviado && questaoAtual === questoes.length - 1) {
       btnProximo.disabled = true;
       btnProximo.innerText = "Enviado";
    } else {
       btnProximo.disabled = false;
       btnProximo.innerText =
         questaoAtual === questoes.length - 1 ? "Enviar" : "Próxima";
    }

}

function selecionarOpcao(index) {
    if (enviado) return;
    questoes[questaoAtual].resposta = index;
    carregarQuestao();
}

function proximaQuestao() {
    if (questaoAtual === questoes.length - 1) {

        for (let q of questoes) {
            if (q.resposta === null) {
                alert("Responda todas as questões antes de enviar!");
                return;
            }
        }

        enviado = true;
        document.getElementById("container").classList.add("enviado");
        carregarQuestao();
        let acertos = 0;

        for (let q of questoes) {
            if (q.resposta === q.correta) {
                acertos++;
            }
        }

        alert("Questionário enviado!\n\nVocê acertou " + acertos + " de " + questoes.length + " questões.");
        return;
    }

    questaoAtual++;
    carregarQuestao();
}

function questaoAnterior() {
    if (questaoAtual > 0) {
        questaoAtual--;
        carregarQuestao();
    }
}

carregarQuestao();