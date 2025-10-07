import React from "react";
import { TextField, Button, Box, Typography } from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import api from "../api/axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function Login() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: Yup.object({
      email: Yup.string().email().required(),
      password: Yup.string().required(),
    }),
    onSubmit: async (values) => {
      try {
        const res = await api.post("/auth/login", values);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("userName", res.data.user.name);
        localStorage.setItem("role", res.data.user.role);
        navigate("/dashboard");
        toast.success("Logged in successfully!");
      } catch (err) {
        toast.error(err.response?.data?.message || "Invalid credentials");
      }
    },
  });

  return (
    <Box maxWidth={400} mx="auto" mt={5}>
      
      <div style={{textAlign: 'center', marginBottom: '20px'}}>
        <h1>Login</h1>
      </div>

      <form onSubmit={formik.handleSubmit}>
        <TextField
          fullWidth
          label="Email"
          margin="dense"
          {...formik.getFieldProps("email")}
          error={formik.touched.email && Boolean(formik.errors.email)}
          helperText={formik.touched.email && formik.errors.email}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="dense"
          {...formik.getFieldProps("password")}
          error={formik.touched.password && Boolean(formik.errors.password)}
          helperText={formik.touched.password && formik.errors.password}
        />

        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>Login</Button>
      </form>
      <Typography mt={2} align="center">
        Don't have an account?{" "}
        <a style={{cursor: "pointer",textDecoration:'underline'}} onClick={() => navigate("/register")}>
          Register
        </a>
      </Typography>
    </Box>
  );
}
