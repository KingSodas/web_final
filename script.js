
document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const checkbox = document.getElementById("checkbox");

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        body.classList.add("dark");
        if (checkbox) checkbox.checked = true;
    }

    if (checkbox) {
        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                body.classList.add("dark");
                localStorage.setItem("theme", "dark");
            } else {
                body.classList.remove("dark");
                localStorage.setItem("theme", "light");
            }
        });
    }
});
