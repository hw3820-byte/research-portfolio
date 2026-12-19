// ChatGPT drafted the music play and pause controls.
// The music only plays on request. The track is "Gymnopedie No. 1" by Kevin MacLeod
// (incompetech.com), CC BY 3.0; the credit is shown in the footer of every page.
// Claude (Anthropic) removed aria-pressed from the music button so that screen readers
// only announce the changing label ("Play music" / "Pause music").

// DOM queries
const audio = document.querySelector('audio');
const music = document.querySelector('#music');
const label = document.querySelector('#label');

audio.volume = 0.35;

// Updates the button text to match whether the music is playing
function showMusicState() {
  label.textContent = audio.paused ? 'Play music' : 'Pause music';
}

// Called when the music button is clicked
function toggleMusic() {
  if (!audio.paused) {
    audio.pause();
    return;
  }
  audio.play().catch(() => {
    label.textContent = 'Retry music';
  });
}

music.addEventListener('click', toggleMusic);
audio.addEventListener('play', showMusicState);
audio.addEventListener('pause', showMusicState);

// ChatGPT assisted with switching between Table 1 results for nine antennas.
const stages = document.querySelectorAll('[data-count]');

// Called when a stage button is clicked: updates the highlighted button and the count text
function showCount(event) {
  stages.forEach(button => button.setAttribute('aria-pressed', String(button === event.currentTarget)));
  document.querySelector('#count').textContent = event.currentTarget.dataset.count + ' buildings served';
}

stages.forEach(button => button.addEventListener('click', showCount));
