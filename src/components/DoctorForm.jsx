import { useEffect, useState } from "react";
import { createDoctor, updateDoctor} from "../service/DoctorService";

function DoctorForm({ selected, onSaved }) {
    const [form, setForm] = useState({ name: "", phone: "", specialization: ""})

    useEffect(() => {
        if (selected) setForm(selected);
    }, [selected]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const action = form.id ? updateDoctor(form.id, form) : createDoctor(form);
        action.then(() => {
            setForm({ name: "", phone: "", specialization: "" });
            onSaved();
        });
    };
    
    return (
        <div className="container mt-4">
            <h4>{form.id ? "Edit Doktor" : "Tambah Doktor"}</h4>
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
                name="specialization"
                placeholder="Sepesialis"
                className="form-control mb-2"
                value={form.specialization}
                onChange={handleChange}                
                />
                <button className="btn btn-primary">
                    {form.id ? "Update" : "Simpan"}
                </button>
            </form>
        </div>
    );
}

export default DoctorForm;