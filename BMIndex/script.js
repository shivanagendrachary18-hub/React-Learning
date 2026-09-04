const heightInput = document.getElementById('height');
const weightInput = document.getElementById('weight');
const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');
const bmiValue = document.getElementById('bmiValue');
const bmiCategory = document.getElementById('bmiCategory');
const resultBox = document.getElementById('resultBox');
const marker = document.getElementById('marker');

function getBMIStatus(bmi) {
  if (bmi < 18.5) {
    return { label: 'Underweight', tone: 'warning' };
  }

  if (bmi < 25) {
    return { label: 'Normal weight', tone: 'success' };
  }

  if (bmi < 30) {
    return { label: 'Overweight', tone: 'warning' };
  }

  return { label: 'Obesity', tone: 'danger' };
}

function updateMarker(bmi) {
  const min = 10;
  const max = 40;
  const safeBmi = Math.min(Math.max(bmi, min), max);
  const percentage = ((safeBmi - min) / (max - min)) * 100;
  marker.style.left = `${percentage}%`;
}

function calculateBMI() {
  const height = parseFloat(heightInput.value);
  const weight = parseFloat(weightInput.value);

  if (!height || !weight || height <= 0 || weight <= 0) {
    bmiValue.textContent = '--';
    bmiCategory.textContent = 'Please enter valid height and weight';
    resultBox.className = 'result info';
    marker.style.left = '0%';
    return;
  }

  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  const status = getBMIStatus(bmi);

  bmiValue.textContent = bmi.toFixed(1);
  bmiCategory.textContent = `Category: ${status.label}`;
  resultBox.className = `result ${status.tone}`;
  updateMarker(bmi);
}

function resetCalculator() {
  heightInput.value = '';
  weightInput.value = '';
  bmiValue.textContent = '--';
  bmiCategory.textContent = 'Enter your height and weight';
  resultBox.className = 'result';
  marker.style.left = '0%';
  heightInput.focus();
}

calculateBtn.addEventListener('click', calculateBMI);
resetBtn.addEventListener('click', resetCalculator);

[heightInput, weightInput].forEach((field) => {
  field.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      calculateBMI();
    }
  });
});
