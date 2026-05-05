"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const registro_1 = require("./services/registro");
const estudiante = {
    nombre: "Elmer Querevalu",
    codigo: "pi75741136",
    carrera: "Informática",
    semestre: 8,
    tipo: "ESTUDIANTE",
    cursos: ["Interfaces", "Base de Datos"]
};
const docente = {
    nombre: "Dr. García López",
    codigo: "doc001",
    especialidad: "Desarrollo Web",
    añosExperiencia: 10,
    tipo: "DOCENTE",
    cursos: ["Interfaces", "TypeScript"]
};
const admin = {
    nombre: "Ana Martínez",
    codigo: "adm001",
    nivelAcceso: 3,
    tipo: "ADMINISTRADOR"
};
console.log("===========================================");
console.log("   SISTEMA DE REGISTRO DE USUARIOS");
console.log("===========================================");
console.log((0, registro_1.registrar)(estudiante));
console.log((0, registro_1.registrar)(docente));
console.log((0, registro_1.registrar)(admin));
console.log("\n===========================================");
console.log("   REGISTRO COMPLETADO CON ÉXITO");
console.log("===========================================");
