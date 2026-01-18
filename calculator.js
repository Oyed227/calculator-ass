function addInput(inputValue) {
  document.getElementById("display").value += inputValue;
}

function calculate() {
  display.value = eval(display.value);
}

function deleteLastElement() {
    display.value = "";
}
