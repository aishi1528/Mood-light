const moodLight = document.querySelector('.mood-light');
const colorPicker = document.getElementById('colorPicker');
const brightnessSlider = document.getElementById('brightness');
const saturationSlider = document.getElementById('saturation');
const pulsateToggle = document.getElementById('pulsateToggle');

let pulsateInterval;
let pulsateValue = 1;
let pulsateDirection = 1;

//To update the mood light color, brightness, and saturation
function updateLight() {
  const color = colorPicker.value;
  const brightness = brightnessSlider.value / 100;
  const saturation = saturationSlider.value / 100;

  moodLight.style.backgroundColor = color;
  moodLight.style.filter = `brightness(${brightness}) saturate(${saturation})`;
  moodLight.style.boxShadow = `0 0 60px 20px ${color}`;
}

// To Start the pulsating animation effect
function startPulsate() {
  if (pulsateInterval) clearInterval(pulsateInterval);

  pulsateInterval = setInterval(() => {
    if (pulsateValue >= 1.3) pulsateDirection = -1;
    else if (pulsateValue <= 0.7) pulsateDirection = 1;

    pulsateValue += pulsateDirection * 0.01;

    moodLight.style.transform = `scale(${pulsateValue.toFixed(2)})`;

    // Applying brightness and saturation with pulsate effect
    moodLight.style.filter = `brightness(${brightnessSlider.value / 100 * pulsateValue}) saturate(${saturationSlider.value / 100})`;
    moodLight.style.boxShadow = `0 0 ${60 * pulsateValue}px ${20 * pulsateValue}px ${colorPicker.value}`;
  }, 30);
}

// Stop the pulsating animation effect
function stopPulsate() {
  clearInterval(pulsateInterval);
  moodLight.style.transform = 'scale(1)';
  updateLight();
}

// Event listeners for the controls to update the mood light
colorPicker.addEventListener('input', () => {
  updateLight();
  if (pulsateToggle.checked) startPulsate();
});

brightnessSlider.addEventListener('input', () => {
  if (pulsateToggle.checked) startPulsate();
  else updateLight();
});

saturationSlider.addEventListener('input', () => {
  if (pulsateToggle.checked) startPulsate();
  else updateLight();
});

pulsateToggle.addEventListener('change', () => {
  if (pulsateToggle.checked) {
    startPulsate();
  } else {
    stopPulsate();
  }
});

// Selecting all mood preset buttons
const moodButtons = document.querySelectorAll('.mood-btn');

moodButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Get preset mood values from button's data attributes
    const color = btn.getAttribute('data-color');
    const brightness = btn.getAttribute('data-brightness');
    const saturation = btn.getAttribute('data-saturation');

    // Setting the controls to these values
    colorPicker.value = color;
    brightnessSlider.value = brightness;
    saturationSlider.value = saturation;

    // Updating the mood light with these values
    updateLight();

    // Turning off pulsate animation for stable mood color
    pulsateToggle.checked = false;
    stopPulsate();
  });
});

// Initial call to setup the light on page load
updateLight();
