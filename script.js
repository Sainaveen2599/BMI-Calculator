const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');
const calculateBtn = document.getElementById('calculateBtn');
const resultEl = document.getElementById('result');

calculateBtn.addEventListener('click', () => {
    const weight = parseFloat(weightInput.value);
    const height = parseFloat(heightInput.value) / 100;
    if (!weight || !height) {
        resultEl.textContent = "Please enter valid weight and height!";
    return;
    }

    
    const bmi = (weight / (height * height)).toFixed(2);
    let category = '';

    if (bmi < 18.5) category = 'Underweight';
    else if (bmi < 24.9) category = 'Normal weight';
    else if (bmi < 29.9) category = 'Overweight';
    else category = 'Obese';
    resultEl.textContent = `Your BMI is ${bmi} (${category})`;

});
