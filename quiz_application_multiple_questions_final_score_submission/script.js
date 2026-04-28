function submitQuiz() {

    let score = 0;

    let q1 = document.querySelector('input[name="q1"]:checked');
    let q2 = document.querySelector('input[name="q2"]:checked');
    let q3 = document.querySelector('input[name="q3"]:checked');

    if (!q1 || !q2 || !q3) {
        alert("Please answer all questions");
        return;
    }

    if (q1.value == "c") {
        score++;
    }

    if (q2.value == "b") {
        score++;
    }

    if (q3.value == "b") {
        score++;
    }

    document.getElementById("scoreDisplay").innerHTML = "Final Score: " + score + " / 3";
}