let notes = JSON.parse(localStorage.getItem("allNotes")) || [];

function displayNotes() {
    let output = "";

    notes.forEach(function(note, index){
        output += `
            <div class="note-item">
                <span>${note}</span>
                <button class="delete-btn" onclick="deleteNote(${index})">Delete</button>
            </div>
        `;
    });

    document.getElementById("notesContainer").innerHTML = output;
}

function addNote() {
    let noteText = document.getElementById("noteInput").value;

    if (noteText.trim() === "") {
        alert("Please write a note");
        return;
    }

    notes.push(noteText);

    localStorage.setItem("allNotes", JSON.stringify(notes));

    document.getElementById("noteInput").value = "";

    displayNotes();
}

function deleteNote(index) {
    notes.splice(index,1);

    localStorage.setItem("allNotes", JSON.stringify(notes));

    displayNotes();
}

displayNotes();