/*
 * ============================================================
 *  EJERCICIO 15 · Leer un número válido
 *  Tema: Validación · Nivel: Ampliación
 * ============================================================
 *
 * ENUNCIADO
 *
 * Crea una función llamada readNumber que pida un número con prompt() hasta que
 * el visitante introduzca un valor numérico válido. El valor resultante debe
 * devolverse como number.
 *
 * El visitante también puede detener el proceso introduciendo una línea vacía o
 * pulsando "Cancelar". En ese caso la función debe devolver null.
 *
 * Al final de tu fichero, prueba la función mostrando con alert() lo que
 * devuelve.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====

function readNumber() {
  while (true) {
    const input = prompt("Introduce un número");

    if (input === null || input.trim() === "") {
      return null;
    }

    const number = Number(input);
    if (Number.isFinite(number)) {
      return number;
    }
  }
}

alert(readNumber());

