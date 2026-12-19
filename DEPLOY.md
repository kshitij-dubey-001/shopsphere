# Deploy ShopSphere → live on the internet

Two free services do the heavy lifting:

| Piece | Service | Free tier |
|---|---|---|
| Database (MongoDB) | **MongoDB Atlas** | M0 cluster (~512 MB) |
| App (API + website)  | **Render** | Web Service (spins down when idle) |

Follow the parts **in order**. Total time: ~30 minutes.

---

## Part 1 — MongoDB Atlas (the database)

> **💡 Already have an Atlas cluster** (free tier allows only ONE per
> account)? You do **NOT** need a new one. A cluster is a server;
> databases are free folders on it. Just skip to **step 5** and reuse
> your existing connection string with a different database name
> (`.net/shopsphere?...`) — your other project's data stays untouched.

1. Go to **https://www.mongodb.com/atlas** → **Try free** → sign up (GitHub login is fine).
2. Build a **Free (M0)** cluster:
   - Cloud provider: AWS, region: one near you (e.g. `ap-south-1` Mumbai)
   - Cluster name: `shopsphere` (defaults elsewhere are fine) → **Create Deployment**
3. **Database Access → Add New Database User**
   - Authentication: Password
   - Username: `shopsphere-app` → **Autogenerate Secure Password** → **copy it somewhere safe**
   - Permissions: **Read and write to any database** → **Add User**
4. **Network Access → Add IP Address**
   - Choose **Allow access from anywhere** (`0.0.0.0/0`) → **Confirm**
   - (Render's IPs change, so a fixed list would break the app. This is
     acceptable for a demo project; real companies restrict it further.)
5. **Connect → Connect your application**
   - Driver: **Node.js**, copy the string, it looks like:
     ```
     mongodb+srv://shopsphere-app:<PASSWORD>@cluster0.xxxxxx.mongodb.net/?retryWrites=true&w=majority
     ```
   - Replace `<PASSWORD>` with the password from step 3.
   - Append the database name after `.net/`:
     ```
     ...mongodb.net/shopsphere?retryWrites=true&w=majority
                                              ^^^^^^^^^^ add this
     ```
6. **Verify locally first** – paste it into your `.env`:
   ```env
   MONGODB_URI=the-string-you-just-built
   ```
   Run `npm run dev:server` → you should see:
   ```
   🗄️  MongoDB connected: shopsphere
   🌱 Sample products seeded (27)
   👑 Demo admin created: admin@shopsphere.com / admin123
   🚀 ShopSphere API on http://localhost:5000
   ```

---

## Part 2 – Put the code on GitHub

Render pulls your code from GitHub, so push it up:

```powershell
# from the project root (where .git lives)
git add .
git commit -m "Full backend: Express + MongoDB + JWT"
# create an empty repo on github.com first, then:
git remote add origin https://github.com/YOUR-NAME/shopsphere.git
git branch -M main
git push -u origin main
```

> **Never** commit `.env` – it is gitignored on purpose (real secrets
> live only on your machine and in Render's dashboard).

---

## Part 3 – Render (the app server)

1. Go to **https://render.com** → sign up with GitHub.
2. **New + → Web Service** → connect the `shopsphere` repo → **Connect**.
3. Settings:
   | Field | Value |
   |---|---|
   | Name | `shopsphere` |
   | Region | one near you (e.g. Singapore) |
   | Runtime | `Node` |
   | **Build Command** | `npm run setup && npm run build` |
   | **Start Command** | `npm start` |
4. **Environment → Add Environment Variable** (each one):

   | Key | Value |
   |---|---|
   | `MONGODB_URI` | your Atlas connection string (Part 1) |
   | `JWT_SECRET` | run `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` and paste the output |
   | `NODE_ENV` | `production` |

   (`PORT` is added by Render automatically – the server reads it.)
5. **Create Web Service** → wait for the first deploy (2–4 minutes).
6. Open the URL Render gives you: `https://shopsphere-xxxx.onrender.com`

### Verify the live site

- `https://your-app.onrender.com/api/health` → `{"ok":true}`
- Homepage loads with 27 products
- **Register** a new account → **Login** → place an **order**
- `/admin/login` → `admin@shopsphere.com` / `admin123` → dashboard shows the order

---

## Part 4 – Day-to-day workflow

```powershell
# make changes, then:
git add .
git commit -m "what changed"
git push           # Render auto-deploys in ~2 minutes
```

### Common gotchas

| Symptom | Fix |
|---|---|
| First page load takes ~60s | Free Render services **spin down** when idle – first visitor wakes them up. |
| `MONGODB_URI is not set` | You forgot the env variable in Render → Environment. |
| `Invalid email or password` on admin | Admin is created by the server on first boot – wait for the deploy log to show `👑 Demo admin created`. |
| Old site shows stale data after deploy | Hard refresh: **Ctrl+Shift+R** (browser cache). |
| `IP not allowed` from Atlas | Network Access must include `0.0.0.0/0`. |
| Deploy failed at build | Check the Render log – usually a missing env var or wrong build command. |

---

## How it all fits together

```
Browser ── fetch('/api/…') ──► Render Web Service
                                 ├── serves the built React app (static)
                                 └── Express API  ── Mongoose ──► MongoDB Atlas
                                       ▲
                        JWT checked here (middleware/auth.js)
```

- **One origin** in production: the browser never sees a second URL,
  so there is no CORS and no hardcoded `localhost`.
- The **JWT secret and database password never leave the server** –
  they live in Render's environment variables.
