// Interactive Favicon
const favicon = document.querySelector('link[rel="icon"]');
const faviconFrames = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="80" font-family="monospace" fill="%233b82f6" font-weight="bold">&lt;_&gt;</text></svg>`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="80" font-family="monospace" fill="%233b82f6" font-weight="bold">&lt;/&gt;</text></svg>`
];
let currentFaviconFrame = 0;
let faviconInterval;

function startFaviconAnimation() {
  faviconInterval = setInterval(() => {
    favicon.href = `data:image/svg+xml,${faviconFrames[currentFaviconFrame]}`;
    currentFaviconFrame = (currentFaviconFrame + 1) % faviconFrames.length;
  }, 1000);
}

// Start animation initially
startFaviconAnimation();

// Change on tab visibility
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    clearInterval(faviconInterval);
    favicon.href = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="80">👋</text></svg>`;
    document.title = "Come back soon! - DevStudio";
  } else {
    startFaviconAnimation();
    document.title = "Professional Web Development";
  }
});

// Typing Animation for Hero Section
const codeSnippet = `function buildWebsite(business) {
  const result = {
    trust: true,
    leads: "increased",
    sales: "growing"
  };
  
  return deployToWeb(result);
}

// Initializing success...
buildWebsite("Your Business");`;

const typewriterEl = document.getElementById('typewriter');
let i = 0;

function typeWriter() {
  if (i < codeSnippet.length) {
    typewriterEl.textContent += codeSnippet.charAt(i);
    i++;
    // Randomize typing speed for realism
    const speed = Math.random() * 50 + 20;
    setTimeout(typeWriter, speed);
  }
}

// Start typing animation after a short delay
setTimeout(typeWriter, 1000);

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

// IMPORTANT: Replace this URL with your Google Apps Script Web App URL once deployed
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxIYoe3jHY46pV-zCjVhF9pUULGQYnJX1IIDDqDEOCMAy2629vd5ckeGt7y6apw9Rgu/exec";

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn.textContent;

  // Show loading state
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;
  formStatus.textContent = '';
  formStatus.className = 'form-status';

  // Gather data
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData.entries());

  // For now, if the URL is not set, just mock the success
  if (GOOGLE_SCRIPT_URL === "YOUR_GOOGLE_SCRIPT_WEB_APP_URL_HERE") {
    setTimeout(() => {
      formStatus.textContent = "Demo Mode: Message sent successfully! (Connect Google Script to receive real data)";
      formStatus.classList.add('status-success');
      contactForm.reset();
      submitBtn.textContent = originalBtnText;
      submitBtn.disabled = false;
    }, 1500);
    return;
  }

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'text/plain;charset=utf-8', // Plain text avoids CORS preflight issues sometimes
      }
    });

    if (response.ok) {
      formStatus.textContent = "Thank you! Your message has been sent.";
      formStatus.classList.add('status-success');
      contactForm.reset();
    } else {
      throw new Error('Network response was not ok');
    }
  } catch (error) {
    console.error('Error submitting form:', error);
    formStatus.textContent = "Oops! Something went wrong. Please try again later.";
    formStatus.classList.add('status-error');
  } finally {
    submitBtn.textContent = originalBtnText;
    submitBtn.disabled = false;
  }
});
