// Mapea cada habilidad a una categoría general.
// Se usa para calcular los conteos que muestra SkillsGrid en el frontend.
export const CATEGORIAS = {
  Programación: ['Python', 'JavaScript', 'React', 'Node.js', 'Programación web', 'Excel avanzado'],
  Diseño: ['Diseño UX', 'Figma', 'Ilustración', 'Diseño gráfico', 'Illustrator', 'Investigación de usuarios'],
  Idiomas: ['Inglés', 'Francés'],
  Música: ['Guitarra', 'Piano', 'Ukulele'],
  Matemáticas: ['Matemáticas', 'Estadística', 'Física'],
  Fotografía: ['Fotografía', 'Lightroom'],
  Cocina: ['Cocina'],
  Fitness: ['Fitness', 'Yoga'],
}

const ICONOS = {
  Programación: '💻',
  Diseño: '🎨',
  Idiomas: '🗣️',
  Música: '🎸',
  Matemáticas: '📐',
  Fotografía: '📷',
  Cocina: '🍳',
  Fitness: '💪',
}

export function categoriaDeHabilidad(habilidad) {
  for (const [categoria, habilidades] of Object.entries(CATEGORIAS)) {
    if (habilidades.includes(habilidad)) return categoria
  }
  return null
}

export function iconoDeCategoria(categoria) {
  return ICONOS[categoria] || '✨'
}
