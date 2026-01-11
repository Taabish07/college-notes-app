import { Link, useNavigate } from "react-router-dom";
import logo from "../logo.png";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      {/* Logo + App Name */}
      <div style={styles.left}>
        <img
          src={logo}
          alt="College Notes Logo"
          style={styles.logo}
        />
        <span style={styles.title}>College Notes App</span>
      </div>

      {/* Right side */}
      <div>
        {!token ? (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/signup" style={styles.link}>Signup</Link>
          </>
        ) : (
          <button onClick={logout} style={styles.button}>Logout</button>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 30px",
    backgroundColor: "#2563eb",
    color: "white",
  },
  left: {
    display: "flex",
    alignItems: "center",
  },
  logo: {
    height: "36px",
    marginRight: "10px",
  },
  title: {
    fontSize: "20px",
    fontWeight: "bold",
  },
  link: {
    color: "white",
    marginRight: "15px",
    textDecoration: "none",
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#dc2626",
    border: "none",
    color: "white",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Navbar;
