document.addEventListener('DOMContentLoaded', () => {
    const dataInicio = new Date(2019, 3, 10, 12, 30, 0);
    const splashScreen = document.getElementById('splash-screen');
    const mainContent = document.getElementById('main-content');
    const enterButton = document.getElementById('enter-button');
    const counterElement = document.getElementById('counter');
    const musica = document.getElementById('musica-de-fundo');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const playPauseIcon = playPauseBtn.querySelector('i');
    const timelineContainer = document.getElementById('timeline-container');
    const timelineProgress = document.getElementById('timeline-progress');

    enterButton.addEventListener('click', () => {
        splashScreen.style.opacity = '0';
        setTimeout(() => { splashScreen.style.display = 'none'; }, 1000);
        mainContent.style.display = 'flex';
        if (musica) {
            musica.play();
            playPauseIcon.classList.replace('fa-play', 'fa-pause');
        }
        setInterval(atualizarContador, 1000);
        setInterval(criarEmoji, 400);
    });

    playPauseBtn.addEventListener('click', () => {
        if (musica.paused) {
            musica.play();
            playPauseIcon.classList.replace('fa-play', 'fa-pause');
        } else {
            musica.pause();
            playPauseIcon.classList.replace('fa-pause', 'fa-play');
        }
    });

    musica.addEventListener('timeupdate', () => {
        const progressPercent = (musica.currentTime / musica.duration) * 100;
        if (!isNaN(progressPercent)) timelineProgress.style.width = `${progressPercent}%`;
    });

    timelineContainer.addEventListener('click', (e) => {
        musica.currentTime = (e.offsetX / timelineContainer.clientWidth) * musica.duration;
    });

    function atualizarContador() {
        const diff = new Date() - dataInicio;
        let d = Math.floor(diff / (1000 * 60 * 60 * 24));
        let h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        let s = Math.floor((diff % (1000 * 60)) / 1000);
        counterElement.innerHTML = `Sou grato por te conhecer há:<br><span>${d} dias, ${h}h ${m}m ${s}s</span>`;
    }

    function criarEmoji() {
        const emojis = ['✨', '💕', '🥰', '⭐', '🌸', '😊'];
        const emoji = document.createElement('div');
        emoji.classList.add('emoji');
        emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = Math.random() * 100 + 'vw';
        document.body.appendChild(emoji);
        setTimeout(() => { emoji.remove(); }, 10000);
    }
});