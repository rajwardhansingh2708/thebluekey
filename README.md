# TheBlueKey 🏡

**TheBlueKey** is a student accommodation discovery platform designed to help students find, explore, and compare PGs, hostels, and student-friendly rental accommodations near their colleges.

Our mission is to make finding suitable student accommodation easier, more convenient, and more transparent.

🌐 **Live Website:** https://thebluekey.vercel.app/

---

## ✨ Features

- 🏠 Browse PGs and hostels
- 🎓 Discover accommodation near colleges
- 🔍 Search and filter accommodation options
- 🛏️ Explore room types and pricing
- 📍 View property locations and details
- 🧾 Explore amenities and property information
- 🖼️ Upload and display property images
- 🏢 Add and edit property listings
- ❤️ Save favourite properties
- 🔐 User authentication and account management
- 🗄️ PostgreSQL database integration
- 🔗 REST API powered by Node.js and Express.js

> TheBlueKey is actively under development. Features and workflows may evolve as the platform grows.

## 🛠️ Tech Stack

### Frontend
- React 19
- JavaScript
- HTML5
- CSS3
- Vite
- Lucide React
- Leaflet & React Leaflet

### Backend
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- bcryptjs

### Database & Storage
- PostgreSQL
- Neon – Hosted PostgreSQL database
- Cloudinary – Property image storage

### Deployment & Development Tools
- Git & GitHub
- GitHub Desktop
- Vercel – Frontend deployment
- Render – Backend deployment
- npm

## 🏗️ Architecture

TheBlueKey uses a separate frontend and backend architecture.

| Component | Technology | Hosting |
|---|---|---|
| Frontend | React + Vite | Vercel |
| Backend | Node.js + Express | Render |
| Database | PostgreSQL | Neon |
| Image Storage | Cloudinary | Cloudinary |

## 📁 Project Structure

```text
TheBlueKey/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
└── README.md
```

## 🚀 Getting Started

Follow these instructions to run TheBlueKey locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- [PostgreSQL](https://www.postgresql.org/) (for a local database)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/rajwardhansingh2708/thebluekey.git
cd thebluekey
```

### 2. Set Up the Backend

Open a terminal in the project root:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory.

Configure the required environment variables:

```env
PORT=5000

DB_USER=your_database_user
DB_HOST=localhost
DB_NAME=findyourhostel
DB_PASSWORD=your_database_password
DB_PORT=5432

JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

For production, the backend uses `DATABASE_URL` to connect to the hosted PostgreSQL database.

Make sure the database and required tables are configured before starting the backend.

Start the backend:

```bash
node server.js
```

The local backend runs on:

```text
http://localhost:5000
```

### 3. Set Up the Frontend

Open another terminal in the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

### 4. Environment Variables & Security

- Never commit `.env` files.
- Keep database credentials and JWT secrets private.
- Do not expose Cloudinary API secrets.
- Use your own environment variable values.
- Never upload database backup files containing private data to a public repository.

## 🌐 Live Deployment

TheBlueKey is deployed using the following services:

- **Website:** https://thebluekey.vercel.app/
- **Backend API:** https://thebluekey-api.onrender.com
- **Database:** Neon PostgreSQL

## 🗺️ Future Improvements

- Advanced accommodation search and filtering
- College-based distance filtering
- Improved property comparison
- Property verification workflows
- Student reviews and ratings
- Enhanced user profiles
- Improved UI and accessibility
- Automated API testing
- Better performance and scalability

## 🤝 Contributing

Suggestions, bug reports, and improvements are welcome.

For significant changes:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Test your changes.
5. Submit a pull request.

## 👨‍💻 Author

**Raj Wardhan Singh**

- GitHub: [@rajwardhansingh2708](https://github.com/rajwardhansingh2708)

---

⭐ If you find TheBlueKey interesting, consider giving the repository a star!

**Find your stay. Find your place. Find your BlueKey.** 🔑