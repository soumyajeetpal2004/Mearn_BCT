function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    let button = document.querySelector("button");

    if (document.body.classList.contains("dark-mode")) {
        button.innerText = "Light Mode";
    } else {
        button.innerText = "Dark Mode";
    }
}
