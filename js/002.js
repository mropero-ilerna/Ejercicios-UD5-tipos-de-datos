/*
 * ============================================================
 *  EJERCICIO 2 · Manipulación de cadenas de texto
 *  Tema: Strings · Nivel: Fácil
 * ============================================================
 *
 * ENUNCIADO
 *
 * Declara una cadena llamada nombreCompleto que contenga tu nombre completo
 * (nombre y apellidos). Usa los métodos apropiados para:
 *
 *   1) Convertir todo el texto a mayúsculas (variable mayusculas).
 *   2) Obtener la cantidad de caracteres (variable longitud).
 *   3) Extraer tus apellidos usando substring() o slice() (variable apellido).
 *
 * Muestra con console.log(), en este orden: mayusculas, longitud y apellido.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
const nombreCompleto = "Manuel García López";
const mayusculas = nombreCompleto.toUpperCase();
const longitud = nombreCompleto.length;
const apellido = nombreCompleto.substring(nombreCompleto.indexOf(" ") + 1);

console.log(mayusculas);
console.log(longitud);
console.log(apellido);

