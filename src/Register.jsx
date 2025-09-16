import { useFormik } from "formik";
import { useNavigate, Link } from "react-router-dom";
import { object, string, ref } from "yup";
import TextField from "@mui/material/TextField";
import { API } from "./global";

const registerSchema = object({
  username: string().required("Username is required "),
  email: string().email("Invalid email format").required("Email is required "),
  password: string()
    .required("Password is required ")
    .min(8, "Password must be at least 8 characters "),
  confirmPassword: string()
    .required("Confirm your password ")
    .oneOf([ref("password"), null], "Passwords must match 🔒"),
  phone: string()
    .required("Phone number is required ")
    .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit phone number 📱"),
});

function Register() {
  const navigate = useNavigate();

  const { handleSubmit, values, handleChange, handleBlur, touched, errors } =
    useFormik({
      initialValues: {
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        phone: "",
      },
      validationSchema: registerSchema,
      onSubmit: (user) => {
        const { confirmPassword, ...newUser } = user; // don’t send confirmPassword
        registerUser(newUser);
      },
    });

  const registerUser = async (user) => {
    try {
      const response = await fetch(`${API}/users/register`, {
        method: "POST",
        body: JSON.stringify(user),
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();

      if (data?.token) {
        localStorage.setItem("token", data.token);
        navigate("/home");
      } else {
        alert(data.error || "Register failed");
      }
    } catch (error) {
      console.error("Register error:", error);
      alert("Something went wrong, please try again!");
    }
  };

  return (
    <div className="Register-container">
      <form onSubmit={handleSubmit} className="register-form">
        <h2>Create Account 🚍</h2>

        <TextField
          fullWidth
          margin="normal"
          label="Username"
          name="username"
          value={values.username}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.username && Boolean(errors.username)}
          helperText={touched.username && errors.username}
        />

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

        <TextField
          fullWidth
          margin="normal"
          type="password"
          label="Confirm Password"
          name="confirmPassword"
          value={values.confirmPassword}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.confirmPassword && Boolean(errors.confirmPassword)}
          helperText={touched.confirmPassword && errors.confirmPassword}
        />

        <TextField
          fullWidth
          margin="normal"
          label="Phone number"
          name="phone"
          value={values.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.phone && Boolean(errors.phone)}
          helperText={touched.phone && errors.phone}
        />

        <button type="submit" className="register-btn">
          Register
        </button>

        <p className="login-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
