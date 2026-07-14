// Corrige el contador "sesiones" de todos los usuarios contando sus intercambios
// realmente completados. Útil una sola vez, para arreglar datos de antes de este cambio.
// Ejecutar con: npm run recalcular
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { connectDB } from '../config/db.js'
import Usuario from '../models/Usuario.js'
import Intercambio from '../models/Intercambio.js'

dotenv.config()

async function recalcular() {
  await connectDB()

  const usuarios = await Usuario.find()

  for (const usuario of usuarios) {
    const total = await Intercambio.countDocuments({
      estado: 'completado',
      $or: [{ solicitante: usuario._id }, { receptor: usuario._id }],
    })

    if (usuario.sesiones !== total) {
      usuario.sesiones = total
      await usuario.save()
      console.log(`${usuario.nombre}: ${total} intercambio(s) completado(s)`)
    }
  }

  console.log('✅ Contadores actualizados')
  await mongoose.disconnect()
  process.exit(0)
}

recalcular().catch(err => {
  console.error('❌ Error al recalcular:', err)
  process.exit(1)
})
