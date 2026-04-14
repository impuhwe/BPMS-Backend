## Plan: Build BPMS React Frontend

TL;DR - Create a minimal Vite+React frontend for the Bus Parking Management System using Tailwind, React Router, and Axios. Add auth/login support because the backend requires JWT authorization. Keep the UI simple, functional, and aligned to the existing backend API contract.

Steps
1. Add Tailwind CSS support and frontend proxy.
   - Install Tailwind CSS dependencies in `frontend-project/package.json`.
   - Configure `vite.config.js` proxy for `/api` to `http://localhost:3000`.
   - Add `tailwind.config.js` and `postcss.config.js`.
   - Update `src/index.css` to include Tailwind base/components/utilities and simple theme variables.

2. Implement centralized API service.
   - Create `frontend-project/src/services/api.js` or update `frontend-project/src/api.js`.
   - Use Axios with baseURL `/api`.
   - Add request interceptor to attach `Authorization: Bearer <token>` from localStorage.
   - Add helper methods for login, owners, buses, parking spaces, parking records, payments.

3. Implement auth context and protected routing.
   - Add logic in `frontend-project/src/context/AuthContext.jsx` to manage user, token, login, logout.
   - Store token in `localStorage` and restore on reload.
   - Use React Router in `frontend-project/src/App.jsx` to route `/login` and protected app pages.
   - Redirect unauthenticated users to `/login`.

4. Build the layout components.
   - Implement `src/components/NavBar.jsx` with title and logout button.
   - Implement `src/components/SideBar.jsx` with links for Dashboard, Parking Spaces, Owners, Buses, Parking Records, Payments, Reports.
   - Keep layout responsive and minimal.

5. Implement pages and API integration.
   - `src/pages/Login.jsx`: username/password form, login flow, error handling.
   - `src/pages/Dashboard.jsx`: fetch parking spaces, parking records, payments; show total spaces, occupied spaces, available spaces, and today's income from payments.
   - `src/pages/ParkingSpaces.jsx`: list spaces, add new space form, status badges.
   - `src/pages/Owners.jsx`: list owners, add owner form.
   - `src/pages/Buses.jsx`: list buses, add bus form; optionally support owner selection if available from backend.
   - `src/pages/ParkingRecords.jsx`: assign bus to space, input duration, calculate total amount, display pending/paid status, and list records.
   - `src/pages/Payments.jsx`: record payment for a parking record, list payment history.
   - `src/pages/Reports.jsx`: compute and display daily income and simple summary from payment history.

6. Add UI states and validation.
   - Add loading state for each page fetch.
   - Add error and empty states for empty lists.
   - Use controlled components in forms and simple client-side input validation.

7. Verify integration and behavior.
   - Ensure API requests go to `/api/*` and include JWT header.
   - Confirm login route works using backend `/api/login`.
   - Confirm parking space create/list works.
   - Confirm owners, buses, parking records, payments all work.
   - Confirm dashboard counts update correctly and reports compute today's income.

Relevant files
- `backend-project/routes/api.js` - confirms routes and auth middleware.
- `frontend-project/src/App.jsx` - current app entry.
- `frontend-project/src/main.jsx` - root render.
- `frontend-project/src/api.js` - central API service placeholder.
- `frontend-project/src/context/AuthContext.jsx` - auth context placeholder.
- `frontend-project/src/components/NavBar.jsx` - navbar component.
- `frontend-project/src/components/SideBar.jsx` - sidebar component.
- `frontend-project/src/pages/*.jsx` - pages to implement.
- `frontend-project/vite.config.js` - Vite config.

Verification
1. Run `npm install` inside `frontend-project` to add Tailwind and ensure `axios`, `lucide-react`, `react-router-dom` are installed.
2. Run `npm run dev` in `frontend-project` and open the app.
3. Validate that `/login` appears and that authenticated pages are protected.
4. Use the browser to create parking spaces, owners, buses, parking records, and payments.
5. Check that dashboard totals and reports values match backend data.

Decisions
- Add login support because the backend enforces JWT auth for all API routes.
- Use Vite proxy and relative `/api` baseURL to avoid CORS issues.
- Calculate daily income in the frontend from payment history since the backend has no exposed daily report route.
- Keep UI minimal and beginner-friendly with Tailwind-based cards, tables, and simple spacing.
- Avoid any backend changes; adapt frontend to the existing API contract.

Further Considerations
1. The backend bus model has an owner schema mismatch; the frontend will support owner selection but may not reliably display owner details if the backend does not persist it.
2. If the backend is started on another port, the proxy target should be updated accordingly.
