// ============================================
// INTEGRANTE 2: Modelado con INTERFACE
// ============================================

// 'interface' también define la forma de un dato
// La diferencia con 'type': interface es más flexible para extender

// Interface base con lo que TODOS los usuarios tienen en común
export interface UsuarioBase {
  nombre: string;
  codigo: string;
  tipo: "ESTUDIANTE" | "DOCENTE" | "ADMINISTRADOR";
}

// Interface de Estudiante extiende UsuarioBase
// 'extends' significa: "tiene todo lo de UsuarioBase PLUS estos campos"
export interface IEstudiante extends UsuarioBase {
  tipo: "ESTUDIANTE";
  carrera: string;
  semestre: number;
  cursos?: string[];  // opcional con '?' (puede o no tener cursos)
}

// Interface de Docente extiende UsuarioBase
export interface IDocente extends UsuarioBase {
  tipo: "DOCENTE";
  especialidad: string;
  añosExperiencia: number;
  cursos?: string[];  // opcional: cursos que dicta
}

// NIVEL EXTRA: Interface de Administrador
export interface IAdministrador extends UsuarioBase {
  tipo: "ADMINISTRADOR";
  nivelAcceso: number;
  permisos?: string[];  // opcional: lista de permisos
}