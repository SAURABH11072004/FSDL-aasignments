function addSkillBar() {
    let skill = document.getElementById("skillName").value;
    let percent = document.getElementById("skillPercent").value;

    if (skill === "" || percent === "") {
        alert("Please enter both Skill Name and Percentage");
        return;
    }

    if (percent < 1 || percent > 100) {
        alert("Percentage must be between 1 to 100");
        return;
    }

    let colorClass = "bg-primary";

    if (percent >= 80) {
        colorClass = "bg-success";
    } else if (percent >= 50) {
        colorClass = "bg-warning";
    } else {
        colorClass = "bg-danger";
    }

    let skillComponent = `
        <div class="skill-box">
            <div class="d-flex justify-content-between">
                <span>${skill}</span>
                <span>${percent}%</span>
            </div>
            <div class="progress">
                <div class="progress-bar ${colorClass}" style="width:${percent}%">${percent}%</div>
            </div>
        </div>
    `;

    document.getElementById("skillContainer").innerHTML += skillComponent;

    document.getElementById("skillName").value = "";
    document.getElementById("skillPercent").value = "";
}