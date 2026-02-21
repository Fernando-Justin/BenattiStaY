import Database from "better-sqlite3";

const db = new Database("database.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS hotels (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    stars INTEGER NOT NULL,
    address TEXT NOT NULL,
    description TEXT NOT NULL,
    price REAL NOT NULL,
    images TEXT NOT NULL,
    amenities TEXT NOT NULL
  );
`);

const hotels = [
  {
    id: "h1",
    name: "Benatti Royal Palace",
    stars: 5,
    address: "Av. Rondon Pacheco, 1200, Uberlândia - MG",
    description: "O ápice do luxo em Uberlândia. Suítes presidenciais com vista panorâmica e serviço de concierge 24h.",
    price: 850.00,
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff43c63e1c04?auto=format&fit=crop&w=800&q=80"
    ]),
    amenities: JSON.stringify(["Wi-Fi", "Piscina", "Academia", "Spa", "Restaurante Gourmet"])
  },
  {
    id: "h2",
    name: "StaY Uberlândia Garden",
    stars: 4,
    address: "Rua Santos Dumont, 450, Uberlândia - MG",
    description: "Conforto e natureza integrados. Ideal para viagens de negócios e lazer em família.",
    price: 420.00,
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff43c63e1c04?auto=format&fit=crop&w=800&q=80"
    ]),
    amenities: JSON.stringify(["Wi-Fi", "Piscina", "Estacionamento", "Café da Manhã"])
  },
  {
    id: "h3",
    name: "Grand Benatti Plaza",
    stars: 5,
    address: "Av. João Naves de Ávila, 3000, Uberlândia - MG",
    description: "Localização estratégica ao lado do Center Shopping. Luxo e conveniência em um só lugar.",
    price: 680.00,
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff43c63e1c04?auto=format&fit=crop&w=800&q=80"
    ]),
    amenities: JSON.stringify(["Wi-Fi", "Academia", "Shopping Access", "Business Center"])
  },
  {
    id: "h4",
    name: "Uberlândia Executive StaY",
    stars: 4,
    address: "Rua Olegário Maciel, 155, Uberlândia - MG",
    description: "Design moderno e funcional para o viajante contemporâneo.",
    price: 350.00,
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff43c63e1c04?auto=format&fit=crop&w=800&q=80"
    ]),
    amenities: JSON.stringify(["Wi-Fi", "Coworking Space", "Café 24h"])
  },
  {
    id: "h5",
    name: "Benatti Boutique Hotel",
    stars: 5,
    address: "Bairro Fundinho, Rua Tiradentes, 88, Uberlândia - MG",
    description: "Exclusividade e charme no bairro mais histórico de Uberlândia.",
    price: 920.00,
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff43c63e1c04?auto=format&fit=crop&w=800&q=80"
    ]),
    amenities: JSON.stringify(["Wi-Fi", "Vinho de Boas-vindas", "Biblioteca", "Jardim Interno"])
  },
  {
    id: "h6",
    name: "StaY Comfort Uberlândia",
    stars: 4,
    address: "Av. Afonso Pena, 2500, Uberlândia - MG",
    description: "O melhor custo-benefício no coração da cidade.",
    price: 280.00,
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1551882547-ff43c63e1c04?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80"
    ]),
    amenities: JSON.stringify(["Wi-Fi", "Ar Condicionado", "TV a Cabo"])
  },
  {
    id: "h7",
    name: "Benatti Sky View",
    stars: 5,
    address: "Bairro Santa Mônica, Uberlândia - MG",
    description: "Sinta-se nas nuvens com nossa piscina de borda infinita no rooftop.",
    price: 750.00,
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff43c63e1c04?auto=format&fit=crop&w=800&q=80"
    ]),
    amenities: JSON.stringify(["Wi-Fi", "Rooftop Pool", "Bar", "Academia"])
  },
  {
    id: "h8",
    name: "StaY Business Center",
    stars: 4,
    address: "Av. Floriano Peixoto, 1000, Uberlândia - MG",
    description: "Focado em resultados. O hotel perfeito para sua convenção ou reunião.",
    price: 390.00,
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff43c63e1c04?auto=format&fit=crop&w=800&q=80"
    ]),
    amenities: JSON.stringify(["Wi-Fi", "Auditório", "Salas de Reunião", "Buffet Executivo"])
  },
  {
    id: "h9",
    name: "Benatti Eco Resort",
    stars: 5,
    address: "Rodovia Uberlândia-Prata, Km 10, MG",
    description: "Um refúgio ecológico a poucos minutos do centro urbano.",
    price: 1100.00,
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff43c63e1c04?auto=format&fit=crop&w=800&q=80"
    ]),
    amenities: JSON.stringify(["Wi-Fi", "Trilhas", "Passeio a Cavalo", "Spa Orgânico"])
  },
  {
    id: "h10",
    name: "StaY Urban Loft",
    stars: 4,
    address: "Bairro Brasil, Uberlândia - MG",
    description: "Estilo industrial e moderno para quem busca uma experiência autêntica.",
    price: 310.00,
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff43c63e1c04?auto=format&fit=crop&w=800&q=80"
    ]),
    amenities: JSON.stringify(["Wi-Fi", "Cozinha Equipada", "Pet Friendly"])
  }
];

const insert = db.prepare("INSERT OR REPLACE INTO hotels (id, name, stars, address, description, price, images, amenities) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");

for (const hotel of hotels) {
  insert.run(hotel.id, hotel.name, hotel.stars, hotel.address, hotel.description, hotel.price, hotel.images, hotel.amenities);
}

console.log("Database seeded successfully!");
