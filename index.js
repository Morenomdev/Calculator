// Obtiene el elemento HTML donde se mostrara el resultado
const displayInput = document.getElementById('inputValue');

// Variables globales
const operators = ['-', '+', '%', '*', '/']; // Lista de operadores matematicos permitidos
let operations = []; // Guarda numeros y operadores ingresados
let currentValue = ''; // Almacena el numero que se esta escribiendo actualmente

// Funciones y Operaciones

// Decide si el valor ingresado es numero u operador y llama la funcion correspondiente
function handleInteraction(value) {
  if (operators.includes(value)) {
    handleOperatorInput(value);
  } else {
    handleNumericInput(value);
  }
  updateUI();
}

// Agrega digitos al numero actual
function handleNumericInput(value) {
    // Evita agregar mas de un punto decimal
    if (value === '.' && currentValue.includes('.')) {
        return
    }
  currentValue += value;
}

// Guarda el operador seleccionado si hay un numero previo
function handleOperatorInput(value) {
  // No hace nada si no hay numero para operar
  if (!currentValue) {
    return;
  }
  operations.push(currentValue); // Guarda el numero
  operations.push(value); // Guarda el operador
  currentValue = ''; // Limpia para el siguiente numero
}

// Borra toda la operacion y reinicia la calculadora
function handleReset() {
  currentValue = '';
  operations = [];
  updateUI();
}

// Actualiza lo que se muestra en pantalla
function updateUI() {
  // Combina operaciones guardadas con el numero actual
  const displayString = operations.join(' ') + ' ' + currentValue;
  // Muestra el resultado o '0' si esta vacio
  displayInput.innerHTML = displayString.trim() ? displayString : '0';
}

// Calcula el resultado final de la operacion
function handleEvaluate() {
  // Sale si no hay nada que calcular
  if (operations.length === 0) {
    return;
  }
  
  let finalAmount = operations[0]; // Primer numero de la operacion
  let prevOperator = null; // Guarda el operador anterior
  
  // Si no hay numero actual, elimina el ultimo operador
  if (!currentValue) {
    operations.pop();
  } else {
    // Agrega el ultimo numero a la lista
    operations.push(currentValue);
    currentValue = '';
  }
  
  // Recorre la lista calculando paso a paso
  for (let i = 1; i < operations.length; i++) {
    if (i % 2 === 0) {
      // Posiciones pares son numeros: ejecuta la operacion
      finalAmount = eval(`${finalAmount} ${prevOperator} ${operations[i]}`);
    } else {
      // Posiciones impares son operadores: los guarda
      prevOperator = operations[i];
    }
  }
  
  // Limpia todo y muestra el resultado con 2 decimales
  operations = [];
  currentValue = Number(finalAmount).toFixed(2);
  updateUI();
}