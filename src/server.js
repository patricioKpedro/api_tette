import express from 'express';

const app = express();

app.use(express.json());

import { usuarios } from './usuarios.js';

app.get('/', (req, res) => {
    res.json(usuarios);
});

const PORT =  3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor iniciado na porta ${PORT}`);
});
