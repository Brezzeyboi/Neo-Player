// scripts/player.js
export function initPlayer() {
let current = 0;
let isPlaying = false;
let progress = 0;
let progressInterval = null;

// Track favorite songs by index
let favorites = JSON.parse(localStorage.getItem('neoFavorites')) || Array(songs.length).fill(false);
if (favorites.length !== songs.length) {
  favorites = Array(songs.length).fill(false);
  localStorage.setItem('neoFavorites', JSON.stringify(favorites));
}

// DOM elements
const cover = document.getElementById('cover');
const songTitle = document.getElementById('songTitle');
const songArtist = document.getElementById('songArtist');
const playBtn = document.getElementById('playPause');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progressBar = document.getElementById('progressBar');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const songNumber = document.getElementById('songNumber');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const playlistList = document.getElementById('playlistList');
const seekbar = document.getElementById('seekbar');
const loopBtn = document.getElementById('loopBtn');
const loopIcon = document.getElementById('loopIcon');
const loopDot = document.getElementById('loopDot');

let isLooping = false;

loopBtn.addEventListener('click', () => {
  isLooping = !isLooping;
  loopBtn.classList.toggle('active', isLooping);
  loopDot.classList.toggle('hidden', !isLooping);
  
  // Optional: Integrate with audio loop logic
  const audio = document.getElementById('audio'); // Make sure your <audio> tag has id="audio"
  if (audio) audio.loop = isLooping;
});


// DOM for heart
const favHeartBtn = document.getElementById('favHeart');
const favHeartSvg = document.getElementById('favHeartSvg');
const favHeartPath = document.getElementById('favHeartPath');

function formatTime(sec) {
  sec = Math.floor(sec);
  return `${Math.floor(sec / 60)}:${(sec % 60).toString().padStart(2, '0')}`;
}

// Update heart icon state
function updateFavHeart() {
  if (!favHeartSvg) return;
  if (favorites[current]) {
    favHeartSvg.classList.add('fav-heart', 'filled');
    favHeartSvg.classList.remove('fav-heart-unfilled');
    favHeartPath.setAttribute('fill', '#ff3b3b');
    favHeartPath.setAttribute('stroke', '#ff3b3b');
  } else {
    favHeartSvg.classList.add('fav-heart');
    favHeartSvg.classList.remove('filled');
    favHeartPath.setAttribute('fill', 'none');
    favHeartPath.setAttribute('stroke', '#fff');
  }
}

// Heart click event
if (favHeartBtn) {
  favHeartBtn.addEventListener('click', () => {
    favorites[current] = !favorites[current];
    localStorage.setItem('neoFavorites', JSON.stringify(favorites));
    updateFavHeart();
    renderPlaylist();
  });
}

function renderPlaylist() {
  if (!playlistList) return;
  playlistList.innerHTML = '';
  songs.forEach((song, idx) => {
    const li = document.createElement('li');
    li.className = 'playlist-item' + (idx === current ? ' active' : '');
    li.innerHTML = `
      <img src="${song.cover}" class="playlist-cover" alt="${song.title}">
      <div class="playlist-info" style="flex:1;">
        <div class="playlist-title" style="display:flex;align-items:center;">
          ${song.title}
          ${favorites[idx] ? `<svg class="playlist-heart" viewBox="0 0 24 24"><path d="M12 21C12 21 4 13.5 4 8.5C4 5.42 6.42 3 9.5 3C11.24 3 12.91 3.81 14 5.08C15.09 3.81 16.76 3 18.5 3C21.58 3 24 5.42 24 8.5C24 13.5 16 21 16 21H12Z" /></svg>` : ''}
        </div>
        <div class="playlist-artist">${song.artist}</div>
      </div>
    `;
    li.addEventListener('click', () => {
      current = idx;
      renderSong(current);
      setPlayState(isPlaying);
      if (isPlaying) audio.play();
      renderPlaylist();
    });
    playlistList.appendChild(li);
  });
}

// Render song info
function renderSong(idx) {
  const song = songs[idx];
  cover.classList.add('hidden');
  cover.src = song.cover;
  cover.onload = () => cover.classList.remove('hidden');
  songTitle.textContent = song.title;
  songArtist.textContent = song.artist;
  audio.src = song.audio;
  audio.currentTime = 0;

  if (durationEl) durationEl.textContent = '0:00';
  if (currentTimeEl) currentTimeEl.textContent = '0:00';
  progress = 0;
  progressBar.style.width = '0%';
  renderPlaylist();

  // Handle duration updates
  audio.onloadedmetadata = () => {
    if (durationEl) durationEl.textContent = formatTime(audio.duration);
  };
  if (audio.readyState >= 1 && audio.duration) {
    if (durationEl) durationEl.textContent = formatTime(audio.duration);
  }

  // Start playing if it was playing before
  if (isPlaying) {
    audio.play();
    setPlayState(true);
  } else {
    setPlayState(false);
  }

  updateFavHeart();

  // 💡 Set page title dynamically (optional)
  document.title = `${song.title} – ${song.artist}`;

  // ✅ Media Session API: show song info in system popup
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: song.title,
      artist: song.artist,
      album: 'NeoPlayer',
      artwork: [
        {
          src: song.cover,
          sizes: '300x300',
          type: 'image/png' // or jpg based on your cover format
        }
      ]
    });

    // Optional: Keyboard/media key support
    navigator.mediaSession.setActionHandler('play', () => {
      isPlaying = true;
      setPlayState(true);
    });
    navigator.mediaSession.setActionHandler('pause', () => {
      isPlaying = false;
      setPlayState(false);
    });
    navigator.mediaSession.setActionHandler('previoustrack', () => {
      current = (current - 1 + songs.length) % songs.length;
      renderSong(current);
    });
    navigator.mediaSession.setActionHandler('nexttrack', () => {
      current = (current + 1) % songs.length;
      renderSong(current);
    });
  }
}


