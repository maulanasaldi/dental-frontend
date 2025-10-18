import React, { useEffect, useState } from "react";
import { getAllPatients } from "../service/patientService";
import { getAllDoctors } from "../service/DoctorService";
import { createAppointment } from "../service/appointmentService"; 

function AppointmentForm() {
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [form, setForm] = useState({ patientId: "", doctorId: "", time: "", notes: ""})

    useEffect(() => {
        getAllPatients().then((res) => setPatients(res.data));
        getAllDoctors().then((res) => setDoctors(res.data));
    },[]);

    const handleSubmit = (e) => {
        e.preventDefault();
        createAppointment({
            patient: {id: form.patientId},
            doctor: {id: form.doctorId},
            appointmentTime: form.time,
            notes: form.notes,
        }).then(() => alert("Jadwal berhasil dibuat!"));
    };

    return (
        <div className="container mt-4">
            <h4>Buat Jadwal Pemeriksaan</h4>
            <form onSubmit={handleSubmit}>
                <select name="patientId" className="form-control mb-2" onChange={(e) => setForm({ ...form, patientId: e.target.value})}>
                    <option value="">Pilih Pasien</option>
                    {patients.map((p) => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                </select>

                <select name="doctorId" className="form-control mb-2" onChange={(e) => setForm({ ...form, doctorId: e.target.value})}>
                    <option value="">Pilih Dokter</option>
                    {doctors.map((d) => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                </select>

                <input type="datetime-local" className="form-control mb-2" onChange={(e) => setForm({ ...form, time: e.target.value})} />
                <textarea placeholder="Catatan" className="form-control mb-2" onChange={(e) => setForm({ ...form, notes: e.target.value})}></textarea>
                <button className="btn btn-success">Simpan Jadwal</button>
            </form>
        </div>
    );
}

export default AppointmentForm;