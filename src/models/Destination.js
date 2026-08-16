import mongoose from "mongoose";


const destinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      enum: [
        "wisata",
        "kuliner",
        "penginapan",
        "budaya",
      ],
      required: true,
    },

    type: {
      type: String,
      trim: true,
    },

    province: {
      type: String,
      required: true,
    },

    city: {
      type: String,
    },

    description: {
      type: String,
    },

    address: {
      type: String,
    },

    location: {
      latitude: Number,
      longitude: Number,
    },

    price: {
      type: Number,
      default: 0,
    },

    rating: {
      type: Number,
      default: 0,
    },

    images: {
      type: [String],
      default: [],
    },

    videoUrl: {
      type: String,
      default: "",
    },

    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Destination",
  destinationSchema
);