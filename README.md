# Soon: e-commerce SPA
React, React Router, Context API, Express and MongoDB.

## Setup
You need Node.js 18.11+ and MongoDB (local service or Atlas).

1. Check `server/.env` (copy `server/.env.example` if it is missing).
2. Terminal 1: `cd server`, `npm install`, `npm run dev`
3. Terminal 2: `cd client`, `npm install`, `npm run dev`
4. Open http://localhost:5173

Products and photos are downloaded from dummyjson.com on first start (internet needed) and saved in MongoDB. Old placeholder products are replaced.

## Environment variables (server/.env)
| Name | Meaning |
|---|---|
| MONGO_URI | MongoDB connection string |
| PORT | API port. If changed, also change `client/vite.config.js` |
| ADMIN_KEY | Secret for adding, editing and deleting products |

## API
| Method | URL | Use |
|---|---|---|
| GET | /api/products?search=&category=&minPrice=&maxPrice=&featured=true | List and filter |
| GET | /api/products/:id | One product |
| GET | /api/categories | Category names |
| POST | /api/products | Add (admin) |
| PUT | /api/products/:id | Edit (admin) |
| DELETE | /api/products/:id | Delete (admin) |
| POST | /api/orders | Place an order |
| GET | /api/orders/:id | Order summary |

Admin requests need the header `x-admin-key: <ADMIN_KEY>`.

## Pages
`/` Home, `/products` listing, `/products/:productId` details, `/cart`, `/checkout`, `/order/:orderId` confirmation, anything else shows 404.

## State management
`CartContext` uses useState and useContext, and saves the cart in localStorage so it survives page changes and refreshes.

## Troubleshooting
- `MongoDB connection failed`: start the MongoDB service, or check MONGO_URI.
- `EADDRINUSE`: another app (such as your to-do server) is using port 5000. Stop it.

## Limits of this demo
UPI takes no real payment, and order pages have no login (anyone with the order link can view it).

## Features
Product search, category and price filters, photo gallery, footer with policy pages. Policy text is sample wording.
