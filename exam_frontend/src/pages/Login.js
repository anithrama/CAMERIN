import API from "../services/api";

function Login() {
  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("login/", {
        username: e.target.username.value,
        password: e.target.password.value,
      });

      localStorage.setItem("token", res.data.access);
      window.location.href = "/start-exam";
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={submit} style={styles.form}>
        <h2>Login</h2>

        <input name="username" placeholder="Username" required style={styles.input} />
        <input name="password" type="password" placeholder="Password" required style={styles.input} />

        <button style={styles.btn}>Login</button>
      </form>
    </div>
  );
}

const styles = {
  container: { height: "100vh", background: "#f9fafb", display: "flex", justifyContent: "center", alignItems: "center" },
  form: {
    background: "#fff",
    padding: 40,
    width: 350,
    borderRadius: 10,
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: 15,
  },
  input: { padding: 12, borderRadius: 6, border: "1px solid #ccc" },
  btn: {
    padding: 12,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
};

export default Login;
