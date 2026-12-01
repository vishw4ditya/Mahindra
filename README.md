# Mahindra Zone — MERN Stack Rebuild

This is a full MERN (MongoDB, Express, React, Node.js) rewrite of the original PHP/MySQL
"Mahindra Zone" water purifier website. It covers the public site and a working admin panel,
matching the functional pages from the original codebase (the leftover, non-functional
template pages tied to nonexistent tables — tournaments, employees, registrations, etc. —
were left out).

## Project structure

```
mern-mahindra-zone/
├── backend/     Express API + MongoDB (Mongoose)
└── frontend/    React app (Vite) — public site + admin dashboard
```

## What maps to what

| Original (PHP/MySQL)                     | MERN equivalent                                   |
|-------------------------------------------|-----------------------------------------------------|
| `admin` table                              | `Admin` model + JWT login (`/api/auth`)             |
| `branch` table                             | `Branch` model (`/api/branches`)                    |
| `product` + `product_image` tables         | Single `Product` model with `mainImage` + `images[]`|
| `enquiry` table                            | `Enquiry` model (`/api/enquiries`)                  |
| `reviews` table                            | `Review` model (`/api/reviews`), pending by default |
| `contact_us` table                         | `ContactUs` model (`/api/contact`)                  |
| `Domestic-Filter.php`, `Domestic-Parts.php`, etc. | One React route: `/products/:type`           |
| `product-details.php`                      | `/product/:id` (enquiry + review forms)             |
| `Contact-Us.php`                           | `/contact`                                          |
| `Super-Admin/Dashboard/*.php`              | `/admin/*` React routes, JWT-protected              |

Session-based PHP auth was replaced with **JWT bearer tokens** stored in `localStorage` and
sent via an Axios interceptor. Passwords are hashed with **bcrypt** (the original stored the
admin password in plain text).

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env      # edit MONGO_URI / JWT_SECRET as needed
```

Make sure MongoDB is running locally (or point `MONGO_URI` at Atlas/any hosted instance).

Seed the database with your original data (admin user, 10 branches, 23 products, and the
original gallery images):

```bash
npm run seed
```

This creates an admin login:
- **username:** `mahindrazone`
- **password:** `123@mahindrazone.in`

Change this password immediately from the admin Profile page after first login — it matches
the original plaintext password from your SQL dump and should not stay in use.

Start the API:

```bash
npm run dev      # nodemon, auto-restart
# or
npm start
```

The API runs on `http://localhost:5000` by default. Product images are served from
`http://localhost:5000/uploads/products/<filename>` and are already copied into
`backend/uploads/products/` from your original `Products-Image` folder.

## 2. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env      # edit VITE_API_URL / VITE_UPLOADS_URL if backend isn't on :5000
npm run dev
```

Visit `http://localhost:5173`. Admin panel is at `http://localhost:5173/admin/login`.

## 3. Building for production

```bash
cd frontend
npm run build      # outputs static files to frontend/dist
```

Serve `frontend/dist` with any static host (Nginx, Vercel, Netlify, or `express.static` from
the backend itself) and point it at your deployed API URL via `VITE_API_URL`.

## API summary

| Method | Route                              | Auth  | Purpose                          |
|--------|-------------------------------------|-------|-----------------------------------|
| POST   | `/api/auth/login`                   | —     | Admin login, returns JWT          |
| GET    | `/api/auth/me`                      | Admin | Current admin info                |
| PUT    | `/api/auth/profile`                 | Admin | Update username/password          |
| GET    | `/api/products?type=&all=`          | —     | List products (public sees active only) |
| GET    | `/api/products/:id`                 | —     | Product detail                    |
| POST   | `/api/products`                     | Admin | Create product (multipart)        |
| PUT    | `/api/products/:id`                 | Admin | Update product (multipart)        |
| PATCH  | `/api/products/:id/status`          | Admin | Toggle active/hidden               |
| DELETE | `/api/products/:id`                 | Admin | Delete product + images           |
| POST   | `/api/products/:id/images`          | Admin | Add gallery images (multipart)    |
| DELETE | `/api/products/:id/images/:file`    | Admin | Remove one gallery image          |
| GET    | `/api/branches`                     | —     | List branches                     |
| POST   | `/api/branches`                     | Admin | Add branch                        |
| DELETE | `/api/branches/:id`                 | Admin | Delete branch                     |
| POST   | `/api/enquiries`                    | —     | Submit product enquiry            |
| GET    | `/api/enquiries`                    | Admin | List enquiries                    |
| POST   | `/api/reviews`                      | —     | Submit review (pending)           |
| GET    | `/api/reviews/product/:productId`   | —     | Approved reviews for a product    |
| GET    | `/api/reviews`                      | Admin | List all reviews                  |
| PATCH  | `/api/reviews/:id/status`           | Admin | Approve/hide review               |
| POST   | `/api/contact`                      | —     | Submit contact form               |
| GET    | `/api/contact`                      | Admin | List contact messages             |
| GET    | `/api/dashboard/stats`              | Admin | Dashboard counts                  |

## Notes & suggested next steps

- **Security:** rotate `JWT_SECRET`, move it out of source control, and change the seeded
  admin password immediately.
- **Validation:** basic required-field checks exist on both client and server; add a library
  like `zod`/`joi` for stricter server-side validation if this goes to production.
- **File storage:** images are stored on local disk under `backend/uploads/`. For production/
  multi-instance deployments, swap this for S3-compatible object storage.
- **About Us / Certificate pages:** these were static HTML in the original site with no DB
  content, so they're plain React components (`src/pages/AboutUs.jsx`,
  `src/pages/Certificate.jsx`) — edit them directly or wire up a CMS-style model if you want
  them editable from the admin panel.
- **Left out on purpose:** the original admin panel had many pages (`Employee-*`,
  `Tournament_*`, `Registration-*`, `District-Entry-Update`, `news-and-event*`,
  `Office-Bearers*`, `Advertisment-*`) referencing MySQL tables that don't exist in your
  dump — these were leftovers from a different template and were not carried over.
