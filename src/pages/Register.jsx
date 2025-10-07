import React from "react";
import { TextField, Button, Box, MenuItem, FormControl, InputLabel, Select, Typography, Link } from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function Register() {
  const navigate = useNavigate();
  
  const formik = useFormik({
    initialValues: { name: "", email: "", password: "", role: "user" },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
      role: Yup.string().required("Role is required"),
    }),
    onSubmit: async (values) => {
      try {
        await api.post("/auth/register", values);
        toast.success("Registered successfully!");
        navigate("/login");
      } catch (err) {
        toast.error(err.response?.data?.message || "Error");
      }
    },
  });

  return (
    <Box maxWidth={400} mx="auto" mt={5}>
      <div style={{textAlign: 'center', marginBottom: '20px'}}>
        <h1>Sign up</h1>
      </div>
      <form onSubmit={formik.handleSubmit}>
        <TextField
          fullWidth
          label="Name"
          margin="dense"
          {...formik.getFieldProps("name")}
          error={formik.touched.name && Boolean(formik.errors.name)}
          helperText={formik.touched.name && formik.errors.name}
        />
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
        <FormControl fullWidth margin="dense">
          <InputLabel>Role</InputLabel>
          <Select {...formik.getFieldProps("role")}>
            <MenuItem value="user">User</MenuItem>
            <MenuItem value="manager">Manager</MenuItem>
            <MenuItem value="admin">Admin</MenuItem>
          </Select>
        </FormControl>
        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>Register</Button>
      </form>
      <Typography mt={2} align="center">
        Already have an account?{" "}
        <a style={{cursor: "pointer",textDecoration:'underline'}} onClick={() => navigate("/login")}>
          Login
        </a>
      </Typography>
    </Box>
  );
}
