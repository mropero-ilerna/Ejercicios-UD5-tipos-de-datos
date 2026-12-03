/*
 * ============================================================
 *  EJERCICIO 17 · Número aleatorio decimal
 *  Tema: Math.random · Nivel: Medio
 * ============================================================
 *
 * ENUNCIADO
 *
 * La función Math.random() crea un valor aleatorio entre 0 y 1 (sin incluir
 * el 1). Escribe una función random(min, max) que DEVUELVA un número de coma
 * flotante entre min y max (sin incluir max). Ejemplos de funcionamiento:
 *
 *     alert( random(1, 5) ); // 1.2345623452
 *     alert( random(1, 5) ); // 3.7894332423
 *     alert( random(1, 5) ); // 4.3435234525
 *
 * Prueba tu función con esos tres alert.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====

function random(min, max) {
  return min + Math.random() * (max - min);
}

alert(random(1, 5));
alert(random(1, 5));
alert(random(1, 5));

