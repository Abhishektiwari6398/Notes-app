# Backend README

// filepath: e:\Desktop\Nodejs2025\Authentication\Backend\README.md

# Authentication Backend

This is a Node.js backend for an authentication and notes management system. It provides RESTful APIs for user registration, login, JWT authentication, Google OAuth, OTP verification, and CRUD operations for notes.

## Features

- User registration and login (JWT-based)
- Google OAuth 2.0 authentication
- OTP verification for sensitive actions
- Password hashing with bcrypt
- Avatar upload via Cloudinary
- Notes CRUD (Create, Read, Update, Delete)
- Pagination, filtering, and sorting for notes
- Error handling and validation
- Session management (express-session)
- Environment configuration via `.env`
- MongoDB database integration (Mongoose)

## Folder Structure

```
.env
app.js
index.js
package.json
public/
src/
  config/
    db.js
  controllers/
    authController.js
    notesController.js
  middlewares/
    authMiddlewares.js
    multerMiddlewares.js
  models/
    user.model.js
    notes.model.js
    otp.model.js
  routes/
    authRoutes.js
    notesRoutes.js
  utils/
    ApiError.js
    ApiResponse.js
    FileUpload.js
```

## How to Build & Run

1. **Install dependencies:**
   ```sh
   npm install
   ```

2. **Configure environment:**
   - Copy `.env.example` to `.env` and fill in your secrets (MongoDB URL, JWT secrets, Cloudinary, etc.).

3. **Start MongoDB:**
   - Make sure your MongoDB instance is running and accessible.

4. **Run the server:**
   ```sh
   node index.js
   ```
   The server will start on the port specified in `.env` (default: 8000).

## API Endpoints

- `/api/v1/users/register` - Register a new user
- `/api/v1/users/login` - Login and get JWT tokens
- `/api/v1/users/logout` - Logout user
- `/api/v1/users/current-user` - Get current user info (JWT required)
- `/api/v1/users/change-password` - Change password
- `/api/v1/notes/create-notes` - Create a new note
- `/api/v1/notes/getNotes` - Get notes (with pagination/filtering)
- `/api/v1/notes/:id` - Get note by ID
- `/api/v1/notes/update-notes/:id` - Update note
- `/api/v1/notes/delete-notes/:id` - Delete note

## Technologies Used

- Node.js
- Express.js
- MongoDB & Mongoose
- JWT (jsonwebtoken)
- bcrypt
- multer (file uploads)
- Cloudinary (image hosting)
- dotenv
- cors
- express-session

## Code Explanation

- **app.js**: Sets up Express, middleware (CORS, JSON parsing, static files, cookies), and routes.
- **index.js**: Loads environment, connects to MongoDB, starts the server.
- **controllers/**: Business logic for authentication and notes.
- **models/**: Mongoose schemas for User, Note, OTP.
- **middlewares/**: JWT verification, file upload handling.
- **utils/**: Custom error and response classes, Cloudinary helpers.

## License

MIT
