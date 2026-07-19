const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.classList.remove('menu-open');
    });
  });
}

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((el) => revealObserver.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('visible'));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  if (!target) return;

  const duration = 1400;
  const step = 16;
  const increment = target / (duration / step);
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.round(current).toLocaleString() + (el.dataset.suffix || '+');
  }, step);
}

const counters = document.querySelectorAll('[data-count]');

if ('IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.target.dataset.count) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((el) => counterObserver.observe(el));
} else {
  counters.forEach((el) => animateCounter(el));
}

document.querySelectorAll('.faq-item__q').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach((faq) => faq.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

const prices = {
  starter: { monthly: '$57.29', annual: '$51.56', billedM: 'Billed monthly', billedA: 'Billed annually ($618.72/yr, save 10%)' },
  pro: { monthly: '$175.21', annual: '$157.69', billedM: 'Billed monthly', billedA: 'Billed annually ($1,892.28/yr, save 10%)' },
  team: { monthly: '$470.61', annual: '$423.55', billedM: 'Billed monthly', billedA: 'Billed annually ($5,082.60/yr, save 10%)' },
};

function toggleBilling() {
  const annual = document.getElementById('billingToggle')?.checked;
  Object.entries(prices).forEach(([key, price]) => {
    const priceEl = document.getElementById(`price-${key}`);
    const billedEl = document.getElementById(`billed-${key}`);
    if (priceEl) priceEl.innerHTML = `${annual ? price.annual : price.monthly}<span>/mo</span>`;
    if (billedEl) billedEl.textContent = annual ? price.billedA : price.billedM;
  });
}

let currentStep = 1;
const totalSteps = 3;

function nextStep(target) {
  const currentEl = document.getElementById(`step-${currentStep}`);
  if (currentEl) {
    const required = currentEl.querySelectorAll('[required]');
    for (const field of required) {
      if (!field.value.trim()) {
        field.focus();
        field.style.borderColor = 'var(--red)';
        setTimeout(() => {
          field.style.borderColor = '';
        }, 1500);
        return;
      }
    }
  }
  setStep(target);
}

function prevStep(target) {
  setStep(target);
}

function setStep(target) {
  document.querySelectorAll('.form-step').forEach((el) => el.classList.remove('active'));
  const targetEl = document.getElementById(`step-${target}`);
  if (targetEl) targetEl.classList.add('active');

  for (let i = 1; i <= totalSteps; i += 1) {
    const dot = document.getElementById(`dot-${i}`);
    if (!dot) continue;
    dot.classList.remove('active', 'done');
    if (i < target) dot.classList.add('done');
    if (i === target) dot.classList.add('active');
  }
  currentStep = target;
}

function showToast(msg, duration = 3500) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('toast--show');
  setTimeout(() => toast.classList.remove('toast--show'), duration);
}

// TODO: replace YOUR_FORM_ID with the ID from your Formspree form (formspree.io/forms).
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

async function postToFormspree(form, subject) {
  const data = new FormData(form);
  data.set('_subject', subject);
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    body: data,
    headers: { Accept: 'application/json' },
  });
  return response.ok;
}

function submitContactForm(e) {
  e.preventDefault();
  const form = e.target;
  const button = form.querySelector('[type="submit"]');
  const originalLabel = button ? button.textContent : '';
  if (button) {
    button.disabled = true;
    button.textContent = 'Sending…';
  }

  postToFormspree(form, 'New task request from taskitorg.com')
    .then((ok) => {
      if (ok) {
        showToast("Received. We'll reply within one business hour.");
        form.reset();
        setStep(1);
      } else {
        showToast('Something went wrong sending that. Please email us directly.');
      }
    })
    .catch(() => showToast('Something went wrong sending that. Please email us directly.'))
    .finally(() => {
      if (button) {
        button.disabled = false;
        button.textContent = originalLabel;
      }
    });
}

function submitNewsletter(e) {
  e.preventDefault();
  const form = e.target;
  const button = form.querySelector('[type="submit"]');
  const originalLabel = button ? button.textContent : '';
  if (button) button.disabled = true;

  postToFormspree(form, 'Newsletter signup from taskitorg.com')
    .then((ok) => {
      if (ok) {
        showToast("You're in. Check your inbox for a confirmation.");
        form.reset();
      } else {
        showToast('Something went wrong. Please try again.');
      }
    })
    .catch(() => showToast('Something went wrong. Please try again.'))
    .finally(() => {
      if (button) {
        button.disabled = false;
        button.textContent = originalLabel;
      }
    });
}

(function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a:not(.btn)').forEach((link) => {
    const href = link.getAttribute('href') || '';
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();
