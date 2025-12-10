// 1️⃣ Charger le secret dès le début
import fs from "fs";
import path from "path";
import express from "express";
import hbs from "hbs";
import { engine } from "express-handlebars";
import { PrismaClient } from "@prisma/client";

// Importation des routeurs
import genreRouter from './routers/genre.js';
import jeuxRouter from './routers/jeux.js';
import editeurRouter from './routers/editeur.js';

// Charger le secret
let JWT_SECRET = "defaultSecret";
try {
  JWT_SECRET = fs.readFileSync(process.env.JWT_SECRET_FILE, "utf8").trim();
  console.log("JWT_SECRET chargé depuis Docker secret");
} catch (e) {
  console.warn("Impossible de lire JWT_SECRET, valeur par défaut utilisée");
}
global.JWT_SECRET = JWT_SECRET;

let DB_PASSWORD = "defaultPass";
try {
  DB_PASSWORD = fs.readFileSync(process.env.DB_PASSWORD_FILE, "utf8").trim();
  console.log("DB_PASSWORD chargé depuis Docker secret");
} catch (e) {
  console.warn("Impossible de lire DB_PASSWORD, valeur par défaut utilisée");
}

global.DB_PASSWORD = DB_PASSWORD;


// Initialisation de l'application
const app = express();
const prisma = new PrismaClient();

// Configuration Handlebars
const hbsEngine = engine({
  extname: '.hbs',
  layoutsDir: path.join(process.cwd(), 'views/layouts'),
  partialsDir: path.join(process.cwd(), 'views/partials'),
  defaultLayout: 'main',
  helpers: {
    ifEquals: (arg1, arg2, options) => (arg1 === arg2 ? options.fn(this) : options.inverse(this)),
    formatDate: (date) => {
      const d = new Date(date);
      const year = d.getFullYear();
      const month = (d.getMonth() + 1).toString().padStart(2, '0');
      const day = d.getDate().toString().padStart(2, '0');
      return `${year}-${month}-${day}`;
    },
    eq: (a, b) => a === b
  }
});

// Fichiers statiques
app.use(express.static(path.join(process.cwd(), 'public')));

// Configuration du moteur
app.engine('hbs', hbsEngine);
app.set('view engine', 'hbs');
app.set('views', path.join(process.cwd(), 'views'));
hbs.registerPartials(path.join(process.cwd(), 'views', 'partials'));

// Parser form data
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/genres', genreRouter);
app.use('/jeux', jeuxRouter);
app.use('/editeurs', editeurRouter);

app.get('/', async (req, res) => {
  try {
    const jeuxMisEnAvant = await prisma.jeu.findMany({
      where: { misEnAvant: true },
      orderBy: { titre: 'asc' }
    });
    res.render('index', { jeuxMisEnAvant });
  } catch (error) {
    console.error("Erreur lors de la récupération des jeux mis en avant :", error);
    res.status(500).send("Erreur interne du serveur.");
  }
});

// Démarrage du serveur
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
