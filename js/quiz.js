var perguntas = {
    quimica: [
        [
            'Qual é a importância da perícia técnica após uma explosão em uma indústria química?',
            [
                'Aumentar a produção da empresa',
                'Identificar as causas do acidente e evitar novas ocorrências',
                'Acelerar a construção da indústria',
                'Diminuir o número de funcionários',
            ],
            2,
        ],

        [
            'Qual foi a principal descoberta dos pesquisadores do MIT na nanoquímica?',
            [
                'Criar nanopartículas usando apenas metais',
                'Utilizar ligantes flexíveis para formar novas estruturas cristalinas',
                'Eliminar o uso de moléculas na química',
                'Impedir a formação de materiais cristalinos',
            ],
            2,
        ],

        [
            'Qual foi a descoberta do Instituto Max Planck sobre os bioplásticos PHA?',
            [
                'Apenas bactérias conseguem degradá-los',
                ' Alguns animais possuem enzimas capazes de quebrá-los',
                'Os bioplásticos não podem ser reciclados',
                'Os animais produzem plástico a partir do petróleo',
            ],
            2,
        ],

        [
            'O que a nova técnica química permite fazer com o calor desperdiçado?',
            [
                'Transformá-lo em combustível',
                ' Convertê-lo em eletricidade',
                'Eliminar a poluição do ar',
                'Transformá-lo em água potável',
            ],
            2,
        ],

        [
            ' O que é desintoxicação?',
            ['Limpar o organismo', 'Praticar esportes', 'Fazer exames', 'Tomar vitaminas'],
            1,
        ],

        [
            'O que Israel acusa o Irã de desenvolver?',
            ['Vacinas', 'Armas químicas', 'Remédios', 'Combustíveiso'],
            2,
        ],

        [
            'O que a cafeína bloqueia no cérebro?',
            ['Adenosina', 'Glicose', 'Proteína', 'Oxigênio'],
            1,
        ],

        [
            'O que são moléculas quirais?',
            [
                'Moléculas que não possuem átomos',
                'Moléculas com formas espelhadas',
                'Moléculas que não reagem',
                'Moléculas formadas apenas por água',
            ],
            2,
        ],

        [
            'Qual elemento forma o novo anel aromático?',
            ['Carbono', 'Oxigênio', 'Silício', 'Hidrogênio'],
            3,
        ],

        ['Qual molécula é usada na técnica?', ['Cafeína', 'Fenantrolina', 'Glicose', 'Etanol'], 3],
    ],

    geografia: [
        [
            'Qual país teve seu espaço aéreo invadido por drones e mísseis durante o conflito??',
            ['Alemanha', 'Polônia', 'Japão', 'França'],
            2,
        ],

        [
            'Por que a Rússia foi banida das competições internacionais de futebol?',
            [
                'Por problemas financeiros',
                'Pela guerra contra a Ucrânia',
                'Por não se classificar para a Copa',
                'Por decisão dos jogadores',
            ],
            2,
        ],

        [
            'O que acontece quando o Rio Itapetininga recebe mais água do que sua calha suporta?',
            [
                'O rio seca',
                'A água evapora',
                'O rio transborda e alaga áreas próximas',
                'O rio muda de direção',
            ],
            3,
        ],

        [
            'O que caracteriza o fenômeno climático El Niño?',
            [
                ' O resfriamento dos oceanos',
                'O aquecimento anormal das águas do Oceano Pacífico',
                'O aumento das geleiras',
                'A diminuição da temperatura global',
            ],
            2,
        ],

        [
            'Por que o Oriente Médio é tão importante para a economia mundial?',
            [
                'Pela produção de alimentos',
                'Pelas reservas de petróleo e gás natural',
                'Pelo turismo de inverno',
                'ela fabricação de automóveis',
            ],
            2,
        ],

        [
            'Qual é o principal objetivo do programa Artemis, liderado pela NASA?',
            [
                'Explorar o fundo dos oceanos',
                'Enviar satélites para Marte',
                'Retornar à Lua e estabelecer presença humana',
                'Construir uma estação espacial em Vênus',
            ],
            3,
        ],

        [
            'Qual tecnologia é utilizada para monitorar o desmatamento na Amazônia e no Cerrado?',
            [' GPS de celulares', 'Satélites', 'Radares de aeroportos', 'Câmeras de segurança'],
            2,
        ],

        [
            'O que são os inselbergs?',
            [
                'Rios subterrâneos',
                'Montanhas isoladas de rocha exposta',
                'Florestas alagadas',
                'Dunas de areia',
            ],
            2,
        ],

        [
            'Qual tecnologia permitiu descobrir construções antigas escondidas na Amazônia?',
            ['GPS', 'LiDAR', 'Radar meteorológico', 'Satélite de comunicação'],
            2,
        ],

        ['O que é alto-mar?', ['Rios', 'Lagos', 'Águas internacionais', 'Praias'], 3],
    ],
};

var materia = '';
var pontos = 0;

function iniciarQuiz(escolha) {
    materia = escolha;

    document.getElementById('inicio').classList.add('escondido');

    document.getElementById('areaQuiz').classList.remove('escondido');

    document.getElementById('resultado').innerHTML = '';

    document.getElementById('voltar').classList.add('escondido');

    if (materia == 'quimica') {
        document.getElementById('titulo').innerHTML = 'Quiz de Química';
    } else {
        document.getElementById('titulo').innerHTML = 'Quiz de Geografia';
    }

    mostrarPerguntas();
}

function mostrarPerguntas() {
    var texto = '';

    for (var i = 0; i < 10; i++) {
        texto += "<div class='pergunta'>";

        texto += '<h3>' + (i + 1) + '. ' + perguntas[materia][i][0] + '</h3>';

        for (var j = 0; j < 4; j++) {
            texto += "<label class='opcao'>";

            texto += "<input type='radio' name='p" + i + "' value='" + j + "'>";

            texto += perguntas[materia][i][1][j];

            texto += '</label>';
        }

        texto += '</div>';
    }

    document.getElementById('perguntas').innerHTML = texto;
}

function corrigir() {
    pontos = 0;

    for (var i = 0; i < 10; i++) {
        var resposta = document.querySelector('input[name="p' + i + '"]:checked');

        if (resposta == null) {
            alert('Responda todas as perguntas!');
            return;
        }

        if (resposta.value == perguntas[materia][i][2]) {
            pontos++;
        }
    }

    document.getElementById('resultado').innerHTML = 'Você acertou ' + pontos + ' de 10 perguntas!';

    document.getElementById('voltar').classList.remove('escondido');
}

function voltar() {
    document.getElementById('areaQuiz').classList.add('escondido');

    document.getElementById('inicio').classList.remove('escondido');
}
