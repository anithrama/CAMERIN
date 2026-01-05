import { useEffect, useState, useCallback, useRef } from "react";
import API from "../services/api";

function Exam() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [time, setTime] = useState(60);
  const submitted = useRef(false);

  const submitExam = useCallback(async () => {
    if (submitted.current) return;
    submitted.current = true;

    const res = await API.post("submit/", { answers });
    localStorage.setItem("result", JSON.stringify(res.data));
    window.location.href = "/result";
  }, [answers]);

  useEffect(() => {
    API.get("questions/").then((res) => setQuestions(res.data));
  }, []);

  useEffect(() => {
    if (time === 0) submitExam();
    const t = setInterval(() => setTime((v) => v - 1), 1000);
    return () => clearInterval(t);
  }, [time, submitExam]);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3>Exam</h3>
        <span>Time: {time}s</span>
      </div>

      {questions.map((q) => (
        <div key={q.id} style={styles.card}>
          <p>{q.question}</p>
          {[1, 2, 3, 4].map((n) => (
            <label key={n} style={styles.option}>
              <input
                type="radio"
                name={`q_${q.id}`}
                onChange={() => setAnswers({ ...answers, [q.id]: n })}
              />
              {q[`option${n}`]}
            </label>
          ))}
        </div>
      ))}

      <button onClick={submitExam} style={styles.submit}>Submit Exam</button>
    </div>
  );
}

const styles = {
  container: { padding: 30, background: "#f3f4f6", minHeight: "100vh" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    background: "#2563eb",
    color: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  card: {
    background: "#fff",
    padding: 20,
    borderRadius: 8,
    marginBottom: 15,
  },
  option: { display: "block", marginTop: 8 },
  submit: {
    width: "100%",
    padding: 15,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    fontSize: 16,
  },
};

export default Exam;
