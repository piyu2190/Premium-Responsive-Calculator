// Create luxury particles
const background = document.querySelector('.luxury-background');
const particleCount = 30;

for (let i = 0; i < particleCount; i++) {
  const particle = document.createElement('div');
  particle.classList.add('luxury-particle');
  
  // Random properties
  const size = Math.random() * 10 + 5;
  const posX = Math.random() * 100;
  const duration = Math.random() * 20 + 10;
  const delay = Math.random() * 15;
  
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.left = `${posX}%`;
  particle.style.animationDuration = `${duration}s`;
  particle.style.animationDelay = `${delay}s`;
  
  background.appendChild(particle);
}

// Calculator functionality
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.classList.contains("clear")) {
      display.value = "";
    } else if (button.classList.contains("delete")) {
      display.value = display.value.slice(0, -1);
    } else if (button.classList.contains("equal")) {
      try {
        const sanitized = display.value
          .replace(/×/g, "*")
          .replace(/÷/g, "/");
        display.value = eval(sanitized);
      } catch (e) {
        display.value = "Error";
        setTimeout(() => {
          if (display.value === "Error") display.value = "";
        }, 1500);
      }
    } else {
      if (display.value === "Error") display.value = "";
      display.value += value;
    }
  });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
  const key = e.key;
  
  if (/[0-9.]/.test(key)) {
    if (display.value === "Error") display.value = "";
    display.value += key;
  } else if (key === '+' || key === '-' || key === '*') {
    display.value += key;
  } else if (key === '/') {
    display.value += '÷';
  } else if (key === 'Enter' || key === '=') {
    try {
      const sanitized = display.value
        .replace(/×/g, "*")
        .replace(/÷/g, "/");
      display.value = eval(sanitized);
    } catch (e) {
      display.value = "Error";
    }
  } else if (key === 'Backspace') {
    display.value = display.value.slice(0, -1);
  } else if (key === 'Escape') {
    display.value = "";
  }
});