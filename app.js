const apps = [
  {
    name: "Spotify",
    img: "C:/Users/athar/Pictures/Screenshots/spotify.png",
    mobileUrl: "https://open.spotify.com/"
  },
  {
    name: "WhatsApp",
    img: "C:/Users/athar/Pictures/Screenshots/whatsapp.png",
    mobileUrl: "https://web.whatsapp.com/"
  },
  {
    name: "GitHub",
    img: "C:/Users/athar/Pictures/Screenshots/github.png",
    mobileUrl: "https://github.com/"
  },
  {
    name: "Calculator",
    img: "C:/Users/athar/Pictures/Screenshots/calculator.png",
    mobileUrl: "https://www.google.com/search?q=calculator"
  },
  {
    name: "Weather",
    img: "C:/Users/athar/Pictures/Screenshots/weather.png",
    mobileUrl: "https://weather.com/"
  },
  {
    name: "Settings",
    img: "C:/Users/athar/Pictures/Screenshots/settings.png",
    mobileUrl: "https://myaccount.google.com/"
  }
];

const appGrid = document.querySelector("#appGrid");
const clock = document.querySelector("#clock");
const dateText = document.querySelector("#dateText");
const launchTitle = document.querySelector("#launchTitle");
const launchText = document.querySelector("#launchText");
const consoleCard = document.querySelector(".console-card");

const mobileWindowFeatures = [
  "popup=yes",
  "width=390",
  "height=844",
  "left=80",
  "top=60",
  "menubar=no",
  "toolbar=no",
  "location=yes",
  "status=no",
  "scrollbars=yes",
  "resizable=yes"
].join(",");

function renderApps() {
  appGrid.innerHTML = apps
    .map(
      (app) => `
        <button
          class="app-icon launch-target"
          type="button"
          data-app-name="${app.name}"
          data-mobile-url="${app.mobileUrl}"
          aria-label="Open ${app.name}"
        >
          <img src="${app.img}" alt="" />
          <span>${app.name}</span>
        </button>
      `
    )
    .join("");
}

function updateSystemTime() {
  const now = new Date();

  clock.textContent = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });

  dateText.textContent = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  });
}

function setActiveLauncher(target) {
  document
    .querySelectorAll(".launch-target.is-active")
    .forEach((item) => item.classList.remove("is-active"));

  target.classList.add("is-active");
}

function openMobileSite(name, mobileUrl) {
  launchTitle.textContent = name;
  launchText.textContent = `${name} is opening in mobile site mode.`;
  consoleCard.classList.add("is-launched");

  const mobileWindow = window.open(
    mobileUrl,
    `neonos_mobile_${name.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`,
    mobileWindowFeatures
  );

  if (mobileWindow) {
    mobileWindow.focus();
    return;
  }

  launchText.textContent = `${name} is ready, but the mobile window was blocked by the browser.`;
}

function handleLauncherClick(event) {
  const target = event.target.closest(".launch-target");

  if (!target) {
    return;
  }

  event.preventDefault();

  const { appName, mobileUrl } = target.dataset;

  setActiveLauncher(target);
  openMobileSite(appName, mobileUrl);
}

renderApps();
updateSystemTime();
setInterval(updateSystemTime, 1000);
document.addEventListener("click", handleLauncherClick);
