import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
  res.send('Mi portafolio está en construcción');
});

router.get('/contacto', (req, res) => {
  res.send('Página de contacto');
});

export default router;