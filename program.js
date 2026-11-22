const dayLinks = [...document.querySelectorAll(".day-jump a")];
const dayCards = [...document.querySelectorAll(".day-card")];

function updateActiveDay() {
  const activeHash = dayLinks.some((link) => link.hash === window.location.hash)
    ? window.location.hash
    : dayLinks[0]?.hash;

  dayLinks.forEach((link) => {
    if (link.hash === activeHash) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  dayCards.forEach((card) => {
    card.classList.toggle("is-active", `#${card.id}` === activeHash);
  });
}

window.addEventListener("hashchange", updateActiveDay);
updateActiveDay();
