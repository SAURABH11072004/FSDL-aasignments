const list = document.getElementById("dragList");
let draggedItem = null;

const items = document.querySelectorAll(".list-item");

items.forEach(item => {

    item.addEventListener("dragstart", function() {
        draggedItem = item;
        item.classList.add("dragging");
    });

    item.addEventListener("dragend", function() {
        item.classList.remove("dragging");
    });

    item.addEventListener("dragover", function(e) {
        e.preventDefault();
    });

    item.addEventListener("drop", function() {
        if (draggedItem !== item) {
            let temp = item.innerHTML;
            item.innerHTML = draggedItem.innerHTML;
            draggedItem.innerHTML = temp;
        }
    });

});