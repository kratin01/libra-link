const express = require("express");
require("dotenv").config();
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
const client = process.env.CLUSTER_URI
  ? new MongoClient(process.env.CLUSTER_URI, { serverSelectionTimeoutMS: 5500 })
  : null;
const books = client?.db(process.env.DB_NAME || "BookInventory").collection("books");
const adminIds = new Set((process.env.BOOK_ADMIN_UIDS || "").split(",").map(id => id.trim()).filter(Boolean));
app.use(cors({origin:["https://libra-link-frontend.vercel.app", "http://localhost:5173", process.env.CLIENT_ORIGIN].filter(Boolean)}));
app.use(express.json());

const route = handler => (req, res, next) => handler(req, res).catch(next);
app.param("id", (req, res, next, id) => {
  if (!/^[0-9a-f]{24}$/i.test(id)) return res.status(400).json({message:"Invalid book ID"});
  req.bookId = new ObjectId(id);
  next();
});
app.get("/", (_, res) => res.json({service:"Libra Link"}));
app.get("/get-books", route(async (req,res) => {
  const category = req.query.category;
  const filter = typeof category === "string" && category ? {category} : {};
  res.json(await books.find(filter).toArray());
}));
app.get("/book/:id", route(async (req,res) => {
  const book = await books.findOne({_id:req.bookId});
  if (!book) return res.status(404).json({message:"Book not found"});
  res.json(book);
}));
// Inventory changes require server-side verification, even when the UI is hidden.
app.use(async (req, res, next) => {
  if (!["POST","PATCH","DELETE"].includes(req.method)) return next();
  const projectId = process.env.FIREBASE_PROJECT_ID;
  if (process.env.READ_ONLY === "true" || !projectId || !adminIds.size) {
    return res.status(403).json({ message: "The catalogue is read-only." });
  }
  const token = req.get("Authorization")?.match(/^Bearer (\S+)$/)?.[1];
  if (!token) return res.status(401).json({ message: "Sign in to manage books." });
  try {
    const { initializeApp, getApps } = require("firebase-admin/app");
    const { getAuth } = require("firebase-admin/auth");
    const firebase = getApps()[0] || initializeApp({ projectId });
    const user = await getAuth(firebase).verifyIdToken(token);
    if (!adminIds.has(user.uid)) return res.status(403).json({ message: "Inventory access required." });
    next();
  } catch {
    res.status(401).json({ message: "Please sign in again." });
  }
});
app.post("/upload-book", route(async (req,res) => {
  res.json(await books.insertOne(req.body));
}));
app.patch("/update-book/:id", route(async (req,res) => {
  const data = {...req.body};
  delete data._id;
  res.json(await books.updateOne({_id:req.bookId},{$set:data}));
}));
app.delete("/delete-book/:id", route(async (req,res) => {
  res.json(await books.deleteOne({_id:req.bookId}));
}));
app.use((_err,_req,res,_next) => res.status(503).json({message:"Catalogue unavailable"}));
if (!process.env.VERCEL && require.main === module) {
  app.listen(process.env.PORT || 3000, process.env.HOST || "0.0.0.0");
}
module.exports = app;
