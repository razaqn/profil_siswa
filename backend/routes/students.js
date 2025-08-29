const express = require('express');
const router = express.Router();
const pool = require('../db/connection');
const multer = require('multer');
const path = require('path');
const fs = require('fs');


// Konfigurasi multer untuk upload ke uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // folder uploads di backend
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    // Hanya terima file gambar
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('File harus berupa gambar!'), false);
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024 // Maksimal 5MB
  }
});



// GET all students by class
router.get('/:kelas', async (req, res) => {
  try {
    const { kelas } = req.params;
    const [rows] = await pool.query("SELECT * FROM students WHERE kelas = ?", [kelas]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// // GET all students by class
// router.get('/:kelas', async (req, res) => {
//   try {
//     const { kelas } = req.params;
//     const [rows] = await pool.query("SELECT * FROM students WHERE kelas = ?", [kelas]);
//     res.json(rows);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });


// GET single student
router.get('/detail/:id', async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM students WHERE id = ?", [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE new student
router.post('/', async (req, res) => {
  try {
    const { nama, tanggal_lahir, prestasi, hobi, foto, kelas } = req.body;
    await pool.query(
      "INSERT INTO students (nama, tanggal_lahir, prestasi, hobi, foto, kelas) VALUES (?, ?, ?, ?, ?, ?)",
      [nama, tanggal_lahir, prestasi, hobi, foto, kelas]
    );
    res.json({ message: "Student added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE student
router.put('/:id', async (req, res) => {
  try {
    const { nama, tanggal_lahir, prestasi, hobi, foto, kelas } = req.body;
    console.log('UPDATE request data:', { nama, tanggal_lahir, prestasi, hobi, foto, kelas, id: req.params.id });
    
    // Get current student data to check for old photo
    const [currentData] = await pool.query("SELECT foto FROM students WHERE id=?", [req.params.id]);
    
    // If there's a new photo and an old photo exists, delete the old photo
    if (foto && currentData.length > 0 && currentData[0].foto && currentData[0].foto !== foto) {
      const oldFotoUrl = currentData[0].foto;
      const oldFileName = oldFotoUrl.split('/').pop();
      const oldFilePath = path.join('uploads', oldFileName);
      
      // Delete the old image file if it exists
      if (fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath);
        console.log('Old file deleted:', oldFilePath);
      }
    }
    
    const result = await pool.query(
      "UPDATE students SET nama=?, tanggal_lahir=?, prestasi=?, hobi=?, foto=?, kelas=? WHERE id=?",
      [nama, tanggal_lahir, prestasi, hobi, foto, kelas, req.params.id]
    );
    
    console.log('UPDATE result:', result);
    res.json({ message: "Student updated successfully" });
  } catch (err) {
    console.error('UPDATE error:', err);
    res.status(500).json({ error: err.message });
  }
});

// UPLOAD foto siswa
router.post('/upload-foto', upload.single('foto'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Tidak ada file yang diupload' });
    }
    
    const fileName = req.file.filename;
    const filePath = `/uploads/${fileName}`;
    
    res.json({ 
      message: 'File berhasil diupload',
      fileName: fileName,
      filePath: filePath
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE student
router.delete('/:id', async (req, res) => {
  try {
    // Get student data first to get the photo filename
    const [rows] = await pool.query("SELECT foto FROM students WHERE id=?", [req.params.id]);
    
    if (rows.length > 0 && rows[0].foto) {
      // Extract filename from URL (e.g., "http://localhost:5000/uploads/filename.jpg" -> "filename.jpg")
      const fotoUrl = rows[0].foto;
      const fileName = fotoUrl.split('/').pop();
      const filePath = path.join('uploads', fileName);
      
      // Delete the image file if it exists
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        console.log('File deleted:', filePath);
      }
    }
    
    // Delete student data from database
    await pool.query("DELETE FROM students WHERE id=?", [req.params.id]);
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    console.error('DELETE error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
