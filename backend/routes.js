const express = require('express');
const router = express.Router();
const musicController = require('./controllers/musicController');

// Rotas para músicas
router.get('/musicas', musicController.getAll);
router.get('/musicas/:id', musicController.getById);
router.post('/musicas', musicController.create);
router.put('/musicas/:id', musicController.update);
router.delete('/musicas/:id', musicController.delete);
router.patch('/musicas/:id/increment-view', musicController.incrementView);

// Rotas para favoritos
router.get('/favoritos', musicController.getFavorites);
router.post('/favoritos', musicController.addFavorite);
router.delete('/favoritos/:id', musicController.removeFavorite);

module.exports = router;