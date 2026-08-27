const audio = document.getElementById('audio-player');
const mainPlayBtn = document.getElementById('main-play-btn');
const progressBar = document.getElementById('progress-bar');
const volumeBar = document.getElementById('volume-bar');
const songTitle = document.getElementById('song-title');
const songArtist = document.getElementById('song-artist');
const currentCover = document.getElementById('current-cover');
const currentTimeEl = document.getElementById('current-time');
const durationTimeEl = document.getElementById('duration-time');

let isPlaying = false;

// Função para tocar uma música ao clicar no Card
function playSong(title, artist, src) {
  songTitle.textContent = title;
  songArtist.textContent = artist;
  audio.src = src;
  
  audio.play();
  isPlaying = true;
  updatePlayButton();
}

// Botão de Play/Pause Principal
mainPlayBtn.addEventListener('click', () => {
  if (!audio.src) return;

  if (isPlaying) {
    audio.pause();
    isPlaying = false;
  } else {
    audio.play();
    isPlaying = true;
  }
  updatePlayButton();
});

function updatePlayButton() {
  const icon = mainPlayBtn.querySelector('i');
  if (isPlaying) {
    icon.className = 'fa-solid fa-pause';
  } else {
    icon.className = 'fa-solid fa-play';
  }
}

// Atualizar a barra de progresso da música
audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progressBar.value = progressPercent;
    
    // Formatar tempos (00:00)
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationTimeEl.textContent = formatTime(audio.duration);
  }
});

// Mudança manual no progresso
progressBar.addEventListener('input', () => {
  const seekTime = (progressBar.value / 100) * audio.duration;
  audio.currentTime = seekTime;
});

// Controle de Volume
volumeBar.addEventListener('input', () => {
  audio.volume = volumeBar.value / 100;
});

// Utilitário para formatar segundos em minutos e segundos
function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}