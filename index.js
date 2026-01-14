// Obtiene el elemento HTML donde se mostrara el resultado
const displayInput = document.getElementById('inputValue');

// Variables globales
const operators = ['-', '+', '%', '*', '/', '(', ')']; // Lista de operadores matematicos permitidos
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
    return;
  }
  currentValue += value;
}

// Guarda el operador seleccionado si hay un numero previo
function handleOperatorInput(value) {
  if (value === '(') {
    operations.push(value);
    return;
  }

  const lastItem = operations[operations.length - 1];

  if (lastItem === ')' && !currentValue) {
    if (value !== ')') {
      operations.push(value);
    }
    return;
  }

  if (!currentValue && value !== ')') {
    return;
  }
  // No hace nada si no hay numero para operar
  if (!currentValue) {
    return;
  }
//   if (currentValue) {
//     operations.push(currentValue); // Guarda el número
//   }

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
  if (operations.length === 0 && !currentValue) {
    return;
  }

  if (currentValue) {
    operations.push(currentValue);
    currentValue = '';
  }

  
  const finalExpression = operations.join(' ');

  try {
    const result = eval(finalExpression);
    currentValue = Number(result).toFixed(2); // Convertimos y redondeamos
    operations = []; // Limpiamos el historial
    updateUI();
  } catch (error) {
    alert('Error en la operación (revisa los paréntesis)');
    handleReset(); // Reiniciamos si hubo error
  }

}
