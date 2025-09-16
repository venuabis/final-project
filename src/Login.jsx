import { useFormik } from "formik";
import { useNavigate, Link } from "react-router-dom";
import { object, string } from "yup";
import TextField from "@mui/material/TextField";
import { API } from "./global";

const loginSchema = object({
  email: string().email("Invalid email format").required("Email is required "),
  password: string().required("Password is required "),
});

function Login() {
  const navigate = useNavigate();

  const { handleSubmit, values, handleChange, handleBlur, touched, errors } =
    useFormik({
      initialValues: { email: "", password: "" },
      validationSchema: loginSchema,
      onSubmit: (user) => loginUser(user),
    });

  const loginUser = async (user) => {
    try {
      const response = await fetch(`${API}/users/login`, {
        method: "POST",
        body: JSON.stringify(user),
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();

      if (data?.token) {
        localStorage.setItem("token", data.token);
        navigate("/home");
      } else {
        alert(data.error || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong, please try again!");
    }
  };

  return (
    <div className="Login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Login to Bus Booking 🚍</h2>

        <TextField
          fullWidth
          margin="normal"
          label="Email"
          name="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.email && Boolean(errors.email)}
          helperText={touched.email && errors.email}
        />

        <TextField
          fullWidth
          margin="normal"
          type="password"
          label="Password"
          name="password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.password && Boolean(errors.password)}
          helperText={touched.password && errors.password}
        />

        <button type="submit" className="login-btn">
          Login
        </button>

        <p className="register-link">
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
