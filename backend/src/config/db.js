import mongoose from 'mongoose'

export async function connectDB() {
  const uri = process.env.MONGO_URI

  if (!uri) {
    console.error('❌ Falta MONGO_URI en las variables de entorno (.env)')
    process.exit(1)
  }

  try {
    await mongoose.connect(uri)
    console.log(`✅ MongoDB conectado: ${mongoose.connection.host}/${mongoose.connection.name}`)
  } catch (error) {
    console.error('❌ Error al conectar a MongoDB:', error.message)
    process.exit(1)
  }
}
