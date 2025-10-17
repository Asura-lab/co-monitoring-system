import mongoose from 'mongoose';

const deviceDataSchema = new mongoose.Schema(
  {
    device: { type: mongoose.Schema.Types.ObjectId, ref: 'Device', required: true },
    co: { type: Number, required: true },
    metan: { type: Number, required: true },
    temperature: { type: Number, required: true },
    humidity: { type: Number, required: true },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const DeviceData = mongoose.models.DeviceData || mongoose.model('DeviceData', deviceDataSchema);

export default DeviceData;
