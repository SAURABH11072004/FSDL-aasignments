function filterTags() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let table = document.getElementById("glossaryTable");
    let tr = table.getElementsByTagName("tr");

    for (let i = 1; i < tr.length; i++) {
        let tdTag = tr[i].getElementsByTagName("td")[1];
        let tdDesc = tr[i].getElementsByTagName("td")[2];

        if (tdTag || tdDesc) {
            let tagValue = tdTag.textContent.toLowerCase();
            let descValue = tdDesc.textContent.toLowerCase();

            if (tagValue.indexOf(input) > -1 || descValue.indexOf(input) > -1) {
                tr[i].style.display = "";
            } else {
                tr[i].style.display = "none";
            }
        }
    }
}