// routes/genre.js
import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();


// Permet d'afficher la liste des genres
router.get('/', async (req, res) => {
  try {
    // Permet de trouver tous les genres depuis la BD
    const genres = await prisma.genre.findMany(); 
    res.render('genres/index', { genres }); 
  } catch (error) {
    console.error('Erreur lors de la récupération des genres :', error);
    res.status(500).send('Erreur du serveur.');
  }
});

// Permet d'afficher les jeux liés à un genre 
router.get('/:id/jeux', async (req, res) => {
  const genreId = parseInt(req.params.id);   // Récupère l'ID du genre depuis les paramètres de l'URL
  try {
    const genre = await prisma.genre.findUnique({ // Recherche le genre correspondant à l'ID
      where: { id: genreId },
      include: { jeux: true }, 
    });
    if (!genre) {
      return res.status(404).send('Genre non trouvé');
    }
    res.render('genres/jeux', { genre }); 
  } catch (error) {
    console.error('Erreur lors de la récupération des jeux pour ce genre :', error);
    res.status(500).send('Erreur du serveur.');
  }
});

export default router;