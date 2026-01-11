import { Link } from "react-router-dom";
import logo from "../logo.png";

function Landing() {
  return (
    <div style={styles.container}>
      {/* Logo */}
      <img
        src={logo}
        alt="College Notes Logo"
        style={styles.logo}
      />

      {/* App Name */}
      <h1 style={styles.title}>College Notes App</h1>

      {/* Description */}
      <p style={styles.text}>
        A simple platform to store, manage, and organize your academic notes
        department-wise and semester-wise.
      </p>

      {/* Buttons */}
      <div style={styles.buttons}>
        <Link to="/login">
          <button style={styles.loginBtn}>Login</button>
        </Link>

        <Link to="/signup">
          <button style={styles.signupBtn}>Signup</button>
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "120px",
  },
  logo: {
    height: "90px",
    marginBottom: "15px",
  },
  title: {
    fontSize: "36px",
    marginBottom: "10px",
  },
  text: {
    color: "#555",
    maxWidth: "520px",
    margin: "0 auto 30px",
    fontSize: "16px",
  },
  buttons: {
    marginTop: "20px",
  },
  loginBtn: {
    padding: "10px 22px",
    marginRight: "15px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  signupBtn: {
    padding: "10px 22px",
    backgroundColor: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Landing;
