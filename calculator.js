function addInput(inputValue) {
  document.getElementById("display").value += inputValue;
}

function calculate() {
  display.value = eval(display.value);
}

function deleteLastElement() {
    display.value = "";
}

function cancel() {
  let  display = document.getElementById("display")
  display.value = display.value.slice(0, -1);
}