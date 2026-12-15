// Dane z js/memories.js oraz js/media.js (z zabezpieczeniem przed brakiem plików)
const activeMemories = typeof memories !== "undefined" && Array.isArray(memories) ? memories : [];
const activePlaylist = typeof playlist !== "undefined" ? playlist : [];
const activeImagesByMemory = typeof imagesByMemory !== "undefined" ? imagesByMemory : {};

function getMemoryImages(memory) {
    const generated = activeImagesByMemory[String(memory.id)];
    if (Array.isArray(generated) && generated.length > 0) {
        return generated;
    }
    return memory.images || [];
}

// --- MAPA LEAFLET ---
const INITIAL_CENTER = [51.15, 16.6];
const INITIAL_ZOOM = 8;

const map = L.map("map", {
    zoomControl: false
}).setView(INITIAL_CENTER, INITIAL_ZOOM);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap"
}).addTo(map);

const routeLayer = L.layerGroup().addTo(map);
const markersLayer = L.layerGroup().addTo(map);

const heartIcon = L.divIcon({
    className: "heart-pin-wrapper",
    html: `
        <div class="heart-pin" aria-hidden="true">
            <svg viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
                         2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09
                         C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5
                         c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
        </div>
    `,
    iconSize: [34, 34],
    iconAnchor: [17, 17]
});

// --- NAGŁÓWEK I RESET WIDOKU ---
const memoriesCounter = document.getElementById("memories-counter");
const resetViewBtn = document.getElementById("reset-view-btn");

function formatMemoriesCount(visible, total) {
    if (visible === 0) return `0 z ${total} momentów`;
    if (visible === 1) return total === 1 ? "1 moment" : `1 z ${total} momentów`;
    return visible === total ? `${total} momenty` : `${visible} z ${total} momentów`;
}

// --- PANEL WSPOMNIENIA I PASEK OSI CZASU ---
const drawer = document.getElementById("memory-drawer");
const closeDrawerBtn = document.getElementById("close-drawer");
const memoryTitle = document.getElementById("memory-title");
const memoryDate = document.getElementById("memory-date");
const memoryGallery = document.getElementById("memory-gallery");
const memoryDescription = document.getElementById("memory-description");
const timelineBar = document.getElementById("timeline-bar");

function setTimelineVisibility(isVisible) {
    if (!timelineBar) return;
    timelineBar.classList.toggle("is-hidden", !isVisible);
}

function openMemoryDrawer(memory) {
    memoryTitle.textContent = memory.title;
    memoryDate.textContent = memory.dateLabel;
    memoryDescription.textContent = memory.description;

    memoryGallery.innerHTML = "";
    getMemoryImages(memory).forEach((imgSrc) => {
        const img = document.createElement("img");
        img.src = imgSrc;
        img.alt = memory.title;
        memoryGallery.appendChild(img);
    });

    setTimelineVisibility(false);
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
}

function closeMemoryDrawer() {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    setTimelineVisibility(true);
}

closeDrawerBtn.addEventListener("click", closeMemoryDrawer);
map.on("click", closeMemoryDrawer);

// --- OŚ CZASU I PINESKI ---
const sortedMemories = [...activeMemories].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
);

const timelineSlider = document.getElementById("timeline-slider");
const timelineLabel = document.getElementById("timeline-label");
const timelineDate = document.getElementById("timeline-date");

timelineSlider.min = 0;
timelineSlider.max = sortedMemories.length;
timelineSlider.value = sortedMemories.length;

function renderPinsUpTo(count) {
    markersLayer.clearLayers();
    routeLayer.clearLayers();

    const visibleMemories = sortedMemories.slice(0, count);

    if (visibleMemories.length >= 2) {
        L.polyline(
            visibleMemories.map((m) => m.coords),
            {
                color: "#ff6ea1",
                weight: 2.5,
                opacity: 0.75,
                dashArray: "6 8"
            }
        ).addTo(routeLayer);
    }

    visibleMemories.forEach((memory) => {
        const marker = L.marker(memory.coords, { icon: heartIcon }).addTo(markersLayer);
        marker.on("click", (e) => {
            L.DomEvent.stopPropagation(e);
            openMemoryDrawer(memory);
            map.panTo(memory.coords);
        });
    });

    if (memoriesCounter) {
        memoriesCounter.textContent = formatMemoriesCount(
            visibleMemories.length,
            sortedMemories.length
        );
    }

    if (count === 0) {
        timelineLabel.textContent = "Początek";
        timelineDate.textContent = "";
    } else if (count >= sortedMemories.length) {
        timelineLabel.textContent = "Wszystkie momenty";
        const last = sortedMemories[sortedMemories.length - 1];
        timelineDate.textContent = last ? last.dateLabel : "";
    } else {
        const current = sortedMemories[count - 1];
        timelineLabel.textContent = `Do: ${current.title}`;
        timelineDate.textContent = current.dateLabel;
    }
}

