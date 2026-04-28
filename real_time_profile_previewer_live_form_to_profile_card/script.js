function updateProfile() {
    let name = document.getElementById("nameInput").value;
    let email = document.getElementById("emailInput").value;
    let bio = document.getElementById("bioInput").value;
    let image = document.getElementById("imageInput").value;

    document.getElementById("previewName").innerHTML = name || "Your Name";
    document.getElementById("previewEmail").innerHTML = email || "yourmail@example.com";
    document.getElementById("previewBio").innerHTML = bio || "Your short bio will appear here...";

    if(image !== ""){
        document.getElementById("previewImage").src = image;
    } else {
        document.getElementById("previewImage").src = "https://via.placeholder.com/150";
    }
}