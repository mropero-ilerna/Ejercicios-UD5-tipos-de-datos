/*
 * ============================================================
 *  EJERCICIO 14 · Redondear correctamente
 *  Tema: Decimales · Nivel: Ampliación
 * ============================================================
 *
 * ENUNCIADO
 *
 * Según la documentación, Math.round y toFixed redondean al número más cercano:
 * de 0 a 4 hacia abajo y de 5 a 9 hacia arriba. Por ejemplo:
 *
 *     alert( 1.35.toFixed(1) ); // 1.4
 *
 * En el ejemplo similar que sigue:
 *
 *     alert( 6.35.toFixed(1) ); // 6.3
 *
 * ¿Por qué 6.35 se redondea a 6.3 y no a 6.4? ¿Cómo redondear 6.35 de manera
 * correcta?
 *
 * Explica el motivo en un comentario y crea una función llamada redondear que
 * reciba un número y DEVUELVA ese número redondeado correctamente a un decimal
 * (de tipo number). Muestra con alert() el resultado de redondear(6.35).
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====

/*
 * Los decimales se almacenan en formato binario, y 6.35 no se puede representar
 * exactamente: su valor almacenado queda ligeramente por debajo de 6.35.
 * toFixed redondea ese valor real almacenado, por eso devuelve "6.3".
 * Al multiplicarlo por 10, en este caso se obtiene 63.5; redondeamos a entero
 * y dividimos entre 10 para obtener un number con un decimal.
 */
function redondear(numero) {
  return Math.round(numero * 10) / 10;
}

alert(redondear(6.35));

