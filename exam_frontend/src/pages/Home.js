function Home() {
  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h1 style={styles.title}>Online Exam Portal</h1>
        <p style={styles.text}>Login or register to begin your examination</p>

        <div style={styles.btnGroup}>
          <a href="/login"><button style={styles.primary}>Login</button></a>
          <a href="/register"><button style={styles.secondary}>Register</button></a>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "#f2f4f8",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI",
  },
  box: {
    background: "#fff",
    padding: 50,
    width: 420,
    borderRadius: 12,
    textAlign: "center",
    boxShadow: "0 15px 30px rgba(0,0,0,0.1)",
  },
  title: { marginBottom: 10 },
  text: { color: "#555", marginBottom: 30 },
  btnGroup: { display: "flex", gap: 15, justifyContent: "center" },
  primary: {
    padding: "12px 25px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
  secondary: {
    padding: "12px 25px",
    background: "#6b7280",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
};

export default Home;
