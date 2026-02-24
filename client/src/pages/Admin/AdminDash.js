import React, { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import styles from "../../styles/page/ReceptionistDash.module.css";
import AdminSideBar from "../../components/Admin/AdminSideBar";
import { useNavigate } from "react-router-dom";

function AdminDash() {
  const api = process.env.REACT_APP_API_BASE_URL;
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [docs, setDocs] = useState([]);
  const [recepts, setRecepts] = useState([]);
  const [pats, setPats] = useState([]);

  useEffect(() => {
    fetchAll();
    document.title = "Admin | Dashboard";
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${api}/api/admin/all`);
      setDocs(res.data.docs || []);
      setRecepts(res.data.recepts || []);
      setPats(res.data.pats || []);
    } catch (err) {
      toast.error("Failed to fetch lists");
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
            <h1>Dashboard</h1>
            <div className={styles.patAttend}>
              <h2>Total Records: {docs.length + recepts.length + pats.length}</h2>
            </div>
          </div>
          <br />
          <h1 style={{ textAlign: "center", marginBottom: "15px" }}>
            System Overview
          </h1>
          {loading && <p>Loading...</p>}
          
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Count</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Doctors</td>
                  <td>{docs.length}</td>
                  <td>
                    <button 
                      onClick={() => navigate('/admin/doctors')}
                      style={{
                        padding: '8px 16px',
                        backgroundColor: '#0b63b7',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}
                    >
                      Show Details
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>Receptionists</td>
                  <td>{recepts.length}</td>
                  <td>
                    <button 
                      onClick={() => navigate('/admin/receptionists')}
                      style={{
                        padding: '8px 16px',
                        backgroundColor: '#0b63b7',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}
                    >
                      Show Details
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>Patients</td>
                  <td>{pats.length}</td>
                  <td>
                    <button 
                      onClick={() => navigate('/admin/patients')}
                      style={{
                        padding: '8px 16px',
                        backgroundColor: '#0b63b7',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}
                    >
                      Show Details
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminDash;
