# Savora — MERN Recipe Management Application

A full-stack Recipe Management Application built with **MongoDB, Express.js, React, and Node.js (MERN)**. Designed with a clean, editorial food-discovery interface, real-time backend search and filtering, dynamic ingredient and instruction builders, and Cloudinary image uploads.

---

## Features

- **Recipe Discovery Homepage**: Editorial hero, debounced keyword search, category pills, cuisine dropdown, combined filtering, recipe count, skeleton loaders, empty states, and error recovery.
- **Recipe Details Page**: Split hero layout, prep/cook/total time and servings summary, interactive ingredient checklist (check off items while cooking), and numbered step-by-step instructions.
- **Create & Edit Recipes**: React Hook Form + Zod validation, dynamic ingredient rows (name, quantity, unit), dynamic auto-numbered instruction steps, and image upload with live preview, replacement, and removal.
- **Real Deletion**: Confirmation modal displaying the recipe title, removing the document from MongoDB and cleaning up its image from Cloudinary.
- **RESTful Express API**: Consistent JSON responses, Mongoose schema validation, Multer memory storage with file type/size checks (JPG/JPEG/PNG/WEBP, max 5MB), and centralized error handling.

---

## Tech Stack

### Frontend
- React 19 + Vite
- React Router DOM
- Tailwind CSS v4
- Axios
- React Hook Form + Zod
- Lucide React + React Hot Toast

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- Multer + Cloudinary
- Helmet + CORS + dotenv

---
## Setup & Installation

### 1. Prerequisites
- Node.js v18+ (tested on v20.19.0)
- MongoDB (local `mongod` service or MongoDB Atlas)
- A free [Cloudinary](https://cloudinary.com/) account for image uploads

### 2. Backend Setup

```bash
cd server
npm install
cp .env.example .env
```

Update `server/.env` with your MongoDB URI and Cloudinary credentials:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/recipe_management
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
```

Optional — seed sample recipes into MongoDB:

```bash
npm run seed
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd client
npm install
cp .env.example .env
```

Ensure `client/.env` points to your backend API:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## API Documentation

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Health check |
| `GET` | `/recipes` | List recipes (supports `?search=`, `?category=`, `?cuisine=`) |
| `GET` | `/recipes/:id` | Fetch single recipe by MongoDB ID |
| `POST` | `/recipes` | Create recipe (`multipart/form-data` with `image` file) |
| `PUT` | `/recipes/:id` | Update recipe (`multipart/form-data`, `image` optional) |
| `DELETE` | `/recipes/:id` | Delete recipe and its Cloudinary image |

### Response Format

Success:
```json
{
  "success": true,
  "message": "Recipe fetched successfully",
  "data": {}
}
```

Error:
```json
{
  "success": false,
  "message": "Recipe not found."
}
```

---

## Testing APIs with Postman

Import `postman/Savora_Recipe_API.postman_collection.json` into Postman.
- Set the `baseUrl` collection variable (defaults to `http://localhost:5000/api`).
- For **Create Recipe** and **Update Recipe**, select `Body -> form-data`, attach a JPG/PNG/WEBP file to the `image` key (type `File`), and send `ingredients` and `instructions` as JSON strings.

