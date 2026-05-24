import { useState } from "react";
import API from "../services/api";

function Login() {

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);

      alert("Login Success");

      window.location.href = "/dashboard";

    } catch (err) {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="container mt-5">

      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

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

        <button className="btn btn-success">
          Login
        </button>

      </form>
    </div>
  );
}

export default Login;