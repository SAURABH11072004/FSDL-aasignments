function processString() {

    let text = document.getElementById("textInput").value;

    if (text.trim() === "") {
        alert("Please enter a string");
        return;
    }

    let reversed = text.split("").reverse().join("");
    let upper = text.toUpperCase();
    let lower = text.toLowerCase();
    let length = text.length;

    document.getElementById("reverseResult").innerHTML = "Reversed String: " + reversed;
    document.getElementById("upperResult").innerHTML = "Uppercase: " + upper;
    document.getElementById("lowerResult").innerHTML = "Lowercase: " + lower;
    document.getElementById("lengthResult").innerHTML = "Length: " + length;
}