import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database("database.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS hotels (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    stars INTEGER NOT NULL,
    address TEXT NOT NULL,
    description TEXT NOT NULL,
    price REAL NOT NULL,
    images TEXT NOT NULL, -- JSON array of strings
    amenities TEXT NOT NULL -- JSON array of strings
  );

  CREATE TABLE IF NOT EXISTS support_messages (
    id TEXT PRIMARY KEY,
    userId TEXT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'PENDENTE',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id TEXT PRIMARY KEY,
    hotelId TEXT NOT NULL,
    hotelName TEXT NOT NULL,
    guestName TEXT NOT NULL,
    guestEmail TEXT NOT NULL,
    checkIn TEXT NOT NULL,
    checkOut TEXT NOT NULL,
    guests INTEGER NOT NULL,
    totalPrice REAL NOT NULL,
    status TEXT DEFAULT 'CONFIRMADO',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(hotelId) REFERENCES hotels(id)
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/hotels", (req, res) => {
    const hotels = db.prepare("SELECT * FROM hotels").all();
    res.json(hotels.map(h => ({
      ...h,
      images: JSON.parse(h.images as string),
      amenities: JSON.parse(h.amenities as string)
    })));
  });

  app.get("/api/hotels/:id", (req, res) => {
    const hotel = db.prepare("SELECT * FROM hotels WHERE id = ?").get(req.params.id);
    if (hotel) {
      res.json({
        ...hotel,
        images: JSON.parse(hotel.images as string),
        amenities: JSON.parse(hotel.amenities as string)
      });
    } else {
      res.status(404).json({ error: "Hotel not found" });
    }
  });

  app.post("/api/bookings", (req, res) => {
    const { hotelId, hotelName, guestName, guestEmail, checkIn, checkOut, guests, totalPrice } = req.body;
    const id = Math.random().toString(36).substring(2, 15);
    db.prepare(`
      INSERT INTO bookings (id, hotelId, hotelName, guestName, guestEmail, checkIn, checkOut, guests, totalPrice)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(id, hotelId, hotelName, guestName, guestEmail, checkIn, checkOut, guests, totalPrice);
    res.status(201).json({ success: true, id });
  });

  app.get("/api/admin/bookings", (req, res) => {
    const bookings = db.prepare("SELECT * FROM bookings ORDER BY createdAt DESC").all();
    res.json(bookings);
  });

  app.post("/api/support", (req, res) => {
    const { name, email, message } = req.body;
    const id = Math.random().toString(36).substring(2, 15);
    db.prepare("INSERT INTO support_messages (id, name, email, message) VALUES (?, ?, ?, ?)")
      .run(id, name, email, message);
    res.status(201).json({ success: true, id });
  });

  app.get("/api/admin/support", (req, res) => {
    // In a real app, check for admin auth here
    const messages = db.prepare("SELECT * FROM support_messages ORDER BY createdAt DESC").all();
    res.json(messages);
  });

  app.patch("/api/admin/support/:id", (req, res) => {
    const { status } = req.body;
    db.prepare("UPDATE support_messages SET status = ? WHERE id = ?").run(status, req.params.id);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
