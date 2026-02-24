import React, { useState } from "react";
import styles from "../../styles/page/Auth.module.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

function AdminLogin() {
  const api = process.env.REACT_APP_API_BASE_URL;
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${api}/api/admin/login`, {
        email,
        password: pass,
      });
      localStorage.setItem("adminData", JSON.stringify(res.data));
      toast.success("Logged in");
      setLoading(false);
      nav("/admin/dash");
    } catch (err) {
      setLoading(false);
      toast.error("Invalid credentials");
    }
  };

  return (
    <div className={styles.webPage}>
      <Toaster />
      <div className={styles.container}>
        <div className={styles.formContainer} style={{ borderRadius: 18 }}>
          {loading && <div className={styles.overlay}>Loading...</div>}
          {!loading && (
            <>
              <h2>Admin!</h2>
              <p>Sign In To Your Account</p>
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.contentWrap}>
                  <label>Email</label>
                  <input
                    type="email"
                    placeholder=""
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className={styles.contentWrap}>
                  <label>Password</label>
                  <input
                    type="password"
                    placeholder=""
                    required
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                  />
                </div>
                <div className={styles.contentWrap}>
                  <div className={styles.buttonWrap}>
                    <button className={styles.btn} type="submit">
                      SUBMIT
                    </button>
                  </div>
                </div>
                <p className={styles.accessChange} onClick={() => nav('/')}>Not An Admin ?</p>
              </form>
            </>
          )}
        </div>
        <div className={styles.textContainer}>
          <h1>Welcome Back!</h1>
          <p>
            "Medicine is not only a science; it is also an art. It does not
            consist of compounding pills and plasters; it deals with the very
            processes of life, which must be understood before they may be
            guided." - Paracelsus
          </p>
          <div></div>
          <div></div>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
