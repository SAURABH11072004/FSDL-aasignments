function toggleAnswer(index) {
    let answers = document.getElementsByClassName("answer");

    if (answers[index].style.display === "block") {
        answers[index].style.display = "none";
    } else {
        answers[index].style.display = "block";
    }
}