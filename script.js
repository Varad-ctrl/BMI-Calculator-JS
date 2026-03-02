const form = document.querySelector('form');

form.addEventListener('submit', function (e) {
    e.preventDefault()

    const height = parseInt(document.querySelector("#height").value);
    const weight = parseInt(document.querySelector("#weight").value);
    const result = document.querySelector("#result");

    if (height <= 0 || isNaN(height)) {
        result.innerHTML = "Please enter a valid height";
        return;
    }

    if (weight <= 0 || isNaN(weight)) {
        result.innerHTML = "Please enter a valid weight";
        return;
    }
    const BMI = (weight / ((height * height) / 10000)).toFixed(2);

    //  result.innerHTML = `<span>${BMI}</span>`;

    let category = "";
    if (BMI < 18.6) {
        category = "Underweight";
    } else if (BMI >= 18.6 && BMI <= 24.9) {
        category = "Normal Weight";
    } else {
        category = "Overweight";
    }

    result.innerHTML = `Your BMI is ${BMI} and Category is ${category}`;
})
