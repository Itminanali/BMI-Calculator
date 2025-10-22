const form = document.querySelector('form')


form.addEventListener('submit', function(e){
    e.preventDefault()
const height = parseInt(document.querySelector('#height').value)
const weight= parseInt(document.querySelector('#weight').value)
const result = document.querySelector('#results')

if(height===''|| height < 0 || isNaN(height)){
    result.innerHTML= `Please give a valid height ${height}`
}else if(weight===''|| weight < 0 || isNaN(weight)){
    result.innerHTML = `Please give a valid weight ${weight}`
}else{
    const bmi = (weight/((height*height)/10000)).toFixed(2)
    // show result
    result.innerHTML = `<span>${bmi}</span>`
}

// First, hide all messages
document.querySelector('#UndrWeight').style.display = 'none';
document.querySelector('#NormalRange').style.display = 'none';
document.querySelector('#Overweight').style.display = 'none';

if (result < 18.6) {
    const underweight = document.querySelector('#UndrWeight');
    underweight.innerHTML = `Under Weight = Less than 18.6 (Your result: ${result})`;
    underweight.style.display = 'block';
} else if (result >= 18.6 && result <= 24.9) {
    const normalRange = document.querySelector('#NormalRange');
    normalRange.innerHTML = `Normal Range = 18.6 to 24.9 (Your result: ${result})`;
    normalRange.style.display = 'block';
} else {
    const overWeight = document.querySelector('#Overweight');
    overWeight.innerHTML = `Over Weight = Greater than 24.9 (Your result: ${result})`;
    overWeight.style.display = 'block';
}

})