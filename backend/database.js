const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database/database.sqlite', (err) => {
  if (err) {
    console.error('Erro ao conectar ao banco de dados:', err);
  } else {
    console.log('Conectado ao banco de dados SQLite.');
    db.run(`CREATE TABLE IF NOT EXISTS musicas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      artista TEXT,
      letra_cifra TEXT NOT NULL,
      tom TEXT,
      capo INTEGER,
      visualizacoes INTEGER DEFAULT 0
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS favoritos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER,
      musica_id INTEGER,
      FOREIGN KEY(musica_id) REFERENCES musicas(id)
    )`);
  }
});

module.exports = db;