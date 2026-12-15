import express from 'express';

import { authenticate } from '../middleware/authenticate.js';
import { authorizeModification } from '../middleware/authorize.js';

import { addMovie, deleteMovie, getWatchlist, updateMovie } from '../utils/db.js';

const router = express.Router();

router.use(authenticate);

router.get('/:userId', (req, res) => {
  const userId = Number.parseInt(req.params.userId);
  const watchlist = getWatchlist(userId);

  return res.status(200).json(watchlist);
});

router.post('/:userId/movies', authorizeModification, (req, res) => {
  const userId = Number.parseInt(req.params.userId);

  addMovie(userId, req.body);

  res.status(201).json({
    message: 'Movie successfully created',
  });
});

router.put('/:userId/movies/:movieId', authorizeModification, (req, res) => {
  const userId = Number.parseInt(req.params.userId);
  const movieId = Number.parseInt(req.params.movieId);

  const movie = updateMovie(userId, movieId, req.body);
  console.log('Updated movie:', movie);

  res.status(200).json({
    message: 'Movie successfully updated',
  });
});

router.delete('/:userId/movies/:movieId', authorizeModification, (req, res) => {
  const userId = Number.parseInt(req.params.userId);
  const movieId = Number.parseInt(req.params.movieId);

  const movie = deleteMovie(userId, movieId);
  console.log('Deleted movie:', movie);
  
  res.status(200).json({
    message: 'Movie successfully deleted',
  });
});

export default router;
