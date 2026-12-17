import mongoose from "mongoose";
import { toJSONTransform } from "./toJSONTransform.js";

const currentYear = new Date().getFullYear();

const authorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minLength: [1, "Name must be at least 1 character"],
      maxLength: [100, "Name must be at most 100 characters"],
      unique: true,
    },
    born: {
      type: Number,
      validate: [
        {
          validator: (v) => v === undefined || v === null || Number.isInteger(v),
          message: "Birth year must be an integer",
        },
        {
          validator: (v) => v === undefined || v === null || (v >= 1000 && v <= currentYear),
          message: `Birth year must be between 1000 and ${currentYear}`,
        },
      ],
    },
  },
  {
    timestamps: true,
    strict: true,
    toJSON: { transform: toJSONTransform },
  }
);

export const Author = mongoose.model("Author", authorSchema);