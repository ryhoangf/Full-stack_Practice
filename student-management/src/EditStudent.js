import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Lấy thông tin học sinh hiện tại
  useEffect(() => {
    axios.get(`http://localhost:5000/api/students/${id}`)
      .then(res => {
        console.log("Thông tin học sinh:", res.data);
        setName(res.data.name);
        setAge(res.data.age.toString());
        setStuClass(res.data.class);
        setLoading(false);
      })
      .catch(err => {
        console.error("Lỗi khi lấy thông tin học sinh:", err);
        setMessage("Không tìm thấy học sinh!");
        setLoading(false);
      });
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    
    axios.put(`http://localhost:5000/api/students/${id}`, {
      name,
      age: Number(age),
      class: stuClass
    })
      .then(res => {
        console.log("Đã cập nhật:", res.data);
        setMessage("Cập nhật thành công!");
        setTimeout(() => {
          navigate("/");
        }, 1500);
      })
      .catch(err => {
        console.error("Lỗi khi cập nhật:", err);
        setMessage("Lỗi khi cập nhật học sinh!");
      });
  };

  const handleCancel = () => {
    navigate("/");
  };

  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <p>Đang tải thông tin học sinh...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ color: '#282c34', marginBottom: '30px' }}>Chỉnh Sửa Thông Tin Học Sinh</h1>
      
      <div style={{ 
        backgroundColor: '#f5f5f5', 
        padding: '30px', 
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <form onSubmit={handleUpdate}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#555', fontSize: '16px' }}>
              Họ tên:
            </label>
            <input 
              type="text" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              required 
              style={{ 
                width: '100%', 
                padding: '12px', 
                borderRadius: '4px', 
                border: '1px solid #ccc',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
            />
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#555', fontSize: '16px' }}>
              Tuổi:
            </label>
            <input 
              type="number" 
              value={age} 
              onChange={e => setAge(e.target.value)} 
              required 
              min="1"
              max="100"
              style={{ 
                width: '100%', 
                padding: '12px', 
                borderRadius: '4px', 
                border: '1px solid #ccc',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
            />
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#555', fontSize: '16px' }}>
              Lớp:
            </label>
            <input 
              type="text" 
              value={stuClass} 
              onChange={e => setStuClass(e.target.value)} 
              required 
              style={{ 
                width: '100%', 
                padding: '12px', 
                borderRadius: '4px', 
                border: '1px solid #ccc',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
            />
          </div>
          
          <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
            <button 
              type="submit" 
              style={{ 
                flex: 1,
                padding: '12px', 
                backgroundColor: '#28a745', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold'
              }}
            >
              Cập nhật
            </button>
            <button 
              type="button"
              onClick={handleCancel}
              style={{ 
                flex: 1,
                padding: '12px', 
                backgroundColor: '#6c757d', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold'
              }}
            >
              Hủy
            </button>
          </div>
        </form>
        
        {message && (
          <p style={{ 
            marginTop: '20px', 
            padding: '12px', 
            backgroundColor: message.includes('thành công') ? '#d4edda' : '#f8d7da',
            color: message.includes('thành công') ? '#155724' : '#721c24',
            borderRadius: '4px',
            textAlign: 'center',
            fontSize: '16px'
          }}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default EditStudent;
