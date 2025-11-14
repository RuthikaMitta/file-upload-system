let uploadBox = document.getElementById("uploadBox");
let fileInput = document.getElementById("fileInput");
let preview = document.getElementById("preview");

// Drag events
uploadBox.addEventListener("dragover", e => {
    e.preventDefault();
    uploadBox.style.borderColor = "#2ecc71";
});

uploadBox.addEventListener("dragleave", () => {
    uploadBox.style.borderColor = "#7f8c8d";
});

uploadBox.addEventListener("drop", e => {
    e.preventDefault();
    handleFile(e.dataTransfer.files[0]);
});

// Input select
fileInput.addEventListener("change", () => {
    handleFile(fileInput.files[0]);
});

function handleFile(file) {
    preview.innerHTML = `<p>File: ${file.name}</p>`;

    if (file.type.startsWith("image/")) {
        let reader = new FileReader();
        reader.onload = () => {
            preview.innerHTML += `<img src="${reader.result}">`;
        }
        reader.readAsDataURL(file);
    }
}
