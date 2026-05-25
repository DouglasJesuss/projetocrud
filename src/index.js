require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

sequelize.sync({ alter: true }).then(() => {
  console.log('Banco sincronizado!');
  app.listen(process.env.PORT || 4000, () => console.log('Backend rodando na porta 4000'));
}).catch(console.error);