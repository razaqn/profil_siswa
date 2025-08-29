import { useState, useEffect } from "react";
import axios from "axios";
import '../index1.css';

export default function Home() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    // Ambil semua siswa dari semua kelas
    Promise.all([
      axios.get("http://localhost:5000/api/students/1"),
      axios.get("http://localhost:5000/api/students/2"),
      axios.get("http://localhost:5000/api/students/3")
    ]).then(([res1, res2, res3]) => {
      setStudents([...res1.data, ...res2.data, ...res3.data]);
    });
  }, []);

  // Fungsi format tanggal
  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div>
      <h2>Profil Semua Siswa</h2>
      <div className="card-list">
        {students.map(s => (
          <div key={s.id} className="card">
            <img src={s.foto} alt={s.nama} width="100" />
            <h3>{s.nama}</h3>
            <p>Kelas: {s.kelas}</p>
            <p>Tanggal Lahir: {formatDate(s.tanggal_lahir)}</p>
            <p>Prestasi: {s.prestasi}</p>
            <p>Hobi: {s.hobi}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
