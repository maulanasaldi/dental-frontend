import { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { getAllDoctors, deleteDoctor } from "../service/DoctorService";

function DoctorList({ onEdit }) {
    const [doctors, setDoctors] = useState([]);

    const loadDoctors = () => {
        getAllDoctors().then((res) => setDoctors(res.data));
    };

    useEffect(() => {
        loadDoctors();
    }, []);

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this doctor?")) {
            deleteDoctor(id).then(() => loadDoctors());
        }
    };
 
    return (
        <div className="container mt-4">
            <h3>Daftar Dokter</h3>
            <table className="table table-striped mt-2">
                <thead>
                    <tr>
                        <th>Nama</th>
                        <th>Telepon</th>
                        <th>Spesialis</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {doctors.map((p) => (
                        <tr key={p.id}>
                            <td>{p.name}</td>
                            <td>{p.phone}</td>
                            <td>{p.specialization}</td>
                            <td>
                                <button className="btn btn-sm btn-warning me-2" onClick={()=>onEdit(p)}>
                                    <FaEdit />
                                </button>
                                <button className="btn btn-sm btn-danger m-2" onClick={()=>handleDelete(p.id)}>
                                    <FaTrash />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default DoctorList;