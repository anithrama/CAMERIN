import API from "../services/api";

function Register() {
  const submit = async (e) => {
    e.preventDefault();
    const f = e.target;
    const data = new FormData();

    data.append("username", f.username.value);
    data.append("email", f.email.value);
    data.append("password", f.password.value);
    data.append("student_id", f.student_id.files[0]);

    try {
      await API.post("register/", data);
      alert("Registration successful");
      window.location.href = "/login";
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={submit} style={styles.form}>
        <h2>Student Registration</h2>

        <input name="username" placeholder="Username" required style={styles.input} />
        <input name="email" type="email" placeholder="Email" required style={styles.input} />
        <input name="password" type="password" placeholder="Password" required style={styles.input} />
        <input name="student_id" type="file" required style={styles.file} />

        <button style={styles.btn}>Create Account</button>
      </form>
    </div>
  );
}

const styles = {
  container: { height: "100vh", background: "#eef2ff", display: "flex", justifyContent: "center", alignItems: "center" },
  form: {
    background: "#fff",
    padding: 40,
    width: 380,
    borderRadius: 10,
    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: 15,
  },
  input: { padding: 12, borderRadius: 6, border: "1px solid #ccc" },
  file: { fontSize: 14 },
  btn: {
    marginTop: 10,
    padding: 12,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
};

export default Register;
