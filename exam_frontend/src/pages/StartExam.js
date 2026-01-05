import { useEffect } from "react";

function StartExam() {

  // Protect page: must be logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/login";
    }
  }, []);

  const startExam = () => {
    window.location.href = "/exam";
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Online Examination</h2>

        <div style={styles.instructions}>
          <p><strong>Instructions:</strong></p>
          <ul style={styles.list}>
            <li>Total time is limited</li>
            <li>Do not refresh the page</li>
            <li>All questions are mandatory</li>
            <li>Click Start to begin the exam</li>
          </ul>
        </div>

        {/* ✅ START BUTTON */}
        <button onClick={startExam} style={styles.button}>
          Start Exam
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(135deg, #2a5298, #1e3c72)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "40px",
    width: "420px",
    borderRadius: "10px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "left",
  },
  title: {
    textAlign: "center",
    color: "#1e3c72",
    marginBottom: "20px",
  },
  instructions: {
    marginBottom: "30px",
    color: "#333",
    fontSize: "15px",
  },
  list: {
    marginTop: "10px",
    paddingLeft: "20px",
  },
  button: {
    width: "100%",
    padding: "14px",
    fontSize: "16px",
    backgroundColor: "#1e3c72",
    color: "#ffffff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default StartExam;
