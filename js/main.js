(() => {
  const loading = document.getElementById("loadingScreen");
  const topbar = document.getElementById("topbar");
  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");
  const music = document.getElementById("musicPlayer");
  const musicControl = document.getElementById("musicControl");
  const musicLabel = musicControl.querySelector(".music-label");
  let musicStarted = false;

  // A different track is chosen on each fresh page load.
  const tracks = ["music/1.mp3", "music/2.mp3", "music/3.mp3"];
  music.src = tracks[Math.floor(Math.random() * tracks.length)];

  window.addEventListener("load", () => {
    window.setTimeout(() => loading.classList.add("done"), 350);
    createPetals();
  });

  function createPetals() {
    const layer = document.querySelector(".floating-petals");
    if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const count = window.innerWidth < 600 ? 13 : 24;
    for (let i = 0; i < count; i++) {
      const petal = document.createElement("i");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${9 + Math.random() * 12}s`;
      petal.style.animationDelay = `${-Math.random() * 18}s`;
      petal.style.setProperty("--drift", `${-90 + Math.random() * 180}px`);
      petal.style.transform = `scale(${.55 + Math.random() * .8})`;
      layer.appendChild(petal);
    }
  }

  async function startMusic() {
    try {
      await music.play();
      musicStarted = true;
      musicControl.classList.add("playing");
      musicLabel.textContent = "Music on";
    } catch {
      musicLabel.textContent = "Tap for music";
    }
  }
  // Browsers block sound autoplay until a visitor interacts with the page.
  document.addEventListener("pointerdown", () => {
    if (!musicStarted && !music.paused) return;
    if (!musicStarted) startMusic();
  }, { once: true });

  musicControl.addEventListener("click", async () => {
    if (music.paused) {
      await startMusic();
    } else {
      music.pause();
      musicControl.classList.remove("playing");
      musicLabel.textContent = "Music off";
    }
  });

  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "×" : "☰";
  });
  navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }));

  window.addEventListener("scroll", () => {
    topbar.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
})();
