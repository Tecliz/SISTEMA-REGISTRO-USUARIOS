"use strict";
// ============================================
// INTEGRANTE 3: Funciones y Sobrecarga
// ============================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.esEstudiante = esEstudiante;
exports.esDocente = esDocente;
exports.esAdministrador = esAdministrador;
exports.registrar = registrar;
// ── TYPE GUARDS ──────────────────────────────
// Son funciones que detectan qué tipo de usuario es
function esEstudiante(usuario) {
    return usuario.tipo === "ESTUDIANTE";
}
function esDocente(usuario) {
    return usuario.tipo === "DOCENTE";
}
function esAdministrador(usuario) {
    return usuario.tipo === "ADMINISTRADOR";
}
// Implementación real (maneja los 3 casos)
function registrar(usuario) {
    var _a, _b, _c, _d, _e, _f;
    if (esEstudiante(usuario)) {
        // Parámetro con valor por defecto: si no tiene cursos, muestra "Ninguno"
        const listaCursos = (_b = (_a = usuario.cursos) === null || _a === void 0 ? void 0 : _a.join(", ")) !== null && _b !== void 0 ? _b : "Ninguno";
        return (`\n ESTUDIANTE REGISTRADO\n` +
            `   Nombre:   ${usuario.nombre}\n` +
            `   Código:   ${usuario.codigo}\n` +
            `   Carrera:  ${usuario.carrera}\n` +
            `   Semestre: ${usuario.semestre}\n` +
            `   Cursos:   ${listaCursos}`);
    }
    if (esDocente(usuario)) {
        const cursosDicta = (_d = (_c = usuario.cursos) === null || _c === void 0 ? void 0 : _c.join(", ")) !== null && _d !== void 0 ? _d : "Sin asignar";
        return (`\n DOCENTE REGISTRADO\n` +
            `   Nombre:       ${usuario.nombre}\n` +
            `   Código:       ${usuario.codigo}\n` +
            `   Especialidad: ${usuario.especialidad}\n` +
            `   Experiencia:  ${usuario.añosExperiencia} años\n` +
            `   Cursos:       ${cursosDicta}`);
    }
    if (esAdministrador(usuario)) {
        const permisos = (_f = (_e = usuario.permisos) === null || _e === void 0 ? void 0 : _e.join(", ")) !== null && _f !== void 0 ? _f : "Permisos básicos";
        return (`\n ADMINISTRADOR REGISTRADO\n` +
            `   Nombre:      ${usuario.nombre}\n` +
            `   Código:      ${usuario.codigo}\n` +
            `   Nivel:       ${usuario.nivelAcceso}\n` +
            `   Permisos:    ${permisos}`);
    }
    return "Usuario desconocido";
}
