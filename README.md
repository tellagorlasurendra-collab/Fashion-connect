# Fashion Connect 👗📍

A hyperlocal **"Reserve & Try"** web platform that connects shoppers with nearby clothing boutiques. Shoppers can check real-time local stock, reserve outfits in their exact size for 24 hours, and show a 4-digit Pickup PIN at the trial room before buying.

---

## ✨ Key Features

- **Browse Local Stock:** Explore outfits across departments (**Men**, **Women**, **Kids**, **Shoes**, **Accessories**) and filter by size or store locality.
- **24-Hour Reserve & Try:** Lock an available outfit at a nearby boutique and receive an instant **4-digit Pickup PIN** for in-store trial.
- **Shopkeeper Portal:** Local store owners can quickly list available outfits with shop location, size, and pricing.

---

## 🛠️ Tech Stack

- **Frontend:** React.js (Vite)
- **Backend:** Node.js & Express.js
- **Database:** MySQL

---

## 📁 Project Structure

```text
fashionConnect/
├── client/                 # React frontend (Vite)
│   └── src/
│       ├── components/     # Modular UI components (Navbar, HeroSection, CategoryGrid, FilterBar, etc.)
│       └── App.jsx         # Main app state and API integration
└── server/                 # Node.js & Express backend API
    └── index.js            # Server entry point and product routes
