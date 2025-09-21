const display = document.getElementById("js-display");
let render = document.getElementById("js-render");

function appendToDisplay(input){
  display.innerHTML += input;
  render.innerHTML = "";
}

function clearDisplay(){
  display.innerHTML = "";
  render.innerHTML = "";
}

function renderDisplay(){
  if(!render.innerHTML){
    render.innerHTML = eval(display.innerHTML);
    display.innerHTML = "";
  }
  else{
    render.innerHTML = "";
  }
}