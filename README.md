# Registration Form Application

A simple web application with a registration form that saves user data to SQLite database.

## Features

- **Registration Form** with the following fields:
  - Full Name (required)
  - Gender (dropdown selection)
  - Email Address (required, validated)
  - Country (dropdown selection with multiple options)

- **SQLite Database** integration
  - Stores all registration data
  - Prevents duplicate email registrations
  - Automatic timestamps for registrations

- **Modern Responsive Design**
  - Clean, professional interface
  - Mobile-friendly responsive design
  - Real-time form validation
  - Success/error messaging

## Project Structure

```
basicweb/
├── server.js              # Express.js server with SQLite integration
├── package.json           # Project dependencies
├── registration.db        # SQLite database file (auto-created)
├── public/
│   ├── index.html         # Registration form HTML
│   └── styles.css         # CSS styling
└── README.md             # This file
```

## Installation & Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start the Server**:
   ```bash
   node server.js
   ```
   or
   ```bash
   npm start
   ```

3. **Access the Application**:
   Open your browser and go to: `http://localhost:3000`

## API Endpoints

- `GET /` - Serves the registration form
- `POST /register` - Handles form submissions
- `GET /users` - Returns all registered users (for testing)
- `GET /users/:id` - Returns specific user by ID

## Database Schema

The `users` table contains:
- `id` - Auto-incrementing primary key
- `name` - User's full name
- `gender` - Selected gender
- `email` - Email address (unique)
- `country` - Selected country
- `created_at` - Registration timestamp

## Usage

1. Fill out all required fields in the form
2. Select gender from dropdown
3. Enter a valid email address
4. Select country from dropdown
5. Click "Register" button
6. Success/error message will appear

## Features Implemented

✅ Complete registration form with validation  
✅ SQLite database integration  
✅ Duplicate email prevention  
✅ Responsive design  
✅ Real-time form validation  
✅ AJAX form submission  
✅ Success/error messaging  
✅ Professional UI/UX design  

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Styling**: Modern CSS with gradients and animations
- **Validation**: Both client-side and server-side validation

## Notes

- The SQLite database file (`registration.db`) will be created automatically when you first run the server
- Email addresses must be unique - duplicate registrations will be rejected
- All form fields are required
- The application includes both frontend and backend validation for security