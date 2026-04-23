// Save student name
function saveName() {
    const name = document.getElementById("nameInput").value;

    if (!name) {
        alert("Please enter your name before starting.");
        return;
    }

    localStorage.setItem("studentName", name);
    localStorage.setItem("completedModules", 0);

    window.location.href = "modules/module1/index.html";
}

// Update progress bar
function updateProgress() {
    const completed = localStorage.getItem("completedModules") || 0;
    const percent = (completed / 10) * 100;
    const bar = document.getElementById("progressFill");

    if (bar) {
        bar.style.width = percent + "%";
    }
}

updateProgress();

