const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "academia_nova"
});

db.connect(err => {
  if (err) {
    console.log("Error DB:", err);
  } else {
    console.log("✔ DB conectada");
  }
});

module.exports = db;