import mongoose from "mongoose";
import { toJSONTransform } from "./toJSONTransform.js";

export const GENRES = ["fiction", "non-fiction", "science", "history", "fantasy", "other"];
const currentYear = new Date().getFullYear();

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minLength: [1, "Title must be at least 1 character"],
      maxLength: [100, "Title must be at most 100 characters"],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Author",
      required: [true, "Author is required"],
    },
    year: {
      type: Number,
      required: [true, "Year is required"],
      min: [1000, "Year must be at least 1000"],
      max: [currentYear, `Year cannot exceed ${currentYear}`],
      validate: {
        validator: Number.isInteger,
        message: "Year must be an integer",
      },
    },
    genre: {
      type: String,
      enum: {
        values: GENRES,
        message: `Genre must be one of: ${GENRES.join(", ")}`,
      },
      default: "other",
    },
    read: {
      type: Boolean,
      default: false,
    },
    rating: {
      type: Number,
      default: null,
      validate: [
        {
          validator: (v) => v === null || (Number.isInteger(v) && v >= 1 && v <= 5),
          message: "Rating must be an integer from 1 to 5 or null",
        },
        {
          validator: function (v) {
            if (v !== null && !this.read) return false;
            return true;
          },
          message: "Rating is allowed only when read is true",
        },
      ],
    },
    tags: {
      type: [
        {
          type: String,
          trim: true,
          lowercase: true,
          minLength: [1, "Each tag must be at least 1 character"],
          maxLength: [20, "Each tag must be at most 20 characters"],
        },
      ],
      default: [],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length <= 5,
        message: "A book can have at most 5 tags",
      },
    },
  },
  {
    timestamps: true,
    strict: true,
    toJSON: { transform: toJSONTransform },
  }
);

// Case-insensitive unique title per author
bookSchema.index(
  { title: 1, author: 1 },
  { unique: true, collation: { locale: "en", strength: 2 } }
);

export const Book = mongoose.model("Book", bookSchema);