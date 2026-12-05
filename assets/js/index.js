// ! Variables -------------------------------------------------------------------------------------------------------------------------------
var htmlElement = document.documentElement;
var bodyElement = document.body;

// Navbar Scrollspy & Scroll to Top
var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
var scrollToTopBtn = document.getElementById('scroll-to-top');

// Dark / Light Theme
var themeToggleBtn = document.getElementById('theme-toggle-button');
var savedTheme = localStorage.getItem('portfolio-theme');

// Portfolio Filter Tabs
var filterButtons = document.querySelectorAll('.portfolio-filter');
var portfolioItems = document.querySelectorAll('.portfolio-item');

// Testimonials Carousel
var carousel = document.getElementById('testimonials-carousel');
var testimonialCards = document.querySelectorAll('.testimonial-card');
var nextTestimonialBtn = document.getElementById('next-testimonial');
var prevTestimonialBtn = document.getElementById('prev-testimonial');
var carouselIndicators = document.querySelectorAll('.carousel-indicator');
var currentSlide = 0;

// Settings Sidebar (Fonts & Colors)
var settingsToggleBtn = document.getElementById('settings-toggle');
var settingsSidebar = document.getElementById('settings-sidebar');
var closeSettingsBtn = document.getElementById('close-settings');
var resetSettingsBtn = document.getElementById('reset-settings');
var fontButtons = document.querySelectorAll('.font-option');
var themeColorsGrid = document.getElementById('theme-colors-grid');

var savedFont = localStorage.getItem('portfolio-font');
var savedColor = localStorage.getItem('portfolio-color');

var themeColors = [
  { id: 'indigo', name: 'نيلي وبنفسجي', primary: '#6366f1', secondary: '#8b5cf6', accent: '#a855f7' },
  { id: 'emerald', name: 'زمردي', primary: '#10b981', secondary: '#059669', accent: '#34d399' },
  { id: 'rose', name: 'وردي', primary: '#f43f5e', secondary: '#e11d48', accent: '#fb7185' },
  { id: 'amber', name: 'كهرماني', primary: '#f59e0b', secondary: '#d97706', accent: '#fbbf24' },
  { id: 'sky', name: 'سماوي', primary: '#0ea5e9', secondary: '#3b82f6', accent: '#38bdf8' },
  { id: 'fuchsia', name: 'أرجواني', primary: '#8b5cf6', secondary: '#ec4899', accent: '#f472b6' },
  { id: 'teal', name: 'فيروزي', primary: '#14b8a6', secondary: '#0d9488', accent: '#2dd4bf' },
  { id: 'orange', name: 'برتقالي', primary: '#f97316', secondary: '#ef4444', accent: '#fb923c' },
];

// ! Actions (Event Listener) --------------------------------------------------------------------------------------------------------------

// Initialize saved settings & UI state on load
initTheme();
createColorButtons();
applyFont(savedFont || 'tajawal');
applyColor(savedColor || 'indigo');
updateActiveNavLink();
updateScrollToTopBtn();
updateCarousel();

// Scroll events (Scrollspy + Scroll to Top visibility)
window.addEventListener('scroll', function () {
  updateActiveNavLink();
  updateScrollToTopBtn();
});

// Scroll to Top click
if (scrollToTopBtn) {
  scrollToTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Theme Toggle click
if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', toggleTheme);
}

// Portfolio Filter Tabs click
for (var i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener('click', function () {
    var filterValue = this.getAttribute('data-filter');
    setActiveFilterButton(this);
    filterPortfolioItems(filterValue);
  });
}

// Testimonials Carousel buttons & indicators
if (nextTestimonialBtn) {
  nextTestimonialBtn.addEventListener('click', nextSlide);
}

if (prevTestimonialBtn) {
  prevTestimonialBtn.addEventListener('click', prevSlide);
}

for (var j = 0; j < carouselIndicators.length; j++) {
  carouselIndicators[j].addEventListener('click', function () {
    var index = Number(this.getAttribute('data-index'));
    currentSlide = index;
    updateCarousel();
  });
}

window.addEventListener('resize', updateCarousel);

// Settings Sidebar open / close / reset
if (settingsToggleBtn) {
  settingsToggleBtn.addEventListener('click', function () {
    var isOpen = settingsSidebar.getAttribute('aria-hidden') === 'false';
    toggleSettingsSidebar(!isOpen);
  });
}

if (closeSettingsBtn) {
  closeSettingsBtn.addEventListener('click', function () {
    toggleSettingsSidebar(false);
  });
}

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && settingsSidebar.getAttribute('aria-hidden') === 'false') {
    toggleSettingsSidebar(false);
  }
});

document.addEventListener('click', function (event) {
  var isOpen = settingsSidebar.getAttribute('aria-hidden') === 'false';
  if (isOpen && !settingsSidebar.contains(event.target) && !settingsToggleBtn.contains(event.target)) {
    toggleSettingsSidebar(false);
  }
});

for (var k = 0; k < fontButtons.length; k++) {
  fontButtons[k].addEventListener('click', function () {
    var chosenFont = this.getAttribute('data-font');
    applyFont(chosenFont);
    localStorage.setItem('portfolio-font', chosenFont);
  });
}

if (resetSettingsBtn) {
  resetSettingsBtn.addEventListener('click', resetAllSettings);
}

// ! Functions -----------------------------------------------------------------------------------------------------------------------------

// 1. Navbar Scrollspy
function updateActiveNavLink() {
  var scrollPosition = window.scrollY + 140;
  var isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20;
  var activeIndex = 0;

  if (isAtBottom && navLinks.length > 0) {
    activeIndex = navLinks.length - 1;
  } else {
    for (var i = 0; i < navLinks.length; i++) {
      var sectionId = navLinks[i].getAttribute('href');
      var section = document.querySelector(sectionId);
      if (section) {
        var sectionTop = section.getBoundingClientRect().top + window.scrollY;
        if (scrollPosition >= sectionTop) {
          activeIndex = i;
        }
      }
    }
  }

  for (var j = 0; j < navLinks.length; j++) {
    if (j === activeIndex) {
      navLinks[j].classList.add('active');
      navLinks[j].setAttribute('aria-current', 'page');
    } else {
      navLinks[j].classList.remove('active');
      navLinks[j].removeAttribute('aria-current');
    }
  }
}

// 2. Dark / Light Theme
function initTheme() {
  if (savedTheme === 'light') {
    htmlElement.classList.remove('dark');
    if (themeToggleBtn) themeToggleBtn.setAttribute('aria-pressed', 'false');
  } else {
    htmlElement.classList.add('dark');
    if (themeToggleBtn) themeToggleBtn.setAttribute('aria-pressed', 'true');
  }
}

function toggleTheme() {
  if (htmlElement.classList.contains('dark')) {
    htmlElement.classList.remove('dark');
    localStorage.setItem('portfolio-theme', 'light');
    if (themeToggleBtn) themeToggleBtn.setAttribute('aria-pressed', 'false');
  } else {
    htmlElement.classList.add('dark');
    localStorage.setItem('portfolio-theme', 'dark');
    if (themeToggleBtn) themeToggleBtn.setAttribute('aria-pressed', 'true');
  }
}

// 3. Portfolio Filter Tabs
function setActiveFilterButton(selectedBtn) {
  for (var i = 0; i < filterButtons.length; i++) {
    var btn = filterButtons[i];
    if (btn === selectedBtn) {
      btn.setAttribute('aria-pressed', 'true');
      btn.className =
        'portfolio-filter active px-8 py-3 rounded-xl bg-linear-to-r from-primary to-secondary text-white font-bold transition-all duration-300 hover:shadow-lg hover:shadow-primary/50';
    } else {
      btn.setAttribute('aria-pressed', 'false');
      btn.className =
        'portfolio-filter px-8 py-3 rounded-xl bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold transition-all duration-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700';
    }
  }
}

function filterPortfolioItems(filterValue) {
  for (var i = 0; i < portfolioItems.length; i++) {
    var item = portfolioItems[i];
    var category = item.getAttribute('data-category');
    if (filterValue === 'all' || category === filterValue) {
      item.classList.remove('hidden');
    } else {
      item.classList.add('hidden');
    }
  }
}

// 4. Testimonials Carousel
function getVisibleCardsCount() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

function nextSlide() {
  var maxIndex = testimonialCards.length - getVisibleCardsCount();
  if (currentSlide >= maxIndex) {
    currentSlide = 0;
  } else {
    currentSlide++;
  }
  updateCarousel();
}

function prevSlide() {
  var maxIndex = testimonialCards.length - getVisibleCardsCount();
  if (currentSlide <= 0) {
    currentSlide = maxIndex;
  } else {
    currentSlide--;
  }
  updateCarousel();
}

