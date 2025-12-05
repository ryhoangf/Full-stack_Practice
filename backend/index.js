const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const Student = require('./Student');

const app = express();
const PORT = 5000;

// Kết nối MongoDB
mongoose.connect('mongodb://localhost:27017/student_db')
  .then(() => console.log("Đã kết nối MongoDB thành công"))
  .catch(err => console.error("Lỗi kết nối MongoDB:", err));

// Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({ message: 'Chào mừng đến với API Server!' });
});

// API: GET danh sách học sinh
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// API: GET một học sinh
app.get('/api/students/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// API: POST thêm học sinh mới
app.post('/api/students', async (req, res) => {
  try {
    console.log('Dữ liệu nhận được:', req.body);
    const newStudent = await Student.create(req.body);
    console.log('Học sinh đã được tạo:', newStudent);
    res.status(201).json(newStudent);
  } catch (e) {
    console.error('Lỗi khi tạo học sinh:', e.message);
    res.status(400).json({ error: e.message });
  }
});

// API: PUT cập nhật học sinh
app.put('/api/students/:id', async (req, res) => {
  try {
    console.log('Cập nhật học sinh ID:', req.params.id);
    console.log('Dữ liệu cập nhật:', req.body);
    const updatedStu = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedStu) {
      return res.status(404).json({ error: "Student not found" });
    }
    console.log('Học sinh đã được cập nhật:', updatedStu);
    res.json(updatedStu);
  } catch (err) {
    console.error('Lỗi khi cập nhật học sinh:', err.message);
    res.status(400).json({ error: err.message });
  }
});

// API: DELETE xóa học sinh
app.delete('/api/students/:id', async (req, res) => {
  try {
    const id = req.params.id;
    console.log('Xóa học sinh ID:', id);
    const deleted = await Student.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Student not found" });
    }
    console.log('Đã xóa học sinh:', deleted);
    res.json({ message: "Đã xóa học sinh", id: deleted._id });
  } catch (err) {
    console.error('Lỗi khi xóa học sinh:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Khởi động server
app.listen(PORT, () => {
  console.log(`Server đang chạy trên cổng ${PORT}`);
});
