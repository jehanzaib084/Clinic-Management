import React, { useEffect, useState } from "react";
import styles from "../../styles/page/Auth.module.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Loader from "../../utils/Loader";
import toast, { Toaster } from "react-hot-toast";

function Auth() {
  const api = process.env.REACT_APP_API_BASE_URL;
  const nav = useNavigate();
  const [pass, setPass] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("doctor"); // 'doctor' | 'recept' | 'admin'
  const [isloader, setLoader] = useState(false);
  useEffect(() => {
    if (role === "doctor") document.title = "Doctor | ClinicPro";
    else if (role === "recept") document.title = "Receptionist | ClinicPro";
    else document.title = "Admin | ClinicPro";
  }, [role]);
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoader(true);
    try {
      const token = await axios.post(`${api}/api/recept/logrecept`, {
        password: pass,
        email: email,
      });
      const tok = JSON.stringify(token.data);
      localStorage.setItem("receptData", tok);
      nav("/recept/dashboard");
      success("Logging In");
      setLoader(false);
    } catch (err) {
      errorToast("Invalid Email Or Password Credentials")
      setLoader(false)
    }
  };
  const handleSign = async (e) => {
    e.preventDefault();
    setLoader(true);
    const data = {
      email: email,
      password: pass,
    };
    try {
      let tok = await axios.post(
        // "http://localhost:3006/api/docs/logdoc/",
        `${api}/api/docs/logdoc/`,
        data
      );
      tok = JSON.stringify(tok.data);
      localStorage.setItem("docData", tok);
      success("Logging In");
      nav("/doc/dash");
      success("Logging In")
      setLoader(false)
    } catch (err) {
      setLoader(false)
      errorToast("Invalid Email Or Password Credentials")
    }
  };
  const handleAdmin = async (e) => {
    e.preventDefault();
    setLoader(true);
    try {
      const res = await axios.post(`${api}/api/admin/login`, {
        email: email,
        password: pass,
      });
      localStorage.setItem("adminData", JSON.stringify(res.data));
      success("Logging In");
      nav("/admin/dashboard");
      setLoader(false);
    } catch (err) {
      setLoader(false);
      errorToast("Invalid Email Or Password Credentials");
    }
  };
  const success = (value) =>toast.success(value);
  const errorToast = (value) =>toast.error(value);

  return (
    <div className={styles.webPage}>
      <Toaster/>
      <div className={styles.container}>
        <div className={styles.formContainer}>
          {isloader && <div className={styles.overlay}><Loader /></div>}
          {!isloader && (
            <>
              {role === "doctor" ? (
                <h2>Doctor!</h2>
              ) : role === "recept" ? (
                <h2>Receptionist!</h2>
              ) : (
                <h2>Admin!</h2>
              )}
              <p>Sign In To Your Account</p>
              <form
                className={styles.form}
                onSubmit={role === "doctor" ? handleSign : role === "recept" ? handleLogin : handleAdmin}
              >
                <div className={styles.contentWrap}>
                  <label>Email</label>
                  <input
                    type="email"
                    required
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className={styles.contentWrap}>
                  <label>Password</label>
                  <input
                    type="password"
                    required
                    onChange={(e) => setPass(e.target.value)}
                  />
                </div>
                <div className={styles.contentWrap}>
                  <div className={styles.buttonWrap}>
                    <button className={styles.btn} type="submit">
                      Submit
                    </button>
                  </div>
                </div>
              </form>
              <p
                className={styles.accessChange}
                onClick={() => {
                  // cycle: doctor -> recept -> admin -> doctor
                  setRole((prev) => (prev === "doctor" ? "recept" : prev === "recept" ? "admin" : "doctor"));
                }}
              >
                {role === "doctor"
                  ? "Not A Doctor ?"
                  : role === "recept"
                  ? "Not A Receptionist ?"
                  : "Not An Admin ?"}
              </p>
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

export default Auth;
