/*
 * ============================================================
 *  EJERCICIO 12 · Una curiosidad con los números
 *  Tema: Number · Nivel: Medio
 * ============================================================
 *
 * ENUNCIADO
 *
 * Prueba a ejecutar esto:
 *
 *     alert( 9999999999999999 );
 *
 * ¿Qué está pasando? ¿Por qué?
 *
 * Contesta a las preguntas en comentarios dentro del código.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====

/*
 * JavaScript representa los números de tipo Number usando IEEE 754 de doble
 * precisión. Por eso no puede representar exactamente todos los enteros
 * grandes: este literal se redondea al valor representable más cercano,
 * 10000000000000000, y ese es el valor que muestra alert.
 */
alert(9999999999999999);

