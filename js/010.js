/*
 * ============================================================
 *  EJERCICIO 10 · Gestión de objetos anidados
 *  Tema: Objetos anidados · Nivel: Medio
 * ============================================================
 *
 * ENUNCIADO
 *
 * Crea un objeto llamado empresa con las siguientes propiedades:
 *
 *   - nombre (string)
 *   - ubicacion (objeto con pais y ciudad)
 *   - empleados (array con al menos 2 objetos, cada uno con nombre y puesto)
 *
 * Realiza las siguientes operaciones:
 *   1) Muestra la ciudad de la empresa.
 *   2) Añade un nuevo empleado al array.
 *   3) Muestra la lista de empleados en la consola.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====
const empresa = {
  nombre: "TecnoSoluciones",
  ubicacion: {
    pais: "España",
    ciudad: "Madrid",
  },
  empleados: [
    { nombre: "Ana García", puesto: "Desarrolladora" },
    { nombre: "Luis Pérez", puesto: "Diseñador" },
  ],
};

console.log(empresa.ubicacion.ciudad);
empresa.empleados.push({ nombre: "María López", puesto: "Analista" });
console.log(empresa.empleados);

