// client/js/ui/landing.js
import { elements } from "./dom.js";

// --- Helper function to fetch data ---
async function fetchData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(`Failed to fetch data from ${url}:`, error);
    return [];
  }
}

// --- Dynamic Content Loading ---
export async function loadDynamicContent() {
  const [features, testimonials, faqs] = await Promise.all([
    fetchData("/data/features.json"),
    fetchData("/data/testimonials.json"),
    fetchData("/data/faqs.json"),
  ]);

  if (elements.featuresContainer) {
    elements.featuresContainer.innerHTML = features
      .map(
        (f) => `
            <div class="feature-card p-8 rounded-xl">
                <div class="feature-icon-bg">${f.icon}</div>
                <h3 class="text-2xl font-bold text-white mb-3">${f.title}</h3>
                <p class="text-gray-400">${f.description}</p>
            </div>
        `
      )
      .join("");
  }

  if (elements.testimonialsContainer) {
    elements.testimonialsContainer.innerHTML = testimonials
      .map(
        (t) => `
            <div class="testimonial-card p-8 rounded-xl relative">
                <span class="absolute top-4 left-6 text-7xl brand-yellow opacity-10 font-serif">“</span>
                <p class="text-lg text-gray-200 z-10 relative">${t.quote}</p>
                <div class="flex items-center mt-6">
                    <img src="${t.image}" class="w-12 h-12 rounded-full" alt="${t.name}">
                    <div class="ml-4">
                        <p class="font-bold text-white">${t.name}</p>
                        <p class="text-sm text-gray-400">${t.title}</p>
                    </div>
                </div>
            </div>
        `
      )
      .join("");
  }

  if (elements.faqAccordion) {
    elements.faqAccordion.innerHTML = faqs
      .map(
        (f) => `
            <div class="faq-item">
                <button class="faq-question" data-action="toggle-faq">
                    <span>${f.question}</span>
                    <span class="faq-icon">+</span>
                </button>
                <div class="faq-answer">
                    <p>${f.answer}</p>
                </div>
            </div>
        `
      )
      .join("");
  }
}

// --- Scroll Animations ---
export function setupScrollAnimations() {
  const sections = document.querySelectorAll(".fade-in-section");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.1 }
  );
  sections.forEach((section) => observer.observe(section));
}

// --- Stats UI (Keeping it here as it's part of landing page) ---
export function displayStats(stats) {
  if (elements.totalVisits && elements.uniqueUsers) {
    elements.totalVisits.textContent = stats.totalVisits.toLocaleString();
    elements.uniqueUsers.textContent = stats.uniqueUsers.toLocaleString();
  }
}
