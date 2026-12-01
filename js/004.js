/*
 * ============================================================
 *  EJERCICIO 4 · Números y redondeo
 *  Tema: Number y Math · Nivel: Fácil
 * ============================================================
 *
 * ENUNCIADO
 *
 * Crea una variable llamada numero con el valor 3.14159. Redondéalo usando:
 *
 *   - Math.round()  -> variable redondeado
 *   - Math.ceil()   -> variable haciaArriba
 *   - Math.floor()  -> variable haciaAbajo
 *
 * Muestra con console.log(), en ese orden, cada resultado.
 * Explica en un comentario del código las diferencias entre las tres funciones.
 *
 * RESULTADO ESPERADO en la Salida:
 *     3
 *     4
 *     3
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
const numero = 3.14159;
const redondeado = Math.round(numero);
const haciaArriba = Math.ceil(numero);
const haciaAbajo = Math.floor(numero);

// round redondea al entero más cercano; ceil sube al entero siguiente y floor baja al anterior.
console.log(redondeado);
console.log(haciaArriba);
console.log(haciaAbajo);