if (resetViewBtn) {
    resetViewBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const visible = sortedMemories.slice(0, Number(timelineSlider.value));
        if (visible.length > 0) {
            const bounds = L.latLngBounds(visible.map((m) => m.coords));
            map.fitBounds(bounds, {
                paddingTopLeft: [32, 96],
                paddingBottomRight: [32, 190],
                maxZoom: 12
            });
        } else {
            map.setView(INITIAL_CENTER, INITIAL_ZOOM);
        }
    });
}

timelineSlider.addEventListener("input", (e) => {
    renderPinsUpTo(Number(e.target.value));
});

renderPinsUpTo(sortedMemories.length);

// --- ODTWARZACZ MUZYKI ---
const audio = document.getElementById("audio-element");
const trackTitle = document.getElementById("track-title");
const playBtn = document.getElementById("play-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const progressBar = document.getElementById("progress-bar");

let currentTrackIndex = 0;
let isSeeking = false;

function loadTrack(index, autoPlay = false) {
    if (!activePlaylist.length) {
        trackTitle.textContent = "Brak utworu";
        return;
    }
    currentTrackIndex = (index + activePlaylist.length) % activePlaylist.length;
    const track = activePlaylist[currentTrackIndex];
    audio.src = track.src;
    trackTitle.textContent = track.title;
    progressBar.value = 0;

    if (autoPlay) {
        audio.play().catch(() => {});
    }
}

function updatePlayButton() {
    playBtn.textContent = audio.paused ? "▶" : "⏸";
}

playBtn.addEventListener("click", () => {
    if (!activePlaylist.length) return;
    if (!audio.src) {
        loadTrack(currentTrackIndex, true);
        return;
    }
    if (audio.paused) {
        audio.play().catch(() => {});
    } else {
        audio.pause();
    }
});

prevBtn.addEventListener("click", () => {
    loadTrack(currentTrackIndex - 1, !audio.paused);
});

nextBtn.addEventListener("click", () => {
    loadTrack(currentTrackIndex + 1, !audio.paused);
});

audio.addEventListener("play", updatePlayButton);
audio.addEventListener("pause", updatePlayButton);
audio.addEventListener("ended", () => {
    loadTrack(currentTrackIndex + 1, true);
});

audio.addEventListener("timeupdate", () => {
    if (isSeeking || !audio.duration) return;
    progressBar.value = (audio.currentTime / audio.duration) * 100;
});

progressBar.addEventListener("input", () => {
    isSeeking = true;
});

progressBar.addEventListener("change", () => {
    if (audio.duration) {
        audio.currentTime = (Number(progressBar.value) / 100) * audio.duration;
    }
    isSeeking = false;
});

if (activePlaylist.length) {
    loadTrack(0, false);
}

window.addEventListener("resize", () => {
    map.invalidateSize();
});
setTimeout(() => map.invalidateSize(), 100);

// --- DUŻO LOSOWYCH SERDUSZEK W TLE (WERSJA GĘSTSZA) ---
(function spawnAmbientHearts() {
    const container = document.getElementById("ambient-hearts");
    if (!container) return;

    const palette = [
        "#ff4d8d",
        "#ff75a8",
        "#ff9ebb",
        "#c084fc",
        "#a855f7",
        "#e879f9"
    ];

    const isCompact = window.innerWidth < 768;
    const count = isCompact ? 75 : 120;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
        const el = document.createElement("span");
        el.className = "ambient-heart";

        // Część malutka (tło/gwiezdny pył), część średnia, kilka większych
        const tier = Math.random();
        const size =
            tier < 0.55
                ? (8 + Math.random() * 9).toFixed(1)
                : tier < 0.9
                    ? (17 + Math.random() * 12).toFixed(1)
                    : (29 + Math.random() * 10).toFixed(1);

        const x = (Math.random() * 100).toFixed(2);
        const y = (Math.random() * 100).toFixed(2);
        const rot = (-45 + Math.random() * 90).toFixed(1);
        const dx = (-14 + Math.random() * 28).toFixed(1);
        const dy = (-16 + Math.random() * 32).toFixed(1);
        const opacity = (0.14 + Math.random() * 0.34).toFixed(2);
        const duration = (7 + Math.random() * 13).toFixed(1);
        const delay = (-Math.random() * 14).toFixed(1);
        const color = palette[Math.floor(Math.random() * palette.length)];

        el.style.setProperty("--size", `${size}px`);
        el.style.setProperty("--x", `${x}%`);
        el.style.setProperty("--y", `${y}%`);
        el.style.setProperty("--rot", `${rot}deg`);
        el.style.setProperty("--dx", `${dx}px`);
        el.style.setProperty("--dy", `${dy}px`);
        el.style.setProperty("--opacity", opacity);
        el.style.setProperty("--duration", `${duration}s`);
        el.style.setProperty("--delay", `${delay}s`);
        el.style.setProperty("--heart-color", color);

        el.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
        fragment.appendChild(el);
    }

    container.replaceChildren(fragment);
})();

