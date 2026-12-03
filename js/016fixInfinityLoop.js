/*
 * ============================================================
 *  EJERCICIO 16 · Arreglar un bucle infinito
 *  Tema: Decimales · Nivel: Ampliación
 * ============================================================
 *
 * ENUNCIADO
 *
 * Este bucle es infinito. Nunca termina, ¿por qué?
 *
 *     let i = 0;
 *     while (i != 10) {
 *       i += 0.2;
 *     }
 *
 * ¡OJO! No lo ejecutes tal cual: bloquearía la pestaña del navegador.
 *
 * Explica el motivo en un comentario y escribe una versión corregida que guarde
 * en un array llamado valores todos los valores de 0 a 10 avanzando de 0.2 en
 * 0.2 (ambos incluidos). El último valor debe ser exactamente 10.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====

/*
 * Los números decimales como 0.2 no se representan exactamente en binario.
 * Al sumarlo repetidamente, i no llega a ser exactamente 10, por lo que la
 * condición i != 10 sigue siendo verdadera. Usamos un contador entero para
 * controlar los 50 pasos y calculamos cada valor dividiéndolo entre 5.
 */
const valores = [0];
for (let paso = 1; paso <= 50; paso++) {
  valores.push(paso / 5);
}

