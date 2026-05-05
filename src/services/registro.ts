// ============================================
// INTEGRANTE 3: Funciones y Sobrecarga
// ============================================

import { IEstudiante, IDocente, IAdministrador } from "../types/interfaces";

// ── TYPE GUARDS ──────────────────────────────
// Son funciones que detectan qué tipo de usuario es

export function esEstudiante(usuario: any): usuario is IEstudiante {
  return usuario.tipo === "ESTUDIANTE";
}

export function esDocente(usuario: any): usuario is IDocente {
  return usuario.tipo === "DOCENTE";
}

export function esAdministrador(usuario: any): usuario is IAdministrador {
  return usuario.tipo === "ADMINISTRADOR";
}

// ── SOBRECARGA DE FUNCIONES ──────────────────
// La misma función 'registrar' pero se comporta diferente
// según el tipo de usuario que recibe

// Firma 1: si recibe un Estudiante, devuelve string
function registrar(usuario: IEstudiante): string;

// Firma 2: si recibe un Docente, devuelve string
function registrar(usuario: IDocente): string;

// Firma 3: si recibe un Administrador, devuelve string
function registrar(usuario: IAdministrador): string;

// Implementación real (maneja los 3 casos)
function registrar(usuario: IEstudiante | IDocente | IAdministrador): string {

  if (esEstudiante(usuario)) {
    // Parámetro con valor por defecto: si no tiene cursos, muestra "Ninguno"
    const listaCursos = usuario.cursos?.join(", ") ?? "Ninguno";
    return (
      `\n ESTUDIANTE REGISTRADO\n` +
      `   Nombre:   ${usuario.nombre}\n` +
      `   Código:   ${usuario.codigo}\n` +
      `   Carrera:  ${usuario.carrera}\n` +
      `   Semestre: ${usuario.semestre}\n` +
      `   Cursos:   ${listaCursos}`
    );
  }

  if (esDocente(usuario)) {
    const cursosDicta = usuario.cursos?.join(", ") ?? "Sin asignar";
    return (
      `\n DOCENTE REGISTRADO\n` +
      `   Nombre:       ${usuario.nombre}\n` +
      `   Código:       ${usuario.codigo}\n` +
      `   Especialidad: ${usuario.especialidad}\n` +
      `   Experiencia:  ${usuario.añosExperiencia} años\n` +
      `   Cursos:       ${cursosDicta}`
    );
  }

  if (esAdministrador(usuario)) {
    const permisos = usuario.permisos?.join(", ") ?? "Permisos básicos";
    return (
      `\n ADMINISTRADOR REGISTRADO\n` +
      `   Nombre:      ${usuario.nombre}\n` +
      `   Código:      ${usuario.codigo}\n` +
      `   Nivel:       ${usuario.nivelAcceso}\n` +
      `   Permisos:    ${permisos}`
    );
  }

  return "Usuario desconocido";
}

export { registrar };