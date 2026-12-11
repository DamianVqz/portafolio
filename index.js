import express from 'express';
import rutas from './rutas.js';

const app = express();

app.use(express.static('public'));
app.use('/', rutas);

app.listen(3000, () => {
  console.log('Servidor listo en http://localhost:3000');
});