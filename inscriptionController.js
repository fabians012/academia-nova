const User = require("../models/userModel");

exports.login = (req, res) => {
  const { username, password } = req.body;

  User.login(username, password, (err, result) => {
    if (err) return res.json({ success: false });

    if (result.length > 0) {
      const user = result[0];

      res.json({
        success: true,
        user: {
          id: user.id,
          username: user.username,
          role: user.role
        }
      });
    } else {
      res.json({ success: false });
    }
  });
};

exports.register = (req, res) => {
  const { username, password } = req.body;

  const data = {
    username,
    password,
    role: "user"
  };

  User.create(data, (err) => {
    if (err) return res.json({ success: false });

    res.json({ success: true });
  });
};