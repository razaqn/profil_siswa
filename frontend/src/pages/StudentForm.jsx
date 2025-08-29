import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import '../index3.css';

export default function StudentForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nama: "",
    tanggal_lahir: "",
    prestasi: "",
    hobi: "",
    foto: "",
    kelas: "1"
  });

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:5000/api/students/detail/${id}`)
        .then(res => {
          const data = res.data;
          // Convert ISO date to yyyy-MM-dd format for date input
          if (data.tanggal_lahir) {
            data.tanggal_lahir = new Date(data.tanggal_lahir).toISOString().split('T')[0];
          }
          setFormData(data);
        });
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      // Create preview URL
      const previewUrl = URL.createObjectURL(selectedFile);
      setPreview(previewUrl);
      
      // Preview will be set after successful upload
      // For now, just clear the foto field
      setFormData({...formData, foto: ''});
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      let finalFormData = { ...formData };
      
      // If there's a file to upload, save it first
      if (file) {
        const fileName = await saveFileToAssets(file);
        finalFormData.foto = `http://localhost:5000/uploads/${fileName}`;
      }
      
      if (id) {
        await axios.put(`http://localhost:5000/api/students/${id}`, finalFormData);
      } else {
        await axios.post("http://localhost:5000/api/students", finalFormData);
      }
      navigate(`/kelas${finalFormData.kelas}`);
    } catch (error) {
      console.error('Error saving data:', error);
      alert('Terjadi kesalahan saat menyimpan data');
    }
  };
  
  const saveFileToAssets = async (file) => {
    try {
      const formData = new FormData();
      formData.append('foto', file);
      
      const response = await axios.post('http://localhost:5000/api/students/upload-foto', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      if (response.data && response.data.fileName) {
        console.log('File berhasil diupload:', response.data.fileName);
        return response.data.fileName;
      } else {
        throw new Error('Upload gagal');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      throw error;
    }
  };

  return (
  <form onSubmit={handleSubmit} className="card">
  <h2>{id ? "Edit" : "Tambah"} Siswa</h2>

  <div className="form-group">
    <label htmlFor="nama">Nama Siswa</label>
    <input
      id="nama"
      name="nama"
      value={formData.nama}
      onChange={handleChange}
      placeholder="Masukkan nama siswa"
    />
  </div>

  <div className="form-group">
    <label htmlFor="tanggal_lahir">Tanggal Lahir</label>
    <input
      type="date"
      id="tanggal_lahir"
      name="tanggal_lahir"
      value={formData.tanggal_lahir}
      onChange={handleChange}
    />
  </div>

  <div className="form-group">
    <label htmlFor="prestasi">Prestasi</label>
    <textarea
      id="prestasi"
      name="prestasi"
      value={formData.prestasi}
      onChange={handleChange}
      placeholder="Tuliskan prestasi siswa"
    ></textarea>
  </div>

  <div className="form-group">
    <label htmlFor="hobi">Hobi</label>
    <input
      id="hobi"
      name="hobi"
      value={formData.hobi}
      onChange={handleChange}
      placeholder="Masukkan hobi siswa"
    />
  </div>

  <div className="form-group">
    <label htmlFor="foto">Foto Siswa</label>
    <input
      type="file"
      id="foto"
      name="foto"
      accept="image/*"
      onChange={handleFileChange}
    />
    {preview && (
      <div className="image-preview">
        <img src={preview} alt="Preview" style={{maxWidth: '200px', maxHeight: '200px', marginTop: '10px'}} />
      </div>
    )}
    {formData.foto && formData.foto.trim() !== '' && !preview && (
      <div className="current-image">
        <p>Foto saat ini:</p>
        <img src={formData.foto} alt="Current" style={{maxWidth: '200px', maxHeight: '200px', marginTop: '10px'}} />
      </div>
    )}
  </div>

  <div className="form-group">
    <label htmlFor="kelas">Kelas</label>
    <select
      id="kelas"
      name="kelas"
      value={formData.kelas}
      onChange={handleChange}
    >
      <option value="">Pilih Kelas</option>
      <option value="1">Kelas 1</option>
      <option value="2">Kelas 2</option>
      <option value="3">Kelas 3</option>
    </select>
  </div>

  <button type="submit" className="btn-submit">Simpan</button>
</form>

  );
}
