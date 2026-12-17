import mongoose from "mongoose";
import { Author } from "./models/Author.js";
import { Book } from "./models/Book.js";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/readinglist";

async function seed() {
  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  await Promise.all([Author.init(), Book.init()]);

  await Book.deleteMany({});
  await Author.deleteMany({});

  const authors = await Author.insertMany([
    { name: "Frank Herbert", born: 1920 },
    { name: "Ursula K. Le Guin", born: 1929 },
    { name: "Carl Sagan", born: 1934 },
    { name: "Yuval Noah Harari", born: 1976 },
  ]);

  const [herbert, leguin, sagan, harari] = authors;

  await Book.insertMany([
    {
      title: "Dune",
      author: herbert._id,
      year: 1965,
      genre: "science",
      read: true,
      rating: 5,
      tags: ["classic", "sci-fi", "desert"],
    },
    {
      title: "Dune Messiah",
      author: herbert._id,
      year: 1969,
      genre: "science",
      read: false,
      tags: ["sequel", "sci-fi"],
    },
    {
      title: "A Wizard of Earthsea",
      author: leguin._id,
      year: 1968,
      genre: "fantasy",
      read: true,
      rating: 5,
      tags: ["magic", "classic"],
    },
    {
      title: "The Left Hand of Darkness",
      author: leguin._id,
      year: 1969,
      genre: "fiction",
      read: false,
      tags: ["classic"],
    },
    {
      title: "Cosmos",
      author: sagan._id,
      year: 1980,
      genre: "science",
      read: true,
      rating: 4,
      tags: ["space", "non-fiction"],
    },
    {
      title: "Contact",
      author: sagan._id,
      year: 1985,
      genre: "fiction",
      read: false,
    },
    {
      title: "Sapiens",
      author: harari._id,
      year: 2011,
      genre: "history",
      read: true,
      rating: 4,
      tags: ["humanity", "history"],
    },
    {
      title: "Homo Deus",
      author: harari._id,
      year: 2015,
      genre: "non-fiction",
      read: false,
    },
  ]);

  console.log(`Seeded ${authors.length} authors and 8 books.`);
  await mongoose.disconnect();
}

seed().catch(async (err) => {
  console.error("Seed failed:", err.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});