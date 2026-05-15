let display = document.getElementById("display");

function addToDisplay(button) {
    display.value = display.value + button.innerText;
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function clearAll() {
    display.value = "";
}
