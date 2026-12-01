/*
 * ============================================================
 *  EJERCICIO 1 · Conversión de tipos primitivos
 *  Tema: Tipos primitivos · Nivel: Fácil
 * ============================================================
 *
 * ENUNCIADO
 *
 * Declara una variable llamada numero que almacene un número. A continuación,
 * convierte ese número a tipo string y guárdalo en una variable llamada texto.
 * Por último, convierte el string de nuevo a tipo numérico y guárdalo en
 * numeroConvertido.
 *
 * Muestra con console.log(), en este orden y en líneas separadas:
 * numero, texto y numeroConvertido.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
const numero = 42;
const texto = String(numero);
const numeroConvertido = Number(texto);

console.log(numero);
console.log(texto);
console.log(numeroConvertido);

