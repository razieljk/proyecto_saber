import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const usuarioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'El correo es obligatorio'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'La contraseña es obligatoria'],
      minlength: 8,
      select: false, // nunca se devuelve por defecto en las consultas
    },
    ubicacion: {
      type: String,
      default: 'Colombia',
      trim: true,
    },
    avatarColor: {
      type: String,
      default: '#00C9A7',
    },
    ensena: {
      type: [String],
      default: [],
    },
    aprende: {
      type: [String],
      default: [],
    },
    rating: {
      type: Number,
      default: 5,
      min: 0,
      max: 5,
    },
    sesiones: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
)

// Iniciales para el avatar (ej: "Valentina R." -> "VR")
usuarioSchema.virtual('avatar').get(function () {
  return this.nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(p => p[0]?.toUpperCase())
    .join('')
})

usuarioSchema.set('toJSON', { virtuals: true })

// Hashear password antes de guardar, solo si cambió
usuarioSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
  next()
})

usuarioSchema.methods.compararPassword = async function (passwordIngresada) {
  return bcrypt.compare(passwordIngresada, this.password)
}

export default mongoose.model('Usuario', usuarioSchema)
