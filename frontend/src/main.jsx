import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import Kelas1 from './pages/Kelas1'
import Kelas2 from './pages/Kelas2'
import Kelas3 from './pages/Kelas3'
import StudentForm from './pages/StudentForm'
import './index.css'


ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Home />} />
        <Route path="kelas1" element={<Kelas1 />} />
        <Route path="kelas2" element={<Kelas2 />} />
        <Route path="kelas3" element={<Kelas3 />} />
        <Route path="form/:id?" element={<StudentForm />} />
      </Route>
    </Routes>
  </BrowserRouter>
)
