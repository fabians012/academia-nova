const db = require("../config/db");

exports.login = (username, password, cb) => {
  db.query(
    "SELECT * FROM users WHERE username=? AND password=?",
    [username, password],
    cb
  );
};

exports.create = (data, cb) => {
  db.query("INSERT INTO users SET ?", data, cb);
};