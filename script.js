const appName ="Command Menu";
let isOpen = false;
console.log(appName, isOpen);
isOpen = true;
console.log(isOpen);

const command = "Switch to Dark Mode";
const query = "dark";
console.log(command.includes(query));
console.log(command.toLowerCase().includes(query));
console.log(`Running: ${command}`);

const typed = "LiGHt";
const commandName = "Switch to Light Mode";
console.log(commandName.toLowerCase().includes(typed.toLowerCase()));

let selectedIndex = 0;
selectedIndex = 1;
console.log(selectedIndex);

