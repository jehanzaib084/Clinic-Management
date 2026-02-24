import React, { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import styles from "../../styles/page/ReceptionistDash.module.css";
import AdminSideBar from "../../components/Admin/AdminSideBar";

function AdminReceptionists() {
  const api = process.env.REACT_APP_API_BASE_URL;
  const [loading, setLoading] = useState(false);
  const [recepts, setRecepts] = useState([]);

  const [rName, setRName] = useState("");
  const [rEmail, setREmail] = useState("");
  const [rPass, setRPass] = useState("");
  const [rPhno, setRPhno] = useState("");
  const [rAge, setRAge] = useState("");
  const [rGender, setRGender] = useState("");

  useEffect(() => {
    fetchReceptionists();
    document.title = "Admin | Receptionists";
  }, []);

  const fetchReceptionists = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${api}/api/admin/all`);
      setRecepts(res.data.recepts || []);
    } catch (err) {
      toast.error("Failed to fetch receptionists");
    }
    setLoading(false);
  };

  const addRecept = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${api}/api/admin/addrecept`, {
        name: rName,
        email: rEmail,
        password: rPass,
        phno: rPhno,
        age: rAge,
        gender: rGender,
      });
      toast.success("Receptionist added successfully");
      setRName("");
      setREmail("");
      setRPass("");
      setRPhno("");
      setRAge("");
      setRGender("");
      fetchReceptionists();
    } catch (err) {
      toast.error("Failed to add receptionist");
    }
  };

  return (
    <>
      <AdminSideBar />
      <div className={styles.wrapper}>
        <div className={styles.container}>
          <Toaster />
          <div className={styles.header}>
            <h1>Receptionists Management</h1>
            <div className={styles.patAttend}>
              <h2>Total Receptionists: {recepts.length}</h2>
            </div>
          </div>
          <br />
          
          {loading && <p>Loading...</p>}
          
          {/* Add Receptionist Form */}
          <div style={{ marginBottom: '2rem', padding: '1.5rem', border: '1px solid #ddd', borderRadius: '10px', backgroundColor: '#f9f9f9', maxWidth: '100%' }}>
            <h3>Add New Receptionist</h3>
            <form onSubmit={addRecept} style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '600px' }}>
              <input 
                placeholder="Name" 
                required 
                value={rName} 
                onChange={(e) => setRName(e.target.value)}
                style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '14px' }}
              />
              <input 
                placeholder="Email" 
                type="email"
                required 
                value={rEmail} 
                onChange={(e) => setREmail(e.target.value)}
                style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '14px' }}
              />
              <input 
                placeholder="Phone" 
                type="text"
                required 
                value={rPhno} 
                onChange={(e) => setRPhno(e.target.value)}
                style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '14px' }}
              />
              <input 
                placeholder="Age" 
                type="number"
                value={rAge} 
                onChange={(e) => setRAge(e.target.value)}
                style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '14px' }}
              />
              <select
                value={rGender}
                onChange={(e) => setRGender(e.target.value)}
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
                value={rPass} 
                onChange={(e) => setRPass(e.target.value)}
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
                Add Receptionist
              </button>
            </form>
          </div>

          {/* Receptionists List Table */}
          <h2 style={{ textAlign: "center", marginBottom: "15px" }}>All Receptionists</h2>
          <div className={styles.tableContainer} style={{ overflow: 'auto', maxWidth: '100%', boxSizing: 'border-box' }}>
            <table className={styles.table} style={{ minWidth: '600px', width: '100%' }}>
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Name</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody className={styles.patient}>
                {recepts.map((r, index) => (
                  <tr key={r._id} className={styles.patDetails}>
                    <td>{index + 1}</td>
                    <td>{r.name}</td>
                    <td>{r.email}</td>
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

export default AdminReceptionists;
