let isOpen = false;
let selectedIndex = 0;


const commands = [
    { name: "Switch to dark mode", shortcut: "D", run: function() {
        document.body.classList.remove("light"); }},

    { name: "Switch to light mode", shortcut: "L", run: function() {
        document.body.classList.add("light"); }},
    
    { name: "Go to About section", shortcut: "A", run: function() {
        document.querySelector("#about").scrollIntoView({ behavior: "smooth"}); }},
    
    { name: "Go to Contact section", shortcut: "C", run: function() {
        document.querySelector("#contact").scrollIntoView({ behavior: "smooth" }); }},
    
    { name: "Go to top", shortcut: "T", run: function() {
        window.scrollTo(0, 0); }},
    
    { name: "Print page", shortcut: "P", run: function() {
        window.print(); }},
];

let visibleCommands = commands;


function matches(commandName, typed) {
    return commandName.toLowerCase().includes(typed.trim().toLowerCase());
}
const overlay = document.querySelector("#overlay");

const list = document.querySelector("#list");
const search = document.querySelector("#search");



function renderList(items) {
    
    list.textContent = "";

    if (items.length === 0) {
        const empty = document.createElement("li");
        empty.textContent = "No results";
        empty.classList.add("empty");
        list.appendChild(empty);
        return;
    }
    for (const command of items) {
        const li = document.createElement("li");
        const index = items.indexOf(command);

        if (index === selectedIndex) {
            li.classList.add("selected");
        }
        li.textContent = command.name;
        const kbd = document.createElement("kbd");
        kbd.textContent = command.shortcut;
        li.appendChild(kbd);
        li.addEventListener("mousemove", function() {
            if (selectedIndex !== index) {
                selectedIndex = index;
                renderList(items);
            }
        });
        li.addEventListener("click", function (){
            runCommand(command);
        });
        
        
        list.appendChild(li);
    }
}

function runCommand(command) {
    command.run();
    closeMenu();
}

function openMenu() {
    overlay.classList.remove("hidden"); 
    isOpen = true;
    search.focus();
}

function closeMenu() {
    overlay.classList.add("hidden");
    isOpen = false;
    search.value = "";
    visibleCommands = commands;
    selectedIndex = 0;
    renderList(visibleCommands);
}

document.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key === "k") {
        event.preventDefault();
        openMenu();
    }
    if (event.key === "Escape") {
        closeMenu();
    }
    if (isOpen && event.key === "ArrowDown")
    {
        event.preventDefault();
        selectedIndex = selectedIndex + 1;
        if (selectedIndex > visibleCommands.length - 1) {
            selectedIndex = visibleCommands.length - 1;
        }
        renderList(visibleCommands);
    }
    if (isOpen && event.key === "ArrowUp") {
        event.preventDefault();
        selectedIndex = selectedIndex - 1;
        if (selectedIndex < 0) {
            selectedIndex = 0;
        }
        renderList(visibleCommands);
    }

    if (isOpen && event.key === "Enter") {
        event.preventDefault();
        const command = visibleCommands[selectedIndex];
        if (command) {
            runCommand(command);
        }
    }

});

search.addEventListener("input", function () {
    visibleCommands = commands.filter(function (command) {
        return matches(command.name, search.value);
    });
    selectedIndex = 0;
    renderList(visibleCommands);
});


renderList(commands);