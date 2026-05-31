const BASES = {
    Dabangg: "https://archive.org/download/Dabangg06TereMastMastDoNain/",
};

const PLAYLIST = [
    {
        title: "Tere Mast Mast Do Nain",
        artist: "Rahat Fateh Ali Khan",
        src: BASES.Dabangg + encodeURIComponent("Dabangg - 01 - Tere Mast Mast Do Nain.mp3"),
        cover: "https://picsum.photos/seed/bolly1/600/600"
    },
    {
        title: "Munni Badnaam",
        artist: "Mamta Sharma",
        src: BASES.Dabangg + encodeURIComponent("Dabangg - 02 - Munni Badnaam.mp3"),
        cover: "https://picsum.photos/seed/bolly2/600/600"
    },
    {
        title: "Chori Kiya Re Jiya",
        artist: "Sonu Nigam, Shreya Ghoshal",
        src: BASES.Dabangg + encodeURIComponent("Dabangg - 03 - Chori Kiya Re Jiya.mp3"),
        cover: "https://picsum.photos/seed/bolly3/600/600"
    },
    {
        title: "Hud Hud Dabangg",
        artist: "Sukhwinder Singh, Wajid",
        src: BASES.Dabangg + encodeURIComponent("Dabangg - 04 - Hud Hud Dabangg.mp3"),
        cover: "https://picsum.photos/seed/bolly4/600/600"
    },
    {
        title: "Humka Peeni Hai",
        artist: "Mika Singh",
        src: BASES.Dabangg + encodeURIComponent("Dabangg - 05 - Humka Peeni Hai.mp3"),
        cover: "https://picsum.photos/seed/bolly5/600/600"
    },
    {
        title: "Dabangg Theme",
        artist: "Sajid-Wajid",
        src: BASES.Dabangg + encodeURIComponent("Dabangg - 10 - Dabangg Theme.mp3"),
        cover: "https://picsum.photos/seed/bolly6/600/600"
    },

];

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const shuffleBtn = document.getElementById("shuffle");
const autoplayBtn = document.getElementById("autoplay");
const seek = document.getElementById("seek");
const volume = document.getElementById("volume");
const titleEl = document.getElementById("title");
const artistEl = document.getElementById("artist");
const coverEl = document.getElementById("cover");
const currentEl = document.getElementById("current");
const durationEl = document.getElementById("duration");
const tracksEl = document.getElementById("tracks");
const countEl = document.getElementById("count");
const playerEl = document.querySelector(".player");

let index = 0, shuffle = false, autoplay = true, seeking = false;

const fmt = (s) => {
    if (!isFinite(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
};

function renderPlaylist() {
    countEl.textContent = `${PLAYLIST.length} tracks`;
    tracksEl.innerHTML = "";
    PLAYLIST.forEach((t, i) => {
        const li = document.createElement("li");
        li.className = i === index ? "active" : "";
        li.innerHTML = `
      <img src="${t.cover}" alt="" />
      <div>
        <div class="t-title">${t.title}</div>
        <div class="t-artist">${t.artist}</div>
      </div>
      <div class="t-dur" data-i="${i}">—</div>`;
        li.addEventListener("click", () => { index = i; load(true); });
        tracksEl.appendChild(li);
    });
    PLAYLIST.forEach((t, i) => {
        const a = new Audio();
        a.preload = "metadata";
        a.src = t.src;
        a.addEventListener("loadedmetadata", () => {
            const el = tracksEl.querySelector(`[data-i="${i}"]`);
            if (el) el.textContent = fmt(a.duration);
        });
    });
}

function load(autoPlay) {
    const t = PLAYLIST[index];
    audio.src = t.src;
    titleEl.textContent = t.title;
    artistEl.textContent = t.artist;
    coverEl.src = t.cover;
    [...tracksEl.children].forEach((li, i) => li.classList.toggle("active", i === index));
    if (autoPlay) audio.play().catch(() => { });
}

function togglePlay() { if (audio.paused) audio.play(); else audio.pause(); }
function next() {
    if (shuffle) {
        let n; do { n = Math.floor(Math.random() * PLAYLIST.length); } while (n === index && PLAYLIST.length > 1);
        index = n;
    } else { index = (index + 1) % PLAYLIST.length; }
    load(true);
}
function prev() {
    if (audio.currentTime > 3) { audio.currentTime = 0; return; }
    index = (index - 1 + PLAYLIST.length) % PLAYLIST.length;
    load(true);
}

playBtn.addEventListener("click", togglePlay);
nextBtn.addEventListener("click", next);
prevBtn.addEventListener("click", prev);
shuffleBtn.addEventListener("click", () => { shuffle = !shuffle; shuffleBtn.classList.toggle("active", shuffle); });
autoplayBtn.addEventListener("click", () => { autoplay = !autoplay; autoplayBtn.classList.toggle("active", autoplay); });

audio.addEventListener("play", () => { playBtn.textContent = "❚❚"; playerEl.classList.add("playing"); });
audio.addEventListener("pause", () => { playBtn.textContent = "▶"; playerEl.classList.remove("playing"); });
audio.addEventListener("loadedmetadata", () => { durationEl.textContent = fmt(audio.duration); seek.max = audio.duration; });
audio.addEventListener("timeupdate", () => {
    currentEl.textContent = fmt(audio.currentTime);
    if (!seeking) seek.value = audio.currentTime;
});
audio.addEventListener("ended", () => { if (autoplay) next(); });

seek.addEventListener("input", () => { seeking = true; });
seek.addEventListener("change", () => { audio.currentTime = seek.value; seeking = false; });
volume.addEventListener("input", () => { audio.volume = volume.value; });
audio.volume = volume.value;

document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT") return;
    if (e.code === "Space") { e.preventDefault(); togglePlay(); }
    if (e.code === "ArrowRight") next();
    if (e.code === "ArrowLeft") prev();
});

renderPlaylist();
load(false);
