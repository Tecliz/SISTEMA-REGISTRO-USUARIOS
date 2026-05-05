import { registrar } from "./services/registro";
import { IEstudiante, IDocente, IAdministrador } from "./types/interfaces";

const estudiante: IEstudiante = {
  nombre: "Elmer Querevalu",
  codigo: "pi75741136",
  carrera: "Informática",
  semestre: 8,
  tipo: "ESTUDIANTE",
  cursos: ["Interfaces", "Base de Datos"]
};

const docente: IDocente = {
  nombre: "Dr. García López",
  codigo: "doc001",
  especialidad: "Desarrollo Web",
  añosExperiencia: 10,
  tipo: "DOCENTE",
  cursos: ["Interfaces", "TypeScript"]
};

const admin: IAdministrador = {
  nombre: "Ana Martínez",
  codigo: "adm001",
  nivelAcceso: 3,
  tipo: "ADMINISTRADOR"
};

console.log("===========================================");
console.log("   SISTEMA DE REGISTRO DE USUARIOS");
console.log("===========================================");

console.log(registrar(estudiante));
console.log(registrar(docente));
console.log(registrar(admin));

console.log("\n===========================================");
console.log("   REGISTRO COMPLETADO CON ÉXITO");
console.log("===========================================");