/*
 * ============================================================
 *  EJERCICIO 11 · ¿Puedo agregar una propiedad a un string?
 *  Tema: Primitivos · Nivel: Medio
 * ============================================================
 *
 * ENUNCIADO
 *
 * Considera el siguiente código:
 *
 *     let str = "Peter";
 *     str.test = 5;
 *     alert(str.test);
 *
 * ¿Funcionará? ¿Qué mostrará? ¿Por qué?
 *
 * Primero piensa tu respuesta, después copia el código en tu fichero .js,
 * pruébalo y contesta a las preguntas en comentarios dentro del código.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====

/*
 * No se guardará la propiedad en el string: los strings son valores primitivos
 * y no pueden tener propiedades propias. JavaScript crea temporalmente un
 * objeto envoltorio para acceder a sus propiedades, pero ese objeto desaparece
 * después de la asignación. En un script no estricto, la asignación no tiene
 * efecto y str.test vale undefined, así que alert mostrará "undefined".
 * En modo estricto, la asignación provoca un TypeError.
 */
let str = "Peter";
str.test = 5;
alert(str.test);

