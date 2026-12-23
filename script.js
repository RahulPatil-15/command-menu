let isOpen = false;

function matches(commandName, typed) {
    return commandName.toLowerCase().includes(typed.toLowerCase());
}
const overlay = document.querySelector("#overlay");

function openMenu() {
    overlay.classList.remove("hidden"); 
    isOpen = true;
}

function closeMenu() {
    overlay.classList.add("hidden");
    isOpen = false;
}

document.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key === "k") {
        event.preventDefault();
        openMenu();
    }
    if (event.key === "Escape") {
        closeMenu();
    }
});