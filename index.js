import express from 'express';
import rutas from './rutas.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));
app.use('/', rutas);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor listo en el puerto ${PORT}`);
});