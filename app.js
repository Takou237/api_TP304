const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware pour parser le JSON
app.use(bodyParser.json());

// Simulation d'une base de données
let accounts = [];

/**
 * 1. Créer un compte
 * Méthode: POST
 * URL: /accounts
 */
app.post('/accounts', (req, res) => {
    const { name, email, password } = req.body;

    // Vérification simple des données
    if (!name || !email || !password) {
        return res.status(400).json({ message: "Veuillez remplir tous les champs." });
    }

    const newAccount = {
        id: accounts.length + 1,
        name,
        email,
        createdAt: new Date()
    };

    accounts.push(newAccount);
    res.status(201).json({ message: "Compte créé avec succès !", account: newAccount });
});

/**
 * 2. Obtenir la liste des comptes
 * Méthode: GET
 * URL: /accounts
 */
app.get('/accounts', (req, res) => {
    res.status(200).json(accounts);
});

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});