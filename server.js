const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Initialize SQLite database
const db = new sqlite3.Database('./registration.db', (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database');
        createTable();
    }
});

// Create users table if it doesn't exist
function createTable() {
    const createTableSQL = `
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            gender TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            country TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `;
    
    db.run(createTableSQL, (err) => {
        if (err) {
            console.error('Error creating table:', err.message);
        } else {
            console.log('Users table ready');
        }
    });
}

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Registration endpoint
app.post('/register', (req, res) => {
    const { name, gender, email, country } = req.body;
    
    // Validation
    if (!name || !gender || !email || !country) {
        return res.status(400).json({ 
            error: 'All fields are required' 
        });
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ 
            error: 'Please enter a valid email address' 
        });
    }
    
    // Insert user into database
    const insertSQL = `
        INSERT INTO users (name, gender, email, country)
        VALUES (?, ?, ?, ?)
    `;
    
    db.run(insertSQL, [name, gender, email, country], function(err) {
        if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
                return res.status(400).json({ 
                    error: 'Email address is already registered' 
                });
            } else {
                console.error('Database error:', err.message);
                return res.status(500).json({ 
                    error: 'Registration failed. Please try again.' 
                });
            }
        }
        
        res.status(201).json({ 
            message: 'Registration successful!',
            userId: this.lastID 
        });
    });
});

// Get all users endpoint (for testing)
app.get('/users', (req, res) => {
    const selectSQL = 'SELECT id, name, gender, email, country, created_at FROM users ORDER BY created_at DESC';
    
    db.all(selectSQL, [], (err, rows) => {
        if (err) {
            console.error('Database error:', err.message);
            return res.status(500).json({ 
                error: 'Failed to fetch users' 
            });
        }
        
        res.json({ users: rows });
    });
});

// Get user by ID endpoint
app.get('/users/:id', (req, res) => {
    const userId = req.params.id;
    const selectSQL = 'SELECT id, name, gender, email, country, created_at FROM users WHERE id = ?';
    
    db.get(selectSQL, [userId], (err, row) => {
        if (err) {
            console.error('Database error:', err.message);
            return res.status(500).json({ 
                error: 'Failed to fetch user' 
            });
        }
        
        if (!row) {
            return res.status(404).json({ 
                error: 'User not found' 
            });
        }
        
        res.json({ user: row });
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        error: 'Something went wrong!' 
    });
});

// Handle 404
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Route not found' 
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Database file: registration.db');
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\nShutting down server...');
    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err.message);
        } else {
            console.log('Database connection closed');
        }
        process.exit(0);
    });
});