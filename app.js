require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// EJS + static
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// Connect DB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.log('❌ MongoDB error: ', err));

// Routes
const supplierApiRoutes = require('./routes/api/supplierRoutes');
const productApiRoutes = require('./routes/api/productRoutes');
const supplierViewRoutes = require('./routes/web/supplierViews');
const productViewRoutes = require('./routes/web/productViews');

app.use('/api/suppliers', supplierApiRoutes);
app.use('/api/products', productApiRoutes);
app.use('/suppliers', supplierViewRoutes); // trang web (EJS)
app.use('/products', productViewRoutes);   // trang web (EJS)

// Home
app.get('/', (req, res) => res.redirect('/suppliers'));

// Start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