function updateCarousel() {
  if (!carousel || testimonialCards.length === 0) return;

  var visibleCount = getVisibleCardsCount();
  var maxIndex = testimonialCards.length - visibleCount;
  if (currentSlide > maxIndex) currentSlide = maxIndex;
  if (currentSlide < 0) currentSlide = 0;

  var movePercent = (currentSlide * 100) / visibleCount;
  carousel.style.transform = 'translateX(' + movePercent + '%)';

  for (var i = 0; i < carouselIndicators.length; i++) {
    var dot = carouselIndicators[i];
    if (i === currentSlide) {
      dot.setAttribute('aria-selected', 'true');
      dot.classList.add('bg-accent', 'scale-125');
      dot.classList.remove('bg-slate-400', 'dark:bg-slate-600');
    } else {
      dot.setAttribute('aria-selected', 'false');
      dot.classList.remove('bg-accent', 'scale-125');
      dot.classList.add('bg-slate-400', 'dark:bg-slate-600');
    }
  }
}

// 5. Settings Sidebar
function toggleSettingsSidebar(open) {
  if (!settingsSidebar || !settingsToggleBtn) return;

  if (open) {
    settingsSidebar.classList.remove('translate-x-full');
    settingsSidebar.classList.add('translate-x-0');
    settingsSidebar.setAttribute('aria-hidden', 'false');
    settingsToggleBtn.setAttribute('aria-expanded', 'true');
    settingsToggleBtn.style.right = '20rem';
  } else {
    settingsSidebar.classList.add('translate-x-full');
    settingsSidebar.classList.remove('translate-x-0');
    settingsSidebar.setAttribute('aria-hidden', 'true');
    settingsToggleBtn.setAttribute('aria-expanded', 'false');
    settingsToggleBtn.style.right = '0px';
  }
}

function applyFont(fontName) {
  bodyElement.classList.remove('font-alexandria', 'font-tajawal', 'font-cairo');
  bodyElement.classList.add('font-' + fontName);

  for (var i = 0; i < fontButtons.length; i++) {
    var btn = fontButtons[i];
    if (btn.getAttribute('data-font') === fontName) {
      btn.classList.add('active', 'border-primary');
      btn.setAttribute('aria-checked', 'true');
    } else {
      btn.classList.remove('active', 'border-primary');
      btn.setAttribute('aria-checked', 'false');
    }
  }
}

function createColorButtons() {
  if (!themeColorsGrid) return;
  themeColorsGrid.innerHTML = '';

  for (var i = 0; i < themeColors.length; i++) {
    var color = themeColors[i];
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('data-color', color.id);
    btn.setAttribute('aria-label', color.name);
    btn.title = color.name;
    btn.className =
      'w-10 h-10 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer border-2 border-white dark:border-slate-800 shadow-md mx-auto';
    btn.style.background = 'linear-gradient(135deg, ' + color.primary + ', ' + color.secondary + ')';

    btn.addEventListener('click', function () {
      var colorId = this.getAttribute('data-color');
      applyColor(colorId);
      localStorage.setItem('portfolio-color', colorId);
    });

    themeColorsGrid.appendChild(btn);
  }
}

function applyColor(colorId) {
  var selected = themeColors[0];
  for (var i = 0; i < themeColors.length; i++) {
    if (themeColors[i].id === colorId) {
      selected = themeColors[i];
      break;
    }
  }

  htmlElement.style.setProperty('--color-primary', selected.primary);
  htmlElement.style.setProperty('--color-secondary', selected.secondary);
  htmlElement.style.setProperty('--color-accent', selected.accent);

  if (themeColorsGrid) {
    var swatches = themeColorsGrid.querySelectorAll('button');
    for (var j = 0; j < swatches.length; j++) {
      var swatch = swatches[j];
      if (swatch.getAttribute('data-color') === selected.id) {
        swatch.classList.add('ring-2', 'ring-primary', 'ring-offset-2', 'scale-110');
      } else {
        swatch.classList.remove('ring-2', 'ring-primary', 'ring-offset-2', 'scale-110');
      }
    }
  }
}

function resetAllSettings() {
  localStorage.removeItem('portfolio-font');
  localStorage.removeItem('portfolio-color');
  applyFont('tajawal');
  applyColor('indigo');
}

// 6. Scroll to Top Button
function updateScrollToTopBtn() {
  if (!scrollToTopBtn) return;

  if (window.scrollY > 300) {
    scrollToTopBtn.classList.remove('opacity-0', 'invisible');
    scrollToTopBtn.classList.add('opacity-100', 'visible');
  } else {
    scrollToTopBtn.classList.add('opacity-0', 'invisible');
    scrollToTopBtn.classList.remove('opacity-100', 'visible');
  }
}
