/*
 * ============================================================
 *  EJERCICIO 7 · Fechas y horas
 *  Tema: Date · Nivel: Medio
 * ============================================================
 *
 * ENUNCIADO
 *
 * Crea una variable llamada ahora que almacene la fecha y hora actual usando el
 * constructor Date(). Luego:
 *
 *   1) Obtén el año actual (variable anio) y muéstralo.
 *   2) Obtén el día de la semana como texto en español, no como número
 *      (variable diaSemana, por ejemplo "lunes"), y muéstralo.
 *
 * Muestra con console.log(), en este orden: anio y diaSemana.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
const ahora = new Date();
const anio = ahora.getFullYear();
const diasSemana = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const diaSemana = diasSemana[ahora.getDay()];

console.log(anio);
console.log(diaSemana);

