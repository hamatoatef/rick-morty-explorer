# Rick & Morty Explorer

A performant, next application with infinite scrolling, favorites, and filtering capabilities — built with modern best practices and room for future improvements.


---

## 🚀 How to Run

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**  
   Visit [http://localhost:3000](http://localhost:3000)

---


## 🚀 Features

- **Character List & Search**  
  Browse a paginated list of characters and search by name.

- **Detail Page**  
  View character details, fetched dynamically with **code splitting** for performance.

- **Favorite Toggle (Optimistic UI)**  
  Instantly toggle favorites without waiting for the server, then sync in the background.

- **Responsive UI**  
  Works seamlessly on desktop and mobile devices.

- **E2E Smoke Test**  
  Automated **happy path** test using Playwright or Cypress to ensure the core flow works after each deployment.


## 📂 Project Structure

src/
├── components/ # Reusable UI components
├── pages/ # Page components (List, Detail)
├── hooks/ # Custom React hooks
├── services/ # API calls
├── tests/ # E2E and unit tests
└── App.jsx # Root component

## 🏗️ Architecture & Trade-offs

### **URL as Source of Truth**
- **Goal:** Keep filters, search, sort, and pagination in the URL for deep linking and easy navigation.
- **Current:** State is stored in React (`useState`), which is faster to implement but loses state on direct URL visits or page reloads.
- **Next Step:** Move state to URL query params using `useRouter` and `useSearchParams`.

---

### **Infinite Scroll & Data Fetching**
- Uses **React Query’s** `useInfiniteQuery` with a custom infinite scroll hook.
- **Trade-off:** Great performance, but scroll position isn’t restored perfectly on back/forward navigation.
- **Next Step:** Store scroll position in `sessionStorage` or use a dedicated library.

---

### **Abort on Change**
- **Goal:** Cancel outdated requests if filters change quickly.
- **Current:** API client doesn’t support aborting.
- **Next Step:** Pass `AbortSignal` to fetch calls.

---

### **Empty States**
- Displays clear messages and helpful actions for:
  - No search results
  - Empty favorites list

---

### **Favorites**
- Stored locally in browser storage for **instant UI updates**.

---

## 🚀 Future Improvements

1. **Sync state to URL**  
   Enable filter/search/sort state persistence across reloads.
2. **Scroll position restore**  
   Smoothly restore scroll state on back/forward navigation.
3. **Abortable fetches**  
   Prevent race conditions when switching filters rapidly.
4. **Accessibility**  
   Add focus management and keyboard navigation.
5. **Error handling & loading states**  
   Better skeletons and fallback UI for improved perceived performance.

---

## 📚 Tech Stack

- Next.js (App Router)
- React Query
- Tailwind CSS
- TypeScript

---

## 📝 Notes

- All filtering and sorting is done client-side after fetching paginated data.
- Favorites are stored locally; not synced across devices.
- The code is modular and easy to extend for new filters or features.

---