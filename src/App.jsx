import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import { Link, Route, BrowserRouter as Router, Routes } from "react-router-dom";
import AppointmentForm from "./components/AppointmentForm";
import DoctorForm from "./components/DoctorForm";
import DoctorList from "./components/DoctorList";
import PatientForm from "./components/PatientForm";
import PatientList from "./components/PatientList";

function App() {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [refresh, setRefresh] = useState(false);


  return (
    <Router>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">Klinik Gigi</Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/">Pasien</Link>
            <Link className="nav-link" to="/doctors">Dokter</Link>
            <Link className="nav-link" to="/appointments">Jadwal</Link>
          </div>
        </div>
      </nav>

      {/* Konten */}
      <div className="container mt-4">
        <Routes>
          {/* Halaman Pasien */}
          <Route
            path="/"
            element={
              <>
                <h3 className="text-center mb-4">Data Pasien</h3>
                <PatientForm
                  selected={selectedPatient}
                  onSaved={() => {
                    setSelectedPatient(null);
                    setRefresh(!refresh);
                  }}
                />
                <PatientList
                  key={refresh}
                  onEdit={(p) => setSelectedPatient(p)}
                />
              </>
            }
          />

          {/* Halaman Dokter */}
          <Route
            path="/doctors"
            element={
              <>
                <h3 className="text-center mb-4">Data Dokter</h3>
                <DoctorForm  
                  selected={selectedDoctor}
                  onSaved={() => {
                    setSelectedDoctor(null);
                    setRefresh(!refresh);
                  }}/>
                <DoctorList 
                  key={refresh}
                  onEdit={(d) => setSelectedDoctor(d)}
                />
              </>
            }
          />

          {/* Halaman Jadwal Pemeriksaan */}
          <Route
            path="/appointments"
            element={
              <>
                <h3 className="text-center mb-4">Jadwal Pemeriksaan</h3>
                <AppointmentForm />
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
