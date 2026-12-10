const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const { AppDataSource } = require('./config/database');
const authRoutes = require('./routes/auth');
const heroRoutes = require('./routes/heroes');

const app = express();
const port = 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas
app.use('/api/auth', authRoutes);
app.use('/api/heroes', heroRoutes);

AppDataSource.initialize()
  .then(() => {
    console.log('Conectado ao SQLite');
    app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}/`);
    });
  })
  .catch(error => {
    console.error('Erro ao inicializar o SQLite:', error.message);
    process.exitCode = 1;
  });
