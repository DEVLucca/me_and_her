const frasesPorSentimento = {
    triste: [
        "Ei, lembre-se de que você é incrível e muito forte. ✨",
        "Não fica assim... eu fico aqui com você até tudo melhorar. 🌤️",
        "Respeite o seu tempo, você tem um brilho único. 💫",
        "Sempre que o desânimo bater, saiba que te admiro muito. 😊",
        "Dias ruins passam, e você é maior do que qualquer tristeza. ⭐"
    ],
    cansada: [
        "Respire fundo... agora é o seu momento de pausar. Descanse. ☁️",
        "Deixe os problemas de lado por um momento. Estou com você. ☕",
        "O mundo espera. Agora o foco é o seu descanso. 🔋",
        "Pode se apoiar em mim sempre que o cansaço bater. 🕊️",
        "Você fez o seu melhor hoje e isso já é o suficiente. 🌿"
    ],
    saudade: [
        "A saudade só existe porque os nossos momentos são bons. 😊",
        "Mesmo longe, você está nos meus pensamentos. ✨",
        "Já já a gente se vê para matar essa saudade! 🎈",
        "Pense em algo bom que vivemos... a saudade diminui. 💖",
        "Contando os minutos para te ver e dar boas risadas! ⏳"
    ],
    feliz: [
        "Ver o seu sorriso é a melhor coisa que existe! 🥰",
        "Fico muito feliz em ver você brilhando assim! ⭐",
        "Que o seu dia continue leve e cheio de motivos para sorrir! 🌸",
        "Você merece todo o sucesso e alegria do mundo! 🎆",
        "O seu sorriso é contagiante! Continue feliz assim. 🌈"
    ]
};

function abrirModal(sentimento) {
    const modal = document.getElementById('modal-overlay');
    const fraseTexto = document.getElementById('modal-frase');
    const lista = frasesPorSentimento[sentimento];
    
    if (lista) {
        fraseTexto.textContent = lista[Math.floor(Math.random() * lista.length)];
        modal.style.display = 'flex';
        modal.classList.add('ativo');
    }
}

function fecharModal() {
    const modal = document.getElementById('modal-overlay');
    modal.style.display = 'none';
    modal.classList.remove('ativo');
}