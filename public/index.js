

setTimeout(function() {
  if (!window.pJSDom || window.pJSDom.length === 0) {
    console.warn('particles.js appears not initialized. Check that particles.json exists and is accessible.');
  }
}, 2000);

window.addEventListener('DOMContentLoaded', () => {

  // Load saved theme preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.querySelector('i').className = 'fa-solid fa-sun';
    }
    // Update particles for dark mode
    setTimeout(() => {
      if (window.pJSDom && window.pJSDom[0] && window.pJSDom[0].pJS) {
        const pJS = window.pJSDom[0].pJS;
        pJS.particles.color.value = '#ffffff';
        if (pJS.particles.line_linked) {
          pJS.particles.line_linked.color = '#ffffff';
        }
        if (pJS.particles.array) {
          pJS.particles.array.forEach((particle) => {
            if (particle.color) particle.color.value = '#ffffff';
          });
        }
        if (pJS.fn && pJS.fn.particlesRefresh) {
          pJS.fn.particlesRefresh();
        }
      }
    }, 1000); // Wait for particles to initialize
  }

  const titleContainer = document.querySelector('.title-container');
  if (titleContainer) {
    titleContainer.classList.add('animate');
  }

  particlesJS('particles-js', {
    "particles": {
      "number": {
        "value": 500,
        "density": {
          "enable": true,
          "value_area": 300
        }
      },
      "color": {
        "value": "#000000"
      },
      "shape": {
        "type": "circle"
      },
      "opacity": {
        "value": 1,
        "random": false
      },
      "size": {
        "value": 2.5,
        "random": true
      },
      "line_linked": {
        "enable": false
      },
      "move": {
        "enable": true,
        "speed": 2,
        "direction": "top",
        "random": false,
        "straight": false,
        "out_mode": "out"
      }
    },
    "interactivity": {
      "detect_on": "canvas",
      "events": {
        "onclick": {
          "enable": true,
          "mode": "push"
        },
        "onhover": {
          "enable": true,
          "mode": "repulse"
        }
      },
      "modes": {
        "repulse": {
          "distance": 60,
          "duration": 3
        }
      }
    },
    "retina_detect": true
  });

  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark');
      themeToggle.querySelector('i').className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
      
      // Save theme preference
      localStorage.setItem('theme', isDark ? 'dark' : 'light');

      if (window.pJSDom && window.pJSDom[0] && window.pJSDom[0].pJS) {
        const pJS = window.pJSDom[0].pJS;
        pJS.particles.color.value = isDark ? '#ffffff' : '#000000';
        if (pJS.particles.line_linked) {
          pJS.particles.line_linked.color = isDark ? '#ffffff' : '#000000';
        }
        if (pJS.particles.array) {
          pJS.particles.array.forEach((particle) => {
            if (particle.color) particle.color.value = pJS.particles.color.value;
          });
        }
        if (pJS.fn && pJS.fn.particlesRefresh) {
          pJS.fn.particlesRefresh();
        }
      }
    });
  }

  const getStartedBtn = document.querySelector('.get-started-btn');
  if (getStartedBtn) {
    getStartedBtn.addEventListener('click', () => {
      document.getElementById('shop').scrollIntoView({behavior: 'smooth'});
    });
  }
});