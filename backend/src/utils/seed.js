// Ejecutar con: npm run seed
// Llena la base de datos con usuarios de ejemplo, iguales a los datos
// que estaban "quemados" en frontend/src/pages/Explorar.jsx
import dotenv from 'dotenv'
import { connectDB } from '../config/db.js'
import Usuario from '../models/Usuario.js'
import mongoose from 'mongoose'

dotenv.config()

const usuariosDemo = [
  { nombre: 'Valentina R.', ubicacion: 'Bogotá', avatarColor: '#00C9A7', email: 'valentina@demo.com', password: 'demo1234', ensena: ['Python', 'Data Science'], aprende: ['Guitarra', 'Fotografía'], rating: 4.9, sesiones: 23 },
  { nombre: 'Andrés M.', ubicacion: 'Medellín', avatarColor: '#FF6B6B', email: 'andres@demo.com', password: 'demo1234', ensena: ['Inglés', 'Francés'], aprende: ['Diseño UX', 'Illustrator'], rating: 4.8, sesiones: 41 },
  { nombre: 'Sara P.', ubicacion: 'Cali', avatarColor: '#4ECDC4', email: 'sara@demo.com', password: 'demo1234', ensena: ['Guitarra', 'Ukulele'], aprende: ['Programación web', 'React'], rating: 5.0, sesiones: 17 },
  { nombre: 'Diego F.', ubicacion: 'Barranquilla', avatarColor: '#96CEB4', email: 'diego@demo.com', password: 'demo1234', ensena: ['Diseño gráfico', 'Illustrator'], aprende: ['Matemáticas', 'Estadística'], rating: 4.7, sesiones: 31 },
  { nombre: 'María L.', ubicacion: 'Manizales', avatarColor: '#FECA57', email: 'maria@demo.com', password: 'demo1234', ensena: ['Matemáticas', 'Física'], aprende: ['Inglés', 'Piano'], rating: 4.9, sesiones: 55 },
  { nombre: 'Julián C.', ubicacion: 'Pereira', avatarColor: '#A29BFE', email: 'julian@demo.com', password: 'demo1234', ensena: ['Fotografía', 'Lightroom'], aprende: ['Python', 'Excel avanzado'], rating: 4.6, sesiones: 12 },
]

async function seed() {
  await connectDB()

  await Usuario.deleteMany({ email: { $in: usuariosDemo.map(u => u.email) } })
  await Usuario.create(usuariosDemo)

  console.log(`✅ ${usuariosDemo.length} usuarios de ejemplo creados`)
  await mongoose.disconnect()
  process.exit(0)
}

seed().catch(err => {
  console.error('❌ Error al poblar la base de datos:', err)
  process.exit(1)
})
