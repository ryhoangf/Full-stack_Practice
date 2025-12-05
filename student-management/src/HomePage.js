import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function HomePage() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortAsc, setSortAsc] = useState(true);

  const fetchStudents = () => {
    axios.get('http://localhost:5000/api/students')
      .then(response => {
        console.log('Dữ liệu nhận được:', response.data);
        setStudents(response.data);
      })
      .catch(error => console.error("Lỗi khi fetch danh sách:", error));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAddStudent = (e) => {
    e.preventDefault();
    const newStu = { name, age: Number(age), class: stuClass };
    
    axios.post('http://localhost:5000/api/students', newStu)
      .then(res => {
        console.log("Đã thêm:", res.data);
        setStudents(prev => [...prev, res.data]);
        setName("");
        setAge("");
        setStuClass("");
        setMessage("Thêm học sinh thành công!");
        setTimeout(() => setMessage(""), 3000);
      })
      .catch(err => {
        console.error("Lỗi khi thêm:", err);
        setMessage("Lỗi khi thêm học sinh!");
        setTimeout(() => setMessage(""), 3000);
      });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa học sinh này?")) return;
    
    axios.delete(`http://localhost:5000/api/students/${id}`)
      .then(res => {
        console.log(res.data.message);
        setStudents(prevList => prevList.filter(s => s._id !== id));
        setMessage("Đã xóa học sinh thành công!");
        setTimeout(() => setMessage(""), 3000);
      })
      .catch(err => {
        console.error("Lỗi khi xóa:", err);
        setMessage("Lỗi khi xóa học sinh!");
        setTimeout(() => setMessage(""), 3000);
      });
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    const nameA = a.name.toLowerCase();
    const nameB = b.name.toLowerCase();
    if (nameA < nameB) return sortAsc ? -1 : 1;
    if (nameA > nameB) return sortAsc ? 1 : -1;
    return 0;
  });

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ color: '#282c34', marginBottom: '30px' }}>Quản Lý Học Sinh</h1>
      
      {/* Form thêm học sinh */}
      <div style={{ 
        backgroundColor: '#f5f5f5', 
        padding: '20px', 
        borderRadius: '8px',
        marginBottom: '30px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#444', marginBottom: '20px' }}>Thêm Học Sinh Mới</h2>
        <form onSubmit={handleAddStudent} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div style={{ flex: '1', minWidth: '200px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#555' }}>Họ tên:</label>
            <input 
              type="text" 
              placeholder="Nhập họ tên" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              required 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '4px', 
                border: '1px solid #ccc',
                fontSize: '14px'
              }}
            />
          </div>
          <div style={{ flex: '0.5', minWidth: '120px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#555' }}>Tuổi:</label>
            <input 
              type="number" 
              placeholder="Nhập tuổi" 
              value={age} 
              onChange={e => setAge(e.target.value)} 
              required 
              min="1"
              max="100"
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '4px', 
                border: '1px solid #ccc',
                fontSize: '14px'
              }}
            />
          </div>
          <div style={{ flex: '1', minWidth: '200px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#555' }}>Lớp:</label>
            <input 
              type="text" 
              placeholder="Nhập lớp" 
              value={stuClass} 
              onChange={e => setStuClass(e.target.value)} 
              required 
              style={{ 
                width: '100%', 
                padding: '10px', 
                borderRadius: '4px', 
                border: '1px solid #ccc',
                fontSize: '14px'
              }}
            />
          </div>
          <button 
            type="submit" 
            style={{ 
              padding: '10px 30px', 
              backgroundColor: '#282c34', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold',
              minWidth: '150px'
            }}
          >
            Thêm học sinh
          </button>
        </form>
        {message && (
          <p style={{ 
            marginTop: '15px', 
            padding: '10px', 
            backgroundColor: message.includes('thành công') ? '#d4edda' : '#f8d7da',
            color: message.includes('thành công') ? '#155724' : '#721c24',
            borderRadius: '4px',
            textAlign: 'center'
          }}>
            {message}
          </p>
        )}
      </div>
      
      <h2 style={{ color: '#444', marginBottom: '20px' }}>Danh Sách Học Sinh</h2>
      
      {/* Thanh tìm kiếm và sắp xếp */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
        {/* Ô tìm kiếm */}
        <div style={{ flex: '1', minWidth: '250px' }}>
          <input 
            type="text" 
            placeholder="Tìm kiếm theo tên..." 
            value={searchTerm} 
            onChange={e => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 20px',
              fontSize: '16px',
              border: '2px solid #ccc',
              borderRadius: '4px',
              boxSizing: 'border-box',
              transition: 'border-color 0.3s'
            }}
            onFocus={(e) => e.target.style.borderColor = '#282c34'}
            onBlur={(e) => e.target.style.borderColor = '#ccc'}
          />
        </div>
        
        {/* Nút sắp xếp */}
        <button 
          onClick={() => setSortAsc(prev => !prev)}
          style={{
            padding: '12px 24px',
            backgroundColor: '#17a2b8',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            whiteSpace: 'nowrap',
            minWidth: '180px',
            transition: 'background-color 0.3s'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#138496'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#17a2b8'}
        >
          Sắp xếp: {sortAsc ? 'A → Z' : 'Z → A'}
        </button>
      </div>
      
      {/* Thông tin kết quả */}
      <div style={{ marginBottom: '15px' }}>
        {searchTerm && (
          <p style={{ color: '#666', fontSize: '14px', margin: '0' }}>
            Tìm thấy {filteredStudents.length} học sinh
          </p>
        )}
      </div>
      
      <table 
        border="1" 
        cellPadding="10" 
        cellSpacing="0" 
        style={{ 
          width: '100%', 
          borderCollapse: 'collapse',
          backgroundColor: 'white',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}
      >
        <thead style={{ backgroundColor: '#282c34', color: 'white' }}>
          <tr>
            <th style={{ padding: '15px' }}>Họ Tên</th>
            <th style={{ padding: '15px' }}>Tuổi</th>
            <th style={{ padding: '15px' }}>Lớp</th>
            <th style={{ padding: '15px' }}>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {sortedStudents.length > 0 ? (
            sortedStudents.map((student, index) => (
              <tr key={student._id || index} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '12px' }}>{student.name}</td>
                <td style={{ padding: '12px', textAlign: 'center' }}>{student.age}</td>
                <td style={{ padding: '12px' }}>{student.class}</td>
                <td style={{ padding: '12px', textAlign: 'center' }}>
                  <Link 
                    to={`/edit/${student._id}`}
                    style={{
                      padding: '8px 16px',
                      backgroundColor: '#28a745',
                      color: 'white',
                      textDecoration: 'none',
                      borderRadius: '4px',
                      fontSize: '14px',
                      display: 'inline-block',
                      marginRight: '8px'
                    }}
                  >
                    Sửa
                  </Link>
                  <button
                    onClick={() => handleDelete(student._id)}
                    style={{
                      padding: '8px 16px',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: 'bold'
                    }}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td 
                colSpan="4" 
                style={{ 
                  textAlign: 'center', 
                  padding: '20px',
                  color: '#666',
                  fontStyle: 'italic'
                }}
              >
                {searchTerm ? 'Không tìm thấy học sinh nào' : 'Chưa có học sinh nào'}
              </td>
            </tr>
          )}
        </tbody>
      </table>
      
      <p style={{ marginTop: '20px', color: '#666' }}>
        {searchTerm 
          ? `Hiển thị ${filteredStudents.length} / ${students.length} học sinh` 
          : `Tổng số học sinh: ${students.length}`
        }
      </p>
    </div>
  );
}

export default HomePage;
