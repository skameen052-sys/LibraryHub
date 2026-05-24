import { useState } from "react";
import API from "../services/api";

function Register() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/register", form);
      alert(res.data.message);
    } catch (err) {
      alert("Registration Failed");
    }
  };

  return (
    <div className="container mt-5">

      <h2>Register</h2>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          placeholder="Name"
          onChange={(e) =>
            setForm({...form, name: e.target.value})
          }
        />

        <input
          className="form-control mb-3"
          placeholder="Email"
          onChange={(e) =>
            setForm({...form, email: e.target.value})
          }
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e) =>
            setForm({...form, password: e.target.value})
          }
        />

        <select
          className="form-control mb-3"
          onChange={(e) =>
            setForm({...form, role: e.target.value})
          }
        >
          <option value="student">Student</option>
          <option value="librarian">Librarian</option>
        </select>

        <button className="btn btn-primary">
          Register
        </button>

      </form>
    </div>
  );
}

export default Register;