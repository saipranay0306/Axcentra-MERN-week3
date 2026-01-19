const express = require('express');
const router = express.Router();
const { getTasks, createTask, deleteTask } = require('../controllers/taskController');
const auth = require('../middleware/authMiddleware');
const multer = require('multer');

// Configure Multer for File Uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

router.get('/', auth, getTasks);
router.post('/', auth, upload.single('image'), createTask);
router.delete('/:id', auth, deleteTask);

module.exports = router;