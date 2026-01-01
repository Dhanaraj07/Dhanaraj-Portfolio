const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");
const links = navLinks.querySelectorAll("a");
menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
links.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });

const progressBars = document.querySelectorAll(".progress-bar");
progressBars.forEach(bar => {
  const value = bar.getAttribute("data-progress");
  setTimeout(() => {
    bar.style.width = value + "%";
  }, 300);
});

document.addEventListener("DOMContentLoaded", () => {
  const experienceCard = document.querySelector(".experience-card");
  if (!experienceCard) return;
  experienceCard.style.opacity = "0";
  experienceCard.style.transform = "translateY(30px)";
  setTimeout(() => {
    experienceCard.style.transition = "all 0.6s ease";
    experienceCard.style.opacity = "1";
    experienceCard.style.transform = "translateY(0)";
  }, 200);
});

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".skill-card, .language-card");
  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    setTimeout(() => {
      card.style.transition = "all 0.5s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 150);
  });
});

const form = document.getElementById("contactForm");
const sendBtn = document.getElementById("sendBtn");
const status = document.getElementById("status");
form.addEventListener("submit", function (e) {
  e.preventDefault(); 
  sendBtn.innerText = "Sending...";
  sendBtn.disabled = true;
  status.innerText = "";
  fetch(form.action, {
    method: "POST",
    body: new FormData(form),
    headers: {
      Accept: "application/json",
    },
  })
    .then((response) => {
      if (response.ok) {
        status.innerText = "✅ Thank you! We will contact you soon.";
        form.reset();
        sendBtn.innerText = "Sent ✔";
      } else {
        status.innerText = "❌ Something went wrong. Try again.";
        sendBtn.innerText = "✈ Send Message";
      }
    })
    .catch(() => {
      status.innerText = "❌ Network error. Try later.";
      sendBtn.innerText = "✈ Send Message";
    })
    .finally(() => {
      sendBtn.disabled = false;
    });
});

const footerText = document.querySelector(".footer p");
if (footerText) {
  const year = new Date().getFullYear();
  footerText.innerHTML = `© ${year} Dhanaraj S. All rights reserved.`;
}
