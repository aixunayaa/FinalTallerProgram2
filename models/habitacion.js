const mongoose = require('mongoose');

const habitacionSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    plazasDisponibles: { type: Number, required: true, min: 0 },
    fechaAlta: { type: String, required: true },
  },
  {
    versionKey: false,
    toJSON: {
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        return { id: ret.id, nombre: ret.nombre, plazasDisponibles: ret.plazasDisponibles, fechaAlta: ret.fechaAlta };
      },
    },
  }
);

module.exports = mongoose.models.Habitacion || mongoose.model('Habitacion', habitacionSchema, 'habitaciones');
