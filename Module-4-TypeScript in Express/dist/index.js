import express from 'express';
import { pets } from './data/pets.js';
const PORT = 8000;
const app = express();
app.get('/', (req, res) => {
    res.json(pets);
});
app.use((req, res) => {
    res.json({ message: 'Route Not Found' });
});
app.listen(PORT, () => {
    console.log(`Listening on POST: ${PORT}`);
});
