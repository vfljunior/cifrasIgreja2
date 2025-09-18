const db = require('../database');

exports.getAll = (req, res) => {
  db.all("SELECT * FROM musicas", (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
};

exports.getById = (req, res) => {
  const id = req.params.id;
  db.get("SELECT * FROM musicas WHERE id = ?", [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: "Música não encontrada" });
      return;
    }
    res.json(row);
  });
};

exports.create = (req, res) => {
  const { titulo, artista, letra_cifra, tom, capo } = req.body;
  db.run(
    "INSERT INTO musicas (titulo, artista, letra_cifra, tom, capo) VALUES (?, ?, ?, ?, ?)",
    [titulo, artista, letra_cifra, tom, capo],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ id: this.lastID });
    }
  );
};

exports.update = (req, res) => {
  const id = req.params.id;
  const { titulo, artista, letra_cifra, tom, capo } = req.body;
  db.run(
    "UPDATE musicas SET titulo = ?, artista = ?, letra_cifra = ?, tom = ?, capo = ? WHERE id = ?",
    [titulo, artista, letra_cifra, tom, capo, id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ changes: this.changes });
    }
  );
};

exports.delete = (req, res) => {
  const id = req.params.id;
  db.run("DELETE FROM musicas WHERE id = ?", [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ deleted: this.changes });
  });
};

exports.incrementView = (req, res) => {
  const id = req.params.id;
  db.run("UPDATE musicas SET visualizacoes = visualizacoes + 1 WHERE id = ?", [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ updated: this.changes });
  });
};

exports.getFavorites = (req, res) => {
  // Exemplo: obter favoritos de um usuário (aqui não temos autenticação, então vamos supor um usuário fixo)
  const usuario_id = 1;
  db.all("SELECT m.* FROM musicas m JOIN favoritos f ON m.id = f.musica_id WHERE f.usuario_id = ?", [usuario_id], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
};

exports.addFavorite = (req, res) => {
  const usuario_id = 1;
  const { musica_id } = req.body;
  db.run(
    "INSERT INTO favoritos (usuario_id, musica_id) VALUES (?, ?)",
    [usuario_id, musica_id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ id: this.lastID });
    }
  );
};

exports.removeFavorite = (req, res) => {
  const id = req.params.id;
  db.run("DELETE FROM favoritos WHERE id = ?", [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ deleted: this.changes });
  });
};