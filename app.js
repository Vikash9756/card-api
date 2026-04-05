const express = require('express');
const app = express();

const cardRoutes = require('./routes/cardRoutes');

app.use(express.json());

// Routes
app.use('/cards', cardRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
console.log(cardRoutes);