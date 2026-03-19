let input = document.getElementById("input");
let btnDivide = document.querySelector(".btnDivide");
let btnMultiply = document.querySelector(".btnMultiply");
let btnSubtract = document.querySelector(".btnSubtract");
let btnAdd = document.querySelector(".btnAdd");
let btnEnter = document.querySelector(".btnEnter");
let btnClear = document.querySelector(".btnClear");
let btnPoint = document.querySelector(".btnPoint");
let btn0 = document.querySelector(".btn0");
let btn1 = document.querySelector(".btn1");
let btn2 = document.querySelector(".btn2");
let btn3 = document.querySelector(".btn3");
let btn4 = document.querySelector(".btn4");
let btn5 = document.querySelector(".btn5");
let btn6 = document.querySelector(".btn6");
let btn7 = document.querySelector(".btn7");
let btn8 = document.querySelector(".btn8");
let btn9 = document.querySelector(".btn9");

let firstTerm = "";
let secondTerm = "";
let activeOperator = null;

const operators = [btnDivide, btnMultiply, btnSubtract, btnAdd];
const numbers = [
  btn0,
  btn1,
  btn2,
  btn3,
  btn4,
  btn5,
  btn6,
  btn7,
  btn8,
  btn9,
  btnPoint,
];


const ejecutarOperacion = () => {
    const expresion = `${firstTerm}${activeOperator}${secondTerm}`;
    const result = new Function(`return ${expresion}`)();
    return parseFloat(result.toFixed(8)).toString();
};

//------------ Handle Numbers ------------------------------

const addNumber = (evento) => {
  const newNumber = evento.target.innerText;

  if (newNumber === "." && (activeOperator === null ? firstTerm : secondTerm).includes(".")) {
    return;
  }

  if (activeOperator === null) {
    if (firstTerm.length < 8) {
      firstTerm += newNumber;
    } else {
      firstTerm = firstTerm.slice(0, -1) + newNumber;
    }
    input.value = firstTerm;
  } else {
    if (secondTerm.length < 8) {
      secondTerm += newNumber;
    } else {
      secondTerm = secondTerm.slice(0, -1) + newNumber;
    }

    input.value = firstTerm + activeOperator + secondTerm;
  }
};

numbers.forEach((boton) => {
  boton.addEventListener("click", addNumber);
});
//------------ Clear ------------------------------

btnClear.addEventListener("click", () => {
  input.value = "";
  firstTerm = "";
  secondTerm = "";
  activeOperator = null;
});

//------------ Enter ------------------------------

const handleResult = () => {
  if (firstTerm === "" || activeOperator === null || secondTerm === "") return;

  firstTerm = ejecutarOperacion();
  activeOperator = null;
  secondTerm = "";
  input.value = firstTerm;
};

btnEnter.addEventListener("click", handleResult);

//--------------------- Operations ---------------------

const handleOperators = (evento) => {
  const newOperator = evento.target.innerText;

  if (firstTerm === "") {
    firstTerm = "0";
  }

  if (firstTerm !== "" && activeOperator !== null && secondTerm !== "") {
    firstTerm = ejecutarOperacion();
    secondTerm = "";
  }
  
  activeOperator = newOperator;
  input.value = firstTerm + activeOperator;
};


operators.forEach((btn) => {
  btn.addEventListener("click", handleOperators);
});

//--------------------- Delete ---------------------

const btnDelete = document.querySelector(".btnDeleteSimbol");

const deleteLast = () => {
  if (secondTerm !== "") {
    secondTerm = secondTerm.slice(0, -1);
  }
  else if (activeOperator !== null) {
    activeOperator = null;
  }
  else if (firstTerm !== "") {
    firstTerm = firstTerm.slice(0, -1);
  }
  
  input.value = firstTerm + (activeOperator || "") + secondTerm;
};

btnDelete.addEventListener("click", deleteLast);

//--------------------- HAndle Keyboard ---------------------

window.addEventListener("keydown", (evento) => {
  
  if ((key >= "0" && key <= "9") || key === ".") {
    const boton = numbers.find(b => b.innerText === key);
    if (boton) boton.click();
  }
  if (["+", "-", "*", "/"].includes(key)) {
    const boton = operators.find(b => b.innerText === key);
    if (boton) boton.click();
  }
  if (key === "Enter" || key === "=") {
    evento.preventDefault();
    btnEnter.click();
  }

  if (key === "Backspace") {
    btnDelete.click();
  }

  if (key === "Escape") {
    btnClear.click();
  }
});