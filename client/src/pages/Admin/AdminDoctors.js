import React, { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import styles from "../../styles/page/ReceptionistDash.module.css";
import AdminSideBar from "../../components/Admin/AdminSideBar";

function AdminDoctors() {
  const api = process.env.REACT_APP_API_BASE_URL;
  const [loading, setLoading] = useState(false);
  const [docs, setDocs] = useState([]);

  const [dName, setDName] = useState("");
  const [dEmail, setDEmail] = useState("");
  const [dPass, setDPass] = useState("");
  const [dAge, setDAge] = useState("");
  const [dPhno, setDPhno] = useState("");
  const [dGender, setDGender] = useState("");

  useEffect(() => {
    fetchDoctors();
    document.title = "Admin | Doctors";
  }, []);

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${api}/api/admin/all`);
      setDocs(res.data.docs || []);
    } catch (err) {
      toast.error("Failed to fetch doctors");
    }
    setLoading(false);
  };

  const addDoctor = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${api}/api/admin/adddoctor`, {
        name: dName,
        email: dEmail,
        password: dPass,
        age: dAge,
        phno: dPhno,
        gender: dGender,
      });
      toast.success("Doctor added successfully");
      setDName("");
      setDEmail("");
      setDPass("");
      setDAge("");
      setDPhno("");
      setDGender("");
      fetchDoctors();
    } catch (err) {
      toast.error("Failed to add doctor");
    }
  };

  return (
    <>
      <AdminSideBar />
      <div className={styles.wrapper}>
        <div className={styles.container}>
          <Toaster />
          <div className={styles.header}>
            <h1>Doctors Management</h1>
            <div className={styles.patAttend}>
              <h2>Total Doctors: {docs.length}</h2>
            </div>
          </div>
          <br />
          
          {loading && <p>Loading...</p>}
          
          {/* Add Doctor Form */}
          <div style={{ marginBottom: '2rem', padding: '1.5rem', border: '1px solid #ddd', borderRadius: '10px', backgroundColor: '#f9f9f9', maxWidth: '100%' }}>
            <h3>Add New Doctor</h3>
            <form onSubmit={addDoctor} style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '600px' }}>
              <input 
                placeholder="Name" 
                required 
                value={dName} 
                onChange={(e) => setDName(e.target.value)}
                style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '14px' }}
              />
              <input 
                placeholder="Email" 
                type="email"
                required 
                value={dEmail} 
                onChange={(e) => setDEmail(e.target.value)}
                style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '14px' }}
              />
              <input 
                placeholder="Age" 
                type="number"
                required 
                value={dAge} 
                onChange={(e) => setDAge(e.target.value)}
                style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '14px' }}
              />
              <input 
                placeholder="Phone" 
                type="text"
                required 
                value={dPhno} 
                onChange={(e) => setDPhno(e.target.value)}
                style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '14px' }}
              />
              <select
                required
                value={dGender}
                onChange={(e) => setDGender(e.target.value)}
                style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '14px' }}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              <input 
                placeholder="Password" 
                type="password"
                required 
                value={dPass} 
                onChange={(e) => setDPass(e.target.value)}
                style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '14px' }}
              />
              <button 
                type="submit"
                style={{
                  padding: '12px',
                  backgroundColor: '#0b63b7',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '14px'
                }}
              >
                Add Doctor
              </button>
            </form>
          </div>

          {/* Doctors List Table */}
          <h2 style={{ textAlign: "center", marginBottom: "15px" }}>All Doctors</h2>
          <div className={styles.tableContainer} style={{ maxWidth: '100%', boxSizing: 'border-box' }}>
            <table className={styles.table} style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Name</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody className={styles.patient}>
                {docs.map((d, index) => (
                  <tr key={d._id} className={styles.patDetails}>
                    <td>{index + 1}</td>
                    <td>{d.name}</td>
                    <td>{d.email}</td>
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

export default AdminDoctors;
