const returnLowerCase = () => {
    let convertedText = (uppercaseReturn.value).toLowerCase();
    // console.log(convertedText);
    lowerReturn.innerHTML = convertedText
}

const discounted = () => {
    const quantityCalc = Number(discount.value);
    // console.log(quantityCalc);

    if (quantityCalc % 2 === 0) {
        console.log('You are eligible for discount of 20%');
        showDiscount.innerHTML = 'You are eligible for discount of 20%';
    }
    else {
        showDiscount.innerHTML = 'You are not eligible for a discount';
    }
}

// temperature check
const tempCheck = () => {
    if (degree.value === '') {
        alert('Fill in the gap');
    } else {
        // console.log(degree.value);
        if (degree.value <= 18) {
            weather.innerHTML = 'it is cold'
        }
        else if (degree.value >= 19 && degree.value <= 28) {
            weather.innerHTML = 'it is normal'
        }
        else if (degree.value >= 29) {
            weather.innerHTML = 'it is hot'
        }

    }
}
// luggage

const luggageCheck = () => {
    if (luggage.value === '') {
        alert('Fill in the gap');
    } else {
        // console.log(luggage.value);
        if (luggage.value <= 20) {
            lugSize.innerHTML = 'Underweight'
        }
        else if (luggage.value >= 20 && luggage.value <= 29) {
            lugSize.innerHTML = 'Allowed'
        }
        else if (luggage.value >= 30) {
            lugSize.innerHTML = 'overweight'
        }

    }
}

// supermarket discount
const priceCheck = () => {
    if (price.value === '') {
        alert('Fill in the gap');
    } else {
        // console.log(price.value);
        if (price.value < 5000) {
            discountedPrice.innerHTML = 'No discount'
        }
        else if (price.value >= 5000 && price.value <= 10000) {
            discountedPrice.innerHTML = '5% discount'
        }
        else if (price.value >= 10000 && price.value <= 20000) {
            discountedPrice.innerHTML = '10% discount'
        }
        else if (price.value >= 20000) {
            discountedPrice.innerHTML = '15% discount'
        }

    }
}
// bmi checker
const BMICheck = () => {
    if (height.value === '' && weight.value === '') {
        alert('fill the spaces')
    } else {
        // console.log(height.value ,weight.value);
        const bmiFormula = (Number(weight.value) / (Number(height.value) ** 2)).toFixed(2)
        console.log(bmiFormula);
        if (bmiFormula <= 18.5) {
            bmiResult.innerHTML = "Your BMI is " + bmiFormula + " And you are underweight"
        }
        else if (bmiFormula >= 18.5 && bmiFormula <= 24.9) {
            bmiResult.innerHTML = "Your BMI is " + bmiFormula + " And you are healthy"
        }
        else if (bmiFormula >= 25.0 && bmiFormula <= 29.9) {
            bmiResult.innerHTML = "Your BMI is " + bmiFormula + " And you are Overweight"
        }
        else if (bmiFormula <= 30.0) {
            bmiResult.innerHTML = "Your BMI is " + bmiFormula + " And you are healthy"
        }


    }
}
const gradeCheck = () => {
    if (score.value === '') {
        alert('Enter Your Score jhor')
    } else {
        // console.log(height.value ,weight.value);
        // const bmiFormula = Number(weight.value)
        // console.log(score.value);
        if (score.value <= 39) {
            marKResult.innerHTML = "Your Grade is " + score.value + "%" + " And this is a fail result ,buckle up please"
        }
        else if (score.value >= 40 && score.value <= 49) {
            marKResult.innerHTML = "Your Grade is " + score.value + "%" + " And this is a pass result ,you can do better"
        }
        else if (score.value >= 50 && score.value <= 59) {
            marKResult.innerHTML = "Your Grade is " + score.value + "%" + " And this is a good result , keep it up"
        }
        else if (score.value >= 60 && score.value <= 69) {
            marKResult.innerHTML = "Your Grade is " + score.value + "%" + " And this is a very good result ,don't relent"
        }
        else if (score.value >= 70 && score.value <= 100) {
            marKResult.innerHTML = "Your Grade is " + score.value + "%" + " And this is an Excellent result ,weldone"
        }
    }
}
// email verification
const verifyEmail = () => {
    let oauEmail = '@oauife.edu.ng'
    if (oauEmail.value === "") {
        alert('Enter your School Email')
    } else if (oauEmail.endsWith('@oauife.edu.ng')) {
        return true;
    }
}
// voter check
const checkVoter = () => {
    if (birthYear.value === '') {
        alert('Enter Your Year Of Brith')
    } else {
        let yearNumber = Number(birthYear.value)
        // console.log(yearNumber);
        if (yearNumber >= 1960 && yearNumber <= 2007) {
            voterResult.innerHTML = 'Your are Eligible To Vote '
        }
        else if (yearNumber >= 2008 && yearNumber <= 20255) {
            voterResult.innerHTML = 'Your are Not Eligible To Vote '
        }
    }
}
// university cheeck
// const checkEligibility =() =>{
// if (course.value ==='' && jambScore.value ==='') {
// alert ('Enter your Score and course')

// } else  {
// let course= course.value
// let jambScore= jambScore.value
// if (course==='medicine' && jambScore>= 280) {
// eligibilityResult.innerHTML='Your are Eligible To Vote'
// }
// }
// }

// testrun
const checkEligibility = () => {
    const marks = jambScore.value;
    const course = courseSelect.value;
    console.log(course);

    if (course == '' && jambScore.value == '')
        alert('Enter your Score and course')
    else if (courseSelect.value = "Medicine") cutoff = 280;
    else if (courseSelect.value = "Engineering") cutoff = 250;
    else if (courseSelect.value = "Sciences") cutoff = 220;
    else if (courseSelect.value = "Arts") cutoff = 280;


    if (marks >= cutoff) {
        eligibilityResult.textContent = `Your score is ${marks}.You are eligible for ${course}`;
    }
    else {
        eligibilityResult.textContent = `Your score is ${marks}.You are not eligible for ${course}`;
    }
}

