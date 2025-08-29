import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import '../index2.css';

export default function Kelas2() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/students/2")
      .then(res => setStudents(res.data));
  }, []);

  const handleDelete = async (id) => {
    if (confirm("Yakin ingin menghapus data ini?")) {
      await axios.delete(`http://localhost:5000/api/students/${id}`);
      setStudents(students.filter(s => s.id !== id));
    }
  };

  return (
    <div>
      <h2>Daftar Siswa Kelas 2</h2>
      <Link to="/form">Tambah Siswa</Link>
      <div className="card-list">
        {students.map(s => (
          <div key={s.id} className="card">
            <img src={s.foto} alt={s.nama} width="100" />
            <h3>{s.nama}</h3>
            <p>Tanggal Lahir: {s.tanggal_lahir}</p>
            <p>Prestasi: {s.prestasi}</p>
            <p>Hobi: {s.hobi}</p>
            <Link to={`/form/${s.id}`}>Edit</Link>
            <button onClick={() => handleDelete(s.id)}>Hapus</button>
          </div>
        ))}
      </div>
    </div>
  )
}
