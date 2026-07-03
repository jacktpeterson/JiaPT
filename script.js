const portrait = document.querySelector("#portrait");
const forgeButton = document.querySelector("#forgeButton");
const jesterButton = document.querySelector("#jesterButton");
const helpMessage = document.querySelector("#helpMessage");
const musicButton = document.querySelector("#musicButton");
const musicTrack = document.querySelector("#musicTrack");
const stage = document.querySelector(".stage");
const beingImage = document.querySelector("#beingImage");
let forgeStage = 0;
let trackName = "RÜFÜS";

window.setTimeout(() => {
  forgeButton.classList.add("is-visible");
}, 5000);

const startMusic = async () => {
  if (trackName === "RÜFÜS" && musicTrack.currentTime < 45) {
    musicTrack.currentTime = 45;
  }

  try {
    await musicTrack.play();
  } catch {
    // Some browsers require one interaction before allowing audible autoplay.
  }
};

if (musicTrack.readyState >= 1) {
  startMusic();
} else {
  musicTrack.addEventListener("loadedmetadata", startMusic, { once: true });
}

musicButton.addEventListener("click", async () => {
  if (musicTrack.paused) {
    if (trackName === "RÜFÜS" && musicTrack.currentTime < 45) {
      musicTrack.currentTime = 45;
    }
    await musicTrack.play();
  } else {
    musicTrack.pause();
  }
});

musicTrack.addEventListener("play", () => {
  musicButton.classList.add("is-playing");
  musicButton.setAttribute("aria-label", `Pause ${trackName}`);
});

musicTrack.addEventListener("pause", () => {
  musicButton.classList.remove("is-playing");
  musicButton.setAttribute("aria-label", `Play ${trackName}`);
});

const switchToPipeline = () => {
  trackName = "Pipeline";
  musicTrack.addEventListener("loadedmetadata", () => {
    musicTrack.currentTime = 16;
  }, { once: true });
  musicTrack.src = "PIPELINE.mp4";
  musicTrack.load();
  musicButton.querySelector("span").textContent = "Pipeline";
  musicButton.setAttribute("aria-label", "Pause Pipeline");
  musicTrack.play().catch(() => {
    musicButton.setAttribute("aria-label", "Play Pipeline");
  });
};

forgeButton.addEventListener("click", () => {
  portrait.classList.remove("is-anime");
  portrait.removeAttribute("tabindex");
  forgeStage += 1;

  if (forgeStage === 1) {
    portrait.dataset.stage = "smile";
    stage.style.setProperty("--backdrop", 'url("Smile.png")');
    forgeButton.textContent = "FORGE AGAIN!!";
  } else if (forgeStage === 2) {
    portrait.dataset.stage = "devil";
    stage.style.setProperty("--backdrop", 'url("Devil.png")');
    forgeButton.textContent = "FORGE PIPELINE??";
    switchToPipeline();
  } else if (forgeStage === 3) {
    portrait.dataset.stage = "mao";
    stage.style.setProperty("--backdrop", 'url("Mao.png")');
    forgeButton.textContent = "FORGE PIPELINE! WE LIVE!!!";
  } else if (forgeStage === 4) {
    portrait.dataset.stage = "nc";
    stage.style.setProperty("--backdrop", 'url("NC.png")');
    forgeButton.textContent = 'IT"S TIME!!';
  } else {
    const beingImages = ["Being.png", "being2.png", "being3.png"];
    let beingIndex = 0;

    portrait.dataset.stage = "being";
    beingImage.src = beingImages[beingIndex];
    stage.style.setProperty("--backdrop", `url("${beingImages[beingIndex]}")`);
    window.setInterval(() => {
      beingIndex = (beingIndex + 1) % beingImages.length;
      beingImage.src = beingImages[beingIndex];
      stage.style.setProperty("--backdrop", `url("${beingImages[beingIndex]}")`);
    }, 1500);

    forgeButton.textContent = "forged";
    forgeButton.disabled = true;
  }
});

jesterButton.addEventListener("click", () => {
  const isVisible = helpMessage.classList.toggle("is-visible");
  jesterButton.setAttribute("aria-expanded", String(isVisible));
});

portrait.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "mouse" && portrait.dataset.stage === "normal") {
    portrait.classList.toggle("is-anime");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    helpMessage.classList.remove("is-visible");
    jesterButton.setAttribute("aria-expanded", "false");
  }
});
