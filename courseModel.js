const Course = require("../models/courseModel");
const db = require("../config/db");

exports.getAll = (req, res) => {
  const sql = `
    SELECT 
      c.*,
      COUNT(i.id) AS used
    FROM courses c
    LEFT JOIN inscriptions i ON i.course_id = c.id
    GROUP BY c.id
  `;

  db.query(sql, (err, results) => {
    if (err) return res.json([]);

    const data = results.map(c => {
      const used = c.used || 0;

      return {
        ...c,
        used,
        available: c.capacity - used,
        isFull: used >= c.capacity
      };
    });

    res.json(data);
  });
};

exports.getById = (req, res) => {
  const sql = `
    SELECT 
      c.*,
      COUNT(i.id) AS used
    FROM courses c
    LEFT JOIN inscriptions i ON i.course_id = c.id
    WHERE c.id = ?
    GROUP BY c.id
  `;

  db.query(sql, [req.params.id], (err, results) => {
    if (err || results.length === 0) {
      return res.json(null);
    }

    const c = results[0];
    const used = c.used || 0;

    res.json({
      ...c,
      used,
      available: c.capacity - used,
      isFull: used >= c.capacity
    });
  });
};

exports.create = (req, res) => {
  Course.create(req.body, (err) => {
    if (err) return res.json({ success: false });
    res.json({ success: true });
  });
};

exports.update = (req, res) => {
  Course.update(req.params.id, req.body, (err) => {
    if (err) return res.json({ success: false });
    res.json({ success: true });
  });
};

exports.delete = (req, res) => {
  Course.remove(req.params.id, (err) => {
    if (err) return res.json({ success: false });
    res.json({ success: true });
  });
};