import { RENOVATION_PROJECTS } from './data/renovationProjects.js';
import { mountBeforeAfterSection } from './components/BeforeAfterSection.js';

const mountNode = document.getElementById('renovation-showcase');
if (mountNode) {
  mountBeforeAfterSection(mountNode, RENOVATION_PROJECTS);
}

// Sticky mobile navigation drawer toggle
const menuToggle = document.querySelector('[data-menu-toggle]');
const mobileDrawer = document.getElementById('mobile-nav-drawer');

if (menuToggle && mobileDrawer) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    mobileDrawer.hidden = isOpen;
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
    });
  });
}

// Consultation inquiry form feedback
const inquireForm = document.querySelector('[data-inquire-form]');
const feedbackEl = document.querySelector('[data-inquire-feedback]');

if (inquireForm && feedbackEl) {
  inquireForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(inquireForm);
    const name = String(formData.get('name') ?? '').trim();
    const contact = String(formData.get('contact') ?? '').trim();
    const city = String(formData.get('city') ?? 'Delhi NCR');
    const scope = String(formData.get('scope') ?? 'Full Residence Remodel');

    if (!name || !contact) {
      feedbackEl.hidden = false;
      feedbackEl.textContent =
        'Please enter your name and email or phone number so our studio desk can reach out.';
      return;
    }

    feedbackEl.hidden = false;
    feedbackEl.textContent = `Thank you, ${name}. Your ${scope.toLowerCase()} inquiry for ${city} has been logged—our principal architect will write back to ${contact} within 2 business days.`;
    inquireForm.reset();
  });
}