// Play/Pause icon toggle
function setPlayState(playing) {
  if (playing) {
    playIcon.style.visibility = 'hidden';
    playIcon.style.opacity = '0';
    pauseIcon.style.visibility = 'visible';
    pauseIcon.style.opacity = '1';
    audio.play();
  } else {
    playIcon.style.visibility = 'visible';
    playIcon.style.opacity = '1';
    pauseIcon.style.visibility = 'hidden';
    pauseIcon.style.opacity = '0';
    audio.pause();
  }
}

// Sync progress bar and time with audio
audio.ontimeupdate = () => {
  if (audio.duration) {
    const percent = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = percent + '%';
    if (seekbar) seekbar.value = percent;
    if (currentTimeEl) currentTimeEl.textContent = formatTime(audio.currentTime);
  }
};

// Seek functionality
if (seekbar) {
  seekbar.addEventListener('input', (e) => {
    if (audio.duration) {
      const percent = parseFloat(seekbar.value);
      audio.currentTime = (percent / 100) * audio.duration;
    }
  });
}

audio.onended = () => {
  if (!audio.loop) {
    nextBtn.click();
  }
};

// Event listeners
playBtn.addEventListener('click', () => {
  isPlaying = !isPlaying;
  setPlayState(isPlaying);
});

prevBtn.addEventListener('click', () => {
  current = (current - 1 + songs.length) % songs.length;
  renderSong(current);
  if (isPlaying) audio.play();
});

nextBtn.addEventListener('click', () => {
  current = (current + 1) % songs.length;
  renderSong(current);
  if (isPlaying) audio.play();
});

// Loop button event
if (loopBtn) {
  loopBtn.addEventListener('click', () => {
    isLooping = !isLooping;
    audio.loop = isLooping;
    loopBtn.classList.toggle('active', isLooping);
  });
}
loopBtn.addEventListener('click', () => {
  isLooping = !isLooping;
  loopBtn.classList.toggle('active', isLooping);
  loopDot.classList.toggle('hidden', !isLooping);

  const audio = document.getElementById('audio');
  if (audio) audio.loop = isLooping;
});

// Initial render
  renderSong(current);
  setPlayState(false);
  renderPlaylist();
}