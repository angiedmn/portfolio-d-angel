// 🔥 CURSOR LIGHT
const light = document.createElement("div");
light.classList.add("cursor-light");
document.body.appendChild(light);

document.addEventListener("mousemove", e => {
  light.style.left = e.clientX + "px";
  light.style.top = e.clientY + "px";
});

// 🔥 ADVANCED TYPING LOOP
const roles = [
  "AI Engineer",
  "ML Enthusiast",
  "Future Innovator"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const roleEl = document.querySelector(".typing-role");

function typeLoop() {
  const current = roles[roleIndex];

  if (!isDeleting) {
    // typing
    roleEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1200); // pause before deleting
      return;
    }
  } else {
    // deleting
    roleEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeLoop, isDeleting ? 40 : 80);
}

typeLoop();
// CLEAR FIRST (IMPORTANT FIX)
nameEl.textContent = "";
roleEl.textContent = "";

// TYPE NAME
function typeName() {
  if (i < nameText.length) {
    nameEl.textContent += nameText.charAt(i);
    i++;
    setTimeout(typeName, 80);
  } else {
    typeRole();
  }
}

// TYPE ROLE
function typeRole() {
  if (j < roleText.length) {
    roleEl.textContent += roleText.charAt(j);
    j++;
    setTimeout(typeRole, 80);
  }
}

typeName();
const footerText = "Thank you for visiting ✨";
const footerEl = document.querySelector(".footer-text");

let k = 0;

function typeFooter() {
  if (k < footerText.length) {
    footerEl.textContent += footerText.charAt(k);
    k++;
    setTimeout(typeFooter, 60);
  }
}

typeFooter();
const links = document.querySelectorAll(".sidebar a");
const cards = document.querySelectorAll(".info-card");

links.forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();

    const targetId = this.getAttribute("href").substring(1);

    // HOME → scroll top + reset
    if (targetId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      cards.forEach(card => card.classList.remove("lift-all"));
      return;
    }

    const target = document.getElementById(targetId);

    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });

      // 🔥 reset animation
      cards.forEach(card => {
        card.classList.remove("lift-all");
      });

      // force reflow
      void document.body.offsetWidth;

      // apply to ALL cards
      cards.forEach(card => {
        card.classList.add("lift-all");
      });
    }
  });
});
const parts = document.querySelectorAll(".brain-part");
const label = document.querySelector(".brain-label");

parts.forEach(part => {
  part.addEventListener("mouseenter", () => {
    label.textContent = part.dataset.role;
  });

  part.addEventListener("mouseleave", () => {
    label.textContent = "";
  });
});