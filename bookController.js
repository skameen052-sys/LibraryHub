const db = require("../database/db");

exports.addBook = (req, res) => {

  const { title, author, isbn } = req.body;

  db.run(
    `INSERT INTO books(title, author, isbn)
     VALUES(?,?,?)`,
    [title, author, isbn],
    function(err) {

      if (err) {
        return res.status(400).json({
          message: "Duplicate ISBN"
        });
      }

      res.json({
        message: "Book Added"
      });
    }
  );
};

exports.getBooks = (req, res) => {

  db.all(`SELECT * FROM books`, [], (err, rows) => {

    res.json(rows);

  });
};