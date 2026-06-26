const Inscription = require("../models/inscriptionModel");
const Course = require("../models/courseModel");
const db = require("../config/db");
const ExcelJS = require("exceljs");

function generateVoucher(user_id, course_id) {
  return `VCH-${user_id}-${course_id}-${Date.now()}`;
}

exports.create = (req, res) => {
  const { user_id, course_id } = req.body;

  Inscription.findByUserAndCourse(user_id, course_id, (err, exists) => {
    if (err) return res.json({ success: false });

    if (exists.length > 0) {
      return res.json({
        success: false,
        message: "Ya estás inscrito en este curso"
      });
    }

    const sqlCourse = `
      SELECT 
        c.*,
        COUNT(i.id) AS used
      FROM courses c
      LEFT JOIN inscriptions i ON i.course_id = c.id
      WHERE c.id = ?
      GROUP BY c.id
    `;

    db.query(sqlCourse, [course_id], (err2, courseData) => {
      if (err2 || courseData.length === 0) {
        return res.json({
          success: false,
          message: "Curso no existe"
        });
      }

      const course = courseData[0];

      if (course.used >= course.capacity) {
        return res.json({
          success: false,
          message: "Curso sin cupos disponibles"
        });
      }

      const voucher = generateVoucher(user_id, course_id);

      const data = {
        user_id,
        course_id,
        voucher_code: voucher
      };

      Inscription.create(data, (err3) => {
        if (err3) return res.json({ success: false });

        res.json({
          success: true,
          voucher,
          course_id,
          course_title: course.title
        });
      });
    });
  });
};

exports.getByCourse = (req, res) => {
  const sql = `
    SELECT i.*, u.username
    FROM inscriptions i
    LEFT JOIN users u ON u.id = i.user_id
    WHERE i.course_id = ?
  `;

  db.query(sql, [req.params.courseId], (err, data) => {
    if (err) return res.json([]);
    res.json(data);
  });
};

exports.getByUser = (req, res) => {
  const sql = `
    SELECT course_id
    FROM inscriptions
    WHERE user_id = ?
  `;

  db.query(sql, [req.params.userId], (err, data) => {
    if (err) return res.json([]);
    res.json(data);
  });
};

exports.delete = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM inscriptions WHERE id = ?", [id], (err) => {
    if (err) return res.json({ success: false });

    res.json({ success: true });
  });
};

exports.exportByCourse = (req, res) => {
  const courseId = req.params.courseId;

  const sql = `
    SELECT i.*, u.username
    FROM inscriptions i
    LEFT JOIN users u ON u.id = i.user_id
    WHERE i.course_id = ?
  `;

  db.query(sql, [courseId], async (err, data) => {
    if (err) return res.json({ success: false });

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Inscritos");

    sheet.columns = [
      { header: "Usuario", key: "username", width: 25 },
      { header: "Voucher", key: "voucher_code", width: 30 },
      { header: "Fecha", key: "inscription_date", width: 30 }
    ];

    data.forEach(d => {
      sheet.addRow({
        username: d.username,
        voucher_code: d.voucher_code,
        inscription_date: d.inscription_date
      });
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.setHeader(
      "Content-Disposition",
      `attachment; filename=inscritos-curso-${courseId}.xlsx`
    );

    await workbook.xlsx.write(res);
    res.end();
  });
};