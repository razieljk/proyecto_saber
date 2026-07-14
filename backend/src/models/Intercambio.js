import mongoose from 'mongoose'

const intercambioSchema = new mongoose.Schema(
  {
    solicitante: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuario',
      required: true,
    },
    receptor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuario',
      required: true,
    },
    tema: {
      type: String,
      required: [true, 'El tema del intercambio es obligatorio'],
      trim: true,
    },
    fechaPropuesta: {
      type: Date,
    },
    estado: {
      type: String,
      enum: ['pendiente', 'programado', 'completado', 'cancelado'],
      default: 'pendiente',
    },
  },
  { timestamps: true }
)

export default mongoose.model('Intercambio', intercambioSchema)
