import mongoose from 'mongoose'

const mensajeSchema = new mongoose.Schema(
  {
    intercambio: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Intercambio',
      required: true,
      index: true,
    },
    emisor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuario',
      required: true,
    },
    contenido: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
  },
  { timestamps: true }
)

export default mongoose.model('Mensaje', mensajeSchema)
