/**
 * Modelo de Cobertura
 * Define las coberturas disponibles para cada plan de obra social
 */
export class Cobertura {
    constructor(obraSocial, plan, especialidades = [], practicas = []) {
        this.obraSocial = obraSocial;      // ej: "OSDE", "Swiss Medical"
        this.plan = plan;                  // ej: "Plan 210", "Plan 300"
        this.especialidades = especialidades; // [{ nombre, nivelCobertura, porcentajeCubierto }]
        this.practicas = practicas;        // [{ codigo, nombre, nivelCobertura, porcentajeCubierto }]
    }
}
