# Frontend README

// filepath: e:\Desktop\Nodejs2025\Authentication\Frontend\README.md

# Authentication Frontend

This is a React frontend for the authentication and notes management system. It provides a modern UI for user registration, login, profile management, password change, and CRUD operations for notes.

## Features

- User registration with avatar upload
- Login/logout with JWT
- Protected routes (dashboard, profile, change password)
- Notes CRUD (create, edit, delete)
- Filtering, searching, and pagination for notes
- Responsive design (Tailwind CSS)
- Error and success notifications
- Loader and UI feedback

## Folder Structure

```
public/
  index.html
src/
  App.jsx
  main.jsx
  index.css
  App.css
  components/
    Navbar.jsx
    Loader.jsx
    NoteCard.jsx
    NoteModal.jsx
    ProtectedRoute.jsx
    FilterBar.jsx
  context/
    AuthContext.jsx
  pages/
    Signup.jsx
    Login.jsx
    Dashboard.jsx
    Profile.jsx
    ChangePassword.jsx
  services/
    authService.js
    notesService.js
  utils/
    api.js
    constants.js
    helpers.js
```

## How to Build & Run

1. **Install dependencies:**
   ```sh
   npm install
   ```

2. **Start the development server:**
   ```sh
   npm run dev
   ```
   The app will run on [http://localhost:5173](http://localhost:5173).

3. **Build for production:**
   ```sh
   npm run build
   ```
   The production build will be in the `dist` folder.

## Technologies Used

- React (with hooks and context)
- React Router
- Axios (API calls)
- Tailwind CSS (styling)
- Lucide React (icons)
- Vite (build tool)

## Code Explanation

- **App.jsx**: Sets up routes and authentication context.
- **context/AuthContext.jsx**: Manages user authentication state and provides login/register/logout functions.
- **services/**: API calls to backend for authentication and notes.
- **components/**: Reusable UI components (Navbar, Loader, NoteCard, NoteModal, etc.).
- **pages/**: Main screens (Signup, Login, Dashboard, Profile, ChangePassword).
- **utils/**: API configuration, constants, helper functions.

## Connecting to Backend

- The frontend expects the backend to run at `http://localhost:8000/api/v1`.
- Update `API_BASE_URL` in [`src/utils/constants.js`](src/utils/constants.js) if your backend runs on a different port.

## License

MIT
