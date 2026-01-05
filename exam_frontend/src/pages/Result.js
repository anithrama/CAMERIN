import { useEffect } from "react";

function Result() {
  const result = JSON.parse(localStorage.getItem("result"));

  useEffect(() => {
    if (!result) window.location.href = "/";
  }, [result]);

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Result</h2>

        <p>Score: {result.score}</p>
        <p>Total: {result.total}</p>

        <div style={{
          ...styles.status,
          background: result.score >= result.total / 2 ? "#dcfce7" : "#fee2e2"
        }}>
          {result.score >= result.total / 2 ? "PASS" : "FAIL"}
        </div>

        <button onClick={logout} style={styles.btn}>Logout</button>
      </div>
    </div>
  );
}

const styles = {
  container: { height: "100vh", background: "#f1f5f9", display: "flex", justifyContent: "center", alignItems: "center" },
  card: {
    background: "#fff",
    padding: 40,
    width: 350,
    borderRadius: 10,
    textAlign: "center",
  },
  status: { padding: 12, margin: "20px 0", borderRadius: 6 },
  btn: { padding: 12, background: "#2563eb", color: "#fff", border: "none", borderRadius: 6 },
};

export default Result;
