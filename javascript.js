// ===== Sticky Header Effect =====
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    header.classList.toggle("sticky", window.scrollY > 50);
});

// ===== Active Menu Highlight =====
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

// ===== Smooth Scroll =====
navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});

// ===== Typing Effect =====
const typingText = ["Web Developer.", "Frontend Expert.", "WordPress Designer."];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {
    if (count === typingText.length) {
        count = 0;
    }

    currentText = typingText[count];
    letter = currentText.slice(0, ++index);

    document.querySelector(".hero h2").textContent = letter;

    if (letter.length === currentText.length) {
        setTimeout(() => {
            index = 0;
            count++;
        }, 1500);
    }

    setTimeout(type, 100);
})();

// ===== Scroll Reveal Animation =====
const revealElements = document.querySelectorAll(".card, .portfolio-item, .resume-box div");

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
}

revealElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "0.6s ease";
});

const progressBars = document.querySelectorAll(".progress");

window.addEventListener("load", () => {
    progressBars.forEach(bar => {
        bar.style.width = bar.getAttribute("data-width");
    });
});


window.addEventListener("load", () => {
    const bars = document.querySelectorAll(".progress");
    bars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = "0";
        setTimeout(() => {
            bar.style.width = width;
        }, 200);
    });
});

window.addEventListener("scroll", function(){
    document.querySelectorAll(".service-card").forEach(card=>{
        card.style.opacity="1";
        card.style.transform="translateY(0)";
    });
});


function showMore(){
  var text = document.getElementById("moreText");

  if(text.style.display === "none"){
    text.style.display = "block";
  } else{
    text.style.display = "none";
  }
}