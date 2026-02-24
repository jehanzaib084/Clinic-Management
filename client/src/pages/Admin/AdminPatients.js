import React, { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import styles from "../../styles/page/ReceptionistDash.module.css";
import AdminSideBar from "../../components/Admin/AdminSideBar";

function AdminPatients() {
  const api = process.env.REACT_APP_API_BASE_URL;
  const [loading, setLoading] = useState(false);
  const [pats, setPats] = useState([]);

  useEffect(() => {
    fetchPatients();
    document.title = "Admin | Patient Records";
  }, []);

  const fetchPatients = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${api}/api/admin/all`);
      setPats(res.data.pats || []);
    } catch (err) {
      toast.error("Failed to fetch patients");
    }
    setLoading(false);
  };

  return (
    <>
      <AdminSideBar />
      <div className={styles.wrapper}>
        <div className={styles.container}>
          <Toaster />
          <div className={styles.header}>
            <h1>Patient Records</h1>
            <div className={styles.patAttend}>
              <h2>Total Patients: {pats.length}</h2>
            </div>
          </div>
          <br />
          <h2 style={{ textAlign: "center", marginBottom: "15px" }}>All Patient Records</h2>
          
          {loading && <p>Loading...</p>}
          
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Name Of Patient</th>
                  <th>Ph No</th>
                  <th>Gender</th>
                </tr>
              </thead>
              <tbody className={styles.patient}>
                {pats.map((p, index) => (
                  <tr key={p._id} className={styles.patDetails}>
                    <td>{index + 1}</td>
                    <td>{p.firstName} {p.lastName}</td>
                    <td>{p.phone}</td>
                    <td>{p.gender}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminPatients;
