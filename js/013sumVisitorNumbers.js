/*
 * ============================================================
 *  EJERCICIO 13 · Sumar los números del visitante
 *  Tema: Conversión de tipos · Nivel: Medio
 * ============================================================
 *
 * ENUNCIADO
 *
 * Crea una función llamada sumVisitorNumbers que pida al visitante dos números
 * con prompt() (uno en cada prompt) y muestre su suma con alert() (solo el
 * resultado). Después llama a la función una vez.
 *
 * P.D. Hay una trampa con los tipos de valores.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====

function sumVisitorNumbers() {
  const firstNumber = Number(prompt("Introduce el primer número"));
  const secondNumber = Number(prompt("Introduce el segundo número"));

  alert(firstNumber + secondNumber);
}

sumVisitorNumbers();

