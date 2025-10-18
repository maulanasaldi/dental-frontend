import { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { getAllPatients, deletePatient } from "../service/patientService";

function PatientList({ onEdit }) {
    const [patients, setPatients] = useState([]);

    const loadPatients = () => {
        getAllPatients().then((res) => setPatients(res.data));
    };

    useEffect(() => {
        loadPatients();
    }, []);

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this patient?")) {
            deletePatient(id).then(() => loadPatients());
        }
    };
 
    return (
        <div className="container mt-4">
            <h3>Daftar Pasien</h3>
            <table className="table table-striped mt-2">
                <thead>
                    <tr>
                        <th>Nama</th>
                        <th>Telepon</th>
                        <th>Alamat</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {patients.map((p) => (
                        <tr key={p.id}>
                            <td>{p.name}</td>
                            <td>{p.phone}</td>
                            <td>{p.address}</td>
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

export default PatientList;