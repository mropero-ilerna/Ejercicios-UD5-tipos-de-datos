/*
 * ============================================================
 *  EJERCICIO 18 · Número aleatorio entero
 *  Tema: Math.random · Nivel: Ampliación
 * ============================================================
 *
 * ENUNCIADO
 *
 * Crea una función randomInteger(min, max) que DEVUELVA un número entero
 * aleatorio entre min y max, incluyendo ambos como valores posibles. Todos los
 * números del intervalo deben aparecer con la misma probabilidad. Ejemplos:
 *
 *     alert( randomInteger(1, 5) ); // 1
 *     alert( randomInteger(1, 5) ); // 3
 *     alert( randomInteger(1, 5) ); // 5
 *
 * Prueba tu función con esos tres alert.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====

function randomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

alert(randomInteger(1, 5));
alert(randomInteger(1, 5));
alert(randomInteger(1, 5));

