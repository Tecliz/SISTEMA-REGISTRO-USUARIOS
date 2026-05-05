// ============================================
// INTEGRANTE 1: Modelado con TYPE
// ============================================

// 'type' define la forma de un dato
// Es como una plantilla que dice qué campos debe tener

// Tipo para Estudiante
export type Estudiante = {
  nombre: string;       // texto
  codigo: string;       // texto (ej: "pi75741136")
  carrera: string;      // texto
  semestre: number;     // número
  tipo: "ESTUDIANTE";   // siempre será exactamente "ESTUDIANTE"
};

// Tipo para Docente
export type Docente = {
  nombre: string;
  codigo: string;
  especialidad: string;     // campo específico del docente
  añosExperiencia: number;  // campo específico del docente
  tipo: "DOCENTE";          // siempre será exactamente "DOCENTE"
};

// NIVEL EXTRA: Tipo para Administrador
export type Administrador = {
  nombre: string;
  codigo: string;
  nivelAcceso: number;      // ej: 1, 2 o 3
  tipo: "ADMINISTRADOR";
};

// Unión de tipos: un Usuario puede ser cualquiera de los tres
export type Usuario = Estudiante | Docente | Administrador;