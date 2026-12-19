# ShopSphere – Learning Log

> Rule of this project: **I understand it or I don't build it.**
> Nothing is marked "complete" unless it has been implemented AND tested.

## How we work (mentor loop)

1. Mentor explains the concept (the *why*).
2. Learner gets a **small task** and attempts it alone.
3. Learner pastes code back → mentor reviews, points out mistakes.
4. Hints first; complete solution only if truly stuck (then re-typed, not pasted blindly).
5. Interview-style questions after every major feature.
6. Never rewrite the whole project to fix one small bug.

> **Current mode note:** on 18 Dec 2026 the learner asked the mentor to build
> the full storefront frontend in one pass (build mode). All items below
> marked "Mentor" were written by the mentor — the learner still owes a
> walkthrough of each one before it counts as understood.

---

## Ownership tracker

| # | Feature / file | Who wrote it | Status | Notes |
|---|----------------|--------------|--------|-------|
| 1 | Project scaffold (Vite, Tailwind config, index.html, main.jsx) | Mentor | ✅ Built & tested | Learner must be able to explain each file |
| 2 | Brand shell: `App.jsx`, `Logo`, `Navbar`, `Hero`, `Footer`, `index.css` theme | Mentor | ✅ Built & tested | Navbar later rewritten (router, cart badge, mobile menu) |
| 3 | `SectionHeading`, `Rating`, `ProductImage`, `Spinner`, `Pagination`, `ProductCard` | Mentor | ✅ Built & tested | Task 1 (learner writes SectionHeading) superseded by build mode — **re-assignable on request** |
| 4 | Sample data `src/data/products.js` (27 products, 6 categories) | Mentor | ✅ Built & tested | |
| 5 | Contexts: Products, Cart, Auth, Orders + safe localStorage | Mentor | ✅ Built & tested | Learner should explain why Context beats prop drilling |
| 6 | Router: all routes, `RequireAuth` guard, ScrollToTop, AdminFooterGate | Mentor | ✅ Built & tested | |
| 7 | Homepage sections (Categories, Best Sellers, Deals, Featured) | Mentor | ✅ Built & tested | |
| 8 | Catalogue: search, filter, sort, pagination (URL-driven) | Mentor | ✅ Built & tested | |
| 9 | Product detail + related products | Mentor | ✅ Built & tested | |
| 10 | Cart (persistent), checkout, order confirmation, order history/detail | Mentor | ✅ Built & tested | |
| 11 | Auth pages: login, register, profile (demo, localStorage) | Mentor | ✅ Built & tested | Real JWT + bcrypt still pending (Step 11) |
| 12 | Admin: layout+guard, login, dashboard, product CRUD, order status, customers | Mentor | ✅ Built & tested | Not linked from public navbar (per spec) |
| 13 | Retailer portal (Sell on ShopSphere) | — | ⬜ Not started | Phase 2 |
| 14 | Backend (Express) + MongoDB Atlas + Mongoose models | Mentor | ✅ Built & tested | Server auto-seeds 27 products + demo admin |
| 15 | Fetch API wiring (replace sample data with live API) | Mentor | ✅ Built & tested | One helper: `client/src/utils/api.js` |
| 16 | JWT + bcrypt real authentication | Mentor | ✅ Built & tested | 401/403/ownership verified by E2E tests |
| 17 | Render deployment (static site + web service) | — | ⚠️ Guide ready (DEPLOY.md) | Awaiting Atlas account + Render deploy |

---

## Concepts checklist (honest self-assessment)

- [ ] Can explain what a React component is, in my own words
- [ ] Can explain props and write a component that uses them
- [ ] Can explain what `useState` does and when to use it
- [ ] Can explain what `useEffect` does and when to use it
- [ ] Can explain `.map()` and why keys are needed
- [ ] Can explain why we used Context instead of prop drilling
- [ ] Can explain how the cart survives a page refresh
- [ ] Can explain how search/filter/sort state lives in the URL
- [ ] Can explain how frontend ↔ backend communicate (fetch + JSON)
- [ ] Can explain REST API design (GET/POST/PUT/DELETE)
- [ ] Can explain how JWT authentication works
- [ ] Can explain how to protect an admin route (client AND server)
- [ ] Can debug a red error in the browser Console myself

---

## Bugs I fixed myself

| Date | Error message | How I found it | How I fixed it |
|------|---------------|----------------|----------------|
|      |               |                |                |

---

## Interview practice (my own words, not copied)

| Feature completed | Question | My answer quality (✅ / ⚠️ / ❌) |
|-------------------|----------|-------------------------------|
| Storefront build | How does search functionality work? (hint: URL) | |
| Storefront build | Why does the cart survive refresh? | |
| Storefront build | How is the /admin route protected? | |
| Storefront build | What happens when a customer clicks "Add to cart"? | |
| Feature batch | How does the mic button turn speech into a search query? | |
| Feature batch | Why does the wishlist heart still show after a refresh? | |
| Feature batch | Why is size required before add-to-cart, and where does it travel? | |
| Feature batch | Why does the detail page pass `src` to ProductImage but cards don't? | |
| Backend | How does the server know WHICH user placed an order? | |
| Backend | React redirects non-admins away from /admin – is that real security? Why? | |
| Backend | What is the difference between a 401 and a 403 response? | |
| Backend | Why does the server generate the order id and status instead of trusting the client? | |

---

## Incomplete / known gaps

- **Demo-only auth**: passwords stored in plain text in localStorage; real bcrypt + JWT on the server (Step 11)
- **Demo-only orders**: no server validation yet; same for product CRUD
- **Retailer portal**: not built yet
- **Fetch API**: all data reads are local sample data until Step 10
- Navbar "Sell on ShopSphere" link points home until retailer portal exists
- Footer "Company/Help" links are placeholders (`/`)
