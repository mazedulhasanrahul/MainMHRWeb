// mobile menu toggle (works across pages)
// Make sure elements with these IDs exist on each page
(function(){
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');

  if(menuToggle && nav){
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });

    // Close menu when clicking a nav link (good UX)
    nav.addEventListener('click', e => {
      if(e.target.tagName === 'A'){
        nav.classList.remove('open');
      }
    });
  }
})();
// Function to initialize the slider only on mobile
function initializeSlider() {
    // Check if the screen width is 900px or less (same as your CSS media query)
    const isMobile = window.matchMedia('(max-width: 900px)').matches;
    
    if (!isMobile) return; // Stop if it's a large screen (keep the grid)

    const slider = document.querySelector('.gallery-slider');
    const items = document.querySelectorAll('.gallery-item');
    const prevButton = document.querySelector('.slide-button.prev');
    const nextButton = document.querySelector('.slide-button.next');

    if (!slider || items.length === 0) return; // Safety check

    let currentIndex = 0;
    const totalItems = items.length;

    function updateSlider() {
        // Calculate the required horizontal shift (e.g., -100% for the second slide)
        const offset = -currentIndex * 100;
        slider.style.transform = `translateX(${offset}%)`;

        // Hide/Show buttons at the ends
        prevButton.style.display = currentIndex === 0 ? 'none' : 'block';
        nextButton.style.display = currentIndex === totalItems - 1 ? 'none' : 'block';
    }

    function goToNext() {
        if (currentIndex < totalItems - 1) {
            currentIndex++;
            updateSlider();
        }
    }

    function goToPrev() {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    }

    // Attach event listeners to the buttons
    nextButton.addEventListener('click', goToNext);
    prevButton.addEventListener('click', goToPrev);

    // Initial setup
    updateSlider(); 
}

// Run the function when the page loads
document.addEventListener('DOMContentLoaded', initializeSlider);
// Rerun the function if the window size changes (e.g., portrait to landscape)
window.addEventListener('resize', initializeSlider);