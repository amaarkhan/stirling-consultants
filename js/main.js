const body = document.body;
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const yearNode = document.getElementById("year");
const socialFab = document.getElementById("socialFab");
const fabMain = document.getElementById("fabMain");
const scrollProgress = document.getElementById("scrollProgress");
const sectionNodes = Array.from(document.querySelectorAll("main section[id]"));
const navAnchorNodes = Array.from(document.querySelectorAll(".nav-links .nav-item"));

if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const navItems = document.querySelectorAll('.nav-links a[href^="#"]');
navItems.forEach((item) => {
  item.addEventListener("click", (event) => {
    const targetId = item.getAttribute("href");
    const target = targetId ? document.querySelector(targetId) : null;

    if (!target) {
      return;
    }

    event.preventDefault();
    const offsetTop = target.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: offsetTop, behavior: "smooth" });

    if (navLinks && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});

const savedTheme = localStorage.getItem("stirling-theme");
if (savedTheme === "dark") {
  body.classList.add("dark");
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark");
    localStorage.setItem("stirling-theme", body.classList.contains("dark") ? "dark" : "light");
  });
}

if (contactForm && formNote) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      formNote.textContent = "Please complete all fields with valid details.";
      formNote.style.color = "#cc3d3d";
      return;
    }

    const name = document.getElementById("name");
    formNote.textContent = `Thank you, ${name && name.value ? name.value : "there"}. We will contact you shortly.`;
    formNote.style.color = "#0d8f4f";
    contactForm.reset();
  });
}

if (fabMain && socialFab) {
  fabMain.addEventListener("click", () => {
    socialFab.classList.toggle("open");
  });

  document.addEventListener("click", (event) => {
    if (!socialFab.contains(event.target)) {
      socialFab.classList.remove("open");
    }
  });
}

const heroVisual = document.querySelector(".hero-visual");
window.addEventListener("scroll", () => {
  if (!heroVisual) {
    return;
  }

  const shift = Math.min(window.scrollY * 0.05, 16);
  heroVisual.style.transform = `translateY(${shift}px)`;
});

window.addEventListener("pointermove", (event) => {
  const x = (event.clientX / window.innerWidth) * 100;
  const y = (event.clientY / window.innerHeight) * 100;
  document.documentElement.style.setProperty("--mx", `${x}%`);
  document.documentElement.style.setProperty("--my", `${y}%`);
});

window.addEventListener("scroll", () => {
  if (scrollProgress) {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  }
});

if (sectionNodes.length && navAnchorNodes.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const id = entry.target.getAttribute("id");
        navAnchorNodes.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    {
      root: null,
      threshold: 0.45,
      rootMargin: "-15% 0px -45% 0px"
    }
  );

  sectionNodes.forEach((section) => sectionObserver.observe(section));
}

if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".headline", {
    y: 22,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out"
  });

  gsap.from(".subheadline, .hero-actions", {
    y: 16,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    delay: 0.25,
    ease: "power2.out"
  });

  gsap.utils.toArray(".reveal-up").forEach((el) => {
    gsap.fromTo(
      el,
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%"
        }
      }
    );
  });

  gsap.utils.toArray(".reveal-scale").forEach((el) => {
    gsap.fromTo(
      el,
      { scale: 0.95, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%"
        }
      }
    );
  });
} else {
  const revealElements = document.querySelectorAll(".reveal-up, .reveal-scale");
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "none";
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));
}