// --- POJEDYNCZE SERCA LATAJĄCE LOSOWO NA PIERWSZYM PLANIE ---
(function spawnForegroundHearts() {
    const container = document.getElementById("foreground-hearts");
    if (!container) return;

    const palette = ["#ff4d8d", "#ff75a8", "#ff9ebb", "#e879f9", "#f472b6"];
    const count = (window.innerWidth < 768 ? 14 : 22)*5;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
        const el = document.createElement("span");
        el.className = "foreground-heart";

        const size = (14 + Math.random() * 18).toFixed(1);
        const x = (5 + Math.random() * 90).toFixed(2);
        const y = (10 + Math.random() * 80).toFixed(2);

        // Losowy kierunek lotu (w górę, po skosie albo lekko w bok)
        const angle = (-Math.PI * 0.85) + Math.random() * (Math.PI * 0.7);
        const distance = 65 + Math.random() * 115;
        const tx = (Math.cos(angle) * distance).toFixed(1);
        const ty = (Math.sin(angle) * distance).toFixed(1);

        const rot = (-30 + Math.random() * 60).toFixed(1);
        const endRot = (Number(rot) + (-25 + Math.random() * 50)).toFixed(1);
        const opacity = (0.15 + Math.random() * 0.8).toFixed(2);
        const duration = (6 + Math.random() * 7).toFixed(1);
        const delay = (-Math.random() * 9).toFixed(1);
        const color = palette[Math.floor(Math.random() * palette.length)];

        el.style.setProperty("--size", `${size}px`);
        el.style.setProperty("--x", `${x}%`);
        el.style.setProperty("--y", `${y}%`);
        el.style.setProperty("--tx", `${tx}px`);
        el.style.setProperty("--ty", `${ty}px`);
        el.style.setProperty("--rot", `${rot}deg`);
        el.style.setProperty("--end-rot", `${endRot}deg`);
        el.style.setProperty("--opacity", opacity);
        el.style.setProperty("--duration", `${duration}s`);
        el.style.setProperty("--delay", `${delay}s`);
        el.style.setProperty("--heart-color", color);

        el.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
        fragment.appendChild(el);
    }

    container.replaceChildren(fragment);
})();

const volumeBar = document.getElementById("volume-bar");
const VOLUME_STORAGE_KEY = "lcards_player_volume";

if (volumeBar) {
    const savedVolume = Number(localStorage.getItem(VOLUME_STORAGE_KEY));
    const initialVolume =
        !Number.isNaN(savedVolume) && savedVolume >= 0 && savedVolume <= 1
            ? savedVolume
            : Number(volumeBar.value);

    audio.volume = initialVolume;
    volumeBar.value = String(initialVolume);

    volumeBar.addEventListener("input", (e) => {
        const vol = Number(e.target.value);
        audio.volume = vol;
        localStorage.setItem(VOLUME_STORAGE_KEY, String(vol));
    });
}