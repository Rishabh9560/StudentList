const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'your_jwt_secret_key_12345';
const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// JWT Authentication Middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
}

// Signup 
app.post('/signup', (req, res) => {
  console.log('Signup attempt:', req.body);
  const { fullname, email, password } = req.body;

  if (!fullname || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  const query = `INSERT INTO users (fullname, email, password) VALUES (?, ?, ?)`;

  db.run(query, [fullname, email, password], function(err) {
    if (err) {
      if (err.message.includes('UNIQUE')) {
        return res.status(400).json({ error: 'Email already registered' });
      }
      return res.status(400).json({ error: err.message });
    }
    res.status(201).json({
      id: this.lastID,
      message: 'User registered successfully'
    });
  });
});

// Login 
app.post('/login', (req, res) => {
  console.log('Login attempt:', req.body.email);
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const query = 'SELECT * FROM users WHERE email = ? AND password = ?';

  db.get(query, [email, password], (err, user) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Internal server error' });
    }
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    console.log('Login successful for:', user.fullname);
    res.json({
      message: 'Login successful',
      token: token,
      user: {
        id: user.id,
        fullname: user.fullname,
        email: user.email
      }
    });
  });
});

// Create student
app.post('/students', authenticateToken, (req, res) => {
  console.log('Creating student:', req.body);
  const { name, age, email, address } = req.body;

  if (!name || !age || !email || !address) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const query = `INSERT INTO students (name, age, email, address) VALUES (?, ?, ?, ?)`;

  db.run(query, [name, age, email, address], function(err) {
    if (err) {
      console.error('Database error:', err);
      return res.status(400).json({ error: err.message });
    }
    console.log('Student created with ID:', this.lastID);
    res.status(201).json({
      id: this.lastID,
      message: 'Student created successfully',
      student: { id: this.lastID, name, age, email, address }
    });
  });
});


app.get('/students', authenticateToken, (req, res) => {
  const searchQuery = req.query.search;

  let query = 'SELECT * FROM students';
  let params = [];

  if (searchQuery) {
    query += ' WHERE name LIKE ? OR email LIKE ?';
    params = [`%${searchQuery}%`, `%${searchQuery}%`];
  }

  db.all(query, params, (err, rows) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: err.message });
    }
    console.log('Fetched students:', rows.length);
    res.json(rows);
  });
});

app.get('/students/:id', authenticateToken, (req, res) => {
  const { id } = req.params;

  db.get('SELECT * FROM students WHERE id = ?', [id], (err, row) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(row);
  });
});

app.put('/students/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { name, age, email, address } = req.body;

  const query = `UPDATE students SET name = ?, age = ?, email = ?, address = ? WHERE id = ?`;

  db.run(query, [name, age, email, address, id], function(err) {
    if (err) {
      console.error('Database error:', err);
      return res.status(400).json({ error: err.message });
    }
    res.json({ message: 'Student updated successfully' });
  });
});



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
