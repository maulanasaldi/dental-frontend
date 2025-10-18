import { useEffect, useState } from "react";
import { createPatient, updatePatient } from "../service/patientService";

function PatientForm({ selected, onSaved }) {
    const [form, setForm] = useState({ name: "", phone: "", address: ""})

    useEffect(() => {
        if (selected) setForm(selected);
    }, [selected]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const action = form.id ? updatePatient(form.id, form) : createPatient(form);
        action.then(() => {
            setForm({ name: "", phone: "", address: "" });
            onSaved();
        });
    };
    
    return (
        <div className="container mt-4">
            <h4>{form.id ? "Edit Pasien" : "Tambah Pasien"}</h4>
            <form onSubmit={handleSubmit}>
                <input 
                type="text"
                name="name"
                placeholder="Nama"
                className="form-control mb-2"
                value={form.name}
                onChange={handleChange}
                required
                />
                <input
                type="text"
                name="phone"
                placeholder="Telepon"
                className="form-control mb-2"
                value={form.phone}
                onChange={handleChange}        
                />
                <input
                type="text"
                name="address"
                placeholder="Alamat"
                className="form-control mb-2"
                value={form.address}
                onChange={handleChange}                
                />
                <button className="btn btn-primary">
                    {form.id ? "Update" : "Simpan"}
                </button>
            </form>
        </div>
    );
}

export default PatientForm;