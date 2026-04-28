function calculate(operator) {

    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    let answer = 0;

    if (isNaN(a) || isNaN(b)) {
        document.getElementById("result").innerHTML = "Result: Please enter valid numbers";
        return;
    }

    if (operator == "+") {
        answer = a + b;
    }
    else if (operator == "-") {
        answer = a - b;
    }
    else if (operator == "*") {
        answer = a * b;
    }
    else if (operator == "/") {
        if (b == 0) {
            document.getElementById("result").innerHTML = "Result: Cannot divide by zero";
            return;
        }
        answer = a / b;
    }

    document.getElementById("result").innerHTML = "Result: " + answer;
}