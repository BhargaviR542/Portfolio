/* =============================================
   BHARGAVI RAVIPATI PORTFOLIO — APP JS
   Angular-inspired component architecture
   ============================================= */

// ---- Component: Navbar ----
const NavbarComponent = (() => {
  const navbar  = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const allLinks  = document.querySelectorAll('.nav-link');

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveLink();
  }

  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    allLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  function toggleMenu() {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  }

  function init() {
    window.addEventListener('scroll', onScroll, { passive: true });
    hamburger.addEventListener('click', toggleMenu);
    allLinks.forEach(link => link.addEventListener('click', closeMenu));
    onScroll();
  }

  return { init };
})();

// ---- Component: ScrollReveal ----
const ScrollRevealComponent = (() => {
  function init() {
    const targets = document.querySelectorAll(
      '.skill-category, .timeline-card, .project-card, .edu-card, .cert-card, .contact-item, .social-card, .about-info'
    );
    targets.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 60);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    targets.forEach(el => observer.observe(el));
  }

  return { init };
})();

// ---- Component: BackToTop ----
const BackToTopComponent = (() => {
  const btn = document.getElementById('backToTop');

  function init() {
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  return { init };
})();

// ---- Component: SmoothScroll ----
const SmoothScrollComponent = (() => {
  function init() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', e => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  return { init };
})();

// ---- Component: TypingEffect (Hero) ----
const TypingEffectComponent = (() => {
  function init() {
    const roles = ['Software Engineer', 'Generative AI Developer', 'Java Full Stack Dev', 'Cloud Solutions Builder'];
    let roleIdx = 0, charIdx = 0, deleting = false;
    const el = document.querySelector('.hero-greeting');
    if (!el) return;

    // Optional subtle typing effect on greeting
    const greetings = ["Hello, I'm", "Hi there, I'm", "Welcome — I'm"];
    let gi = 0;
    setInterval(() => {
      gi = (gi + 1) % greetings.length;
      el.style.opacity = '0';
      setTimeout(() => {
        el.textContent = greetings[gi];
        el.style.opacity = '1';
      }, 300);
    }, 4000);
    el.style.transition = 'opacity 0.3s ease';
  }

  return { init };
})();

// ---- Component: SkillHighlight ----
const SkillHighlightComponent = (() => {
  function init() {
    const tags = document.querySelectorAll('.skill-tag');
    tags.forEach(tag => {
      tag.addEventListener('mouseenter', () => {
        tag.style.transform = 'scale(1.08)';
      });
      tag.addEventListener('mouseleave', () => {
        tag.style.transform = '';
      });
    });
  }

  return { init };
})();

// ---- Component: ProjectCardEffect ----
const ProjectCardEffectComponent = (() => {
  function init() {
    const cards = document.querySelectorAll('.project-card, .timeline-card');
    cards.forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
        const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 6;
        card.style.transform = `translateY(-6px) perspective(600px) rotateY(${x}deg) rotateX(${-y}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.4s ease';
        setTimeout(() => { card.style.transition = ''; }, 400);
      });
    });
  }

  return { init };
})();

// ---- Bootstrap App ----
document.addEventListener('DOMContentLoaded', () => {
  NavbarComponent.init();
  ScrollRevealComponent.init();
  BackToTopComponent.init();
  SmoothScrollComponent.init();
  TypingEffectComponent.init();
  SkillHighlightComponent.init();
  ProjectCardEffectComponent.init();
});
