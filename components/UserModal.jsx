import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  MenuItem,
  Select,
  InputLabel,
  Typography,
  Grid,
  Avatar,
  IconButton,
  Chip,
  Box,
  FormGroup,
  Checkbox,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import { createUser, updateUser, setSelected } from "../src/store/store";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { toast } from "sonner";

export default function UserModal() {
  const dispatch = useDispatch();
  const selected = useSelector((s) => s.users.selected);
  const isNew = !selected || !selected.id;
  console.log("UserModal selected user:", selected);
  const [skills, setSkills] = useState(selected?.skills || []);
  const [skillInput, setSkillInput] = useState("");

  const handleAddSkill = (e) => {
    if (e.key === "Enter" && skillInput.trim()) {
      e.preventDefault();
      if (!skills.includes(skillInput.trim())) {
        setSkills([...skills, skillInput.trim()]);
        setSkillInput("");
      }
    }
  };

  const handleDeleteSkill = (skill) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const formik = useFormik({
    initialValues: {
      name: selected?.name || "",
      email: selected?.email || "",
      phone: selected?.phone || "",
      gender: selected?.gender,
      dob: selected?.dob || "",
      dateOfJoining: selected?.dateOfJoining || "",
      role: selected?.role || "user",
      status: selected?.status == 1 ? true : false ?? true,
      avatarUrl: selected?.avatarUrl || null,
      languages: selected?.languages || [],
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      name: Yup.string().min(2).max(50).required("Name is required"),
      email: Yup.string().email().required("Email is required"),
      phone: Yup.string()
        .matches(/^\d{10}$/, "Phone number must be exactly 10 digits")
        .required("Phone number is required"),
      gender: Yup.string()
        .oneOf(["male", "female", "other"])
        .required("Gender is required"),
      dob: Yup.date().max(new Date(), "DOB cannot be in the future").required(),
      dateOfJoining: Yup.date().max(new Date(), "Joining date cannot be in the future")
        .min(Yup.ref("dob"), "Joining date cannot be before DOB")
        .required(),
      role: Yup.string()
        .oneOf(["admin", "manager", "user"])
        .required("Role is required"),
      status: Yup.boolean().required("Status is required"),
      languages: Yup.array().min(1, "Select at least one language"),
      avatarUrl: Yup.mixed()
        .required("File is required")
        .test(
          "fileType",
          "Only jpg, jpeg, png allowed",
          (value) => {
            if (!value) return false;
            if (typeof value === "string") return true;
            return ["image/jpeg", "image/png", "image/jpg"].includes(value.type);
          }
        )
        .test(
          "fileSize",
          "Max 2MB",
          (value) => {
            if (!value || typeof value === "string") return true;
            return value.size <= 2 * 1024 * 1024;
          }
        ),
    }),
    onSubmit: async (values) => {
      try {
        console.log("Submitting with skills:", skills);
        const payload = { ...values, skills };
        if (isNew) {
          await dispatch(createUser(payload)).unwrap();
          toast.success("User created successfully");
        } else {
          await dispatch(updateUser({ id: selected.id, payload })).unwrap();
          toast.success("User updated successfully");
        }
        dispatch(setSelected(null));
      } catch (err) {
        console.error(err);
      }
    },
  });
  console.log("Formik values:", formik.values);
  return (
    <Dialog
      open={!!selected}
      onClose={() => dispatch(setSelected(null))}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle>{isNew ? "Create User" : "Edit User"}</DialogTitle>
      <DialogContent>
        <form onSubmit={formik.handleSubmit} id="userForm">
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Box display="flex" flexDirection="column" alignItems="center" mb={2}>
                <Box position="relative">
                  <Avatar
                    src={
                      formik.values.avatarUrl
                        ? typeof formik.values.avatarUrl === "string"
                          ? `http://localhost:4000${formik.values.avatarUrl}`
                          : URL.createObjectURL(formik.values.avatarUrl)
                        : "/placeholder.png"
                    }
                    sx={{ width: 100, height: 100 }}
                  />
                  <IconButton
                    component="label"
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      right: 0,
                      backgroundColor: "white",
                    }}
                  >
                    <CameraAltIcon />
                    <input
                      type="file"
                      hidden
                      name="avatarUrl"
                      onChange={(e) =>
                        formik.setFieldValue("avatarUrl", e.currentTarget.files[0])
                      }
                    />
                  </IconButton>
                </Box>
                {formik.touched.avatarUrl && formik.errors.avatarUrl && (
                  <Typography color="error" variant="caption">
                    {formik.errors.avatarUrl}
                  </Typography>
                )}
              </Box>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                margin="dense"
                label="Name"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                error={formik.touched.name && Boolean(formik.errors.name)}
                helperText={formik.touched.name && formik.errors.name}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                margin="dense"
                label="Email"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                margin="dense"
                label="Phone"
                name="phone"
                value={formik.values.phone}
                onChange={formik.handleChange}
                error={formik.touched.phone && Boolean(formik.errors.phone)}
                helperText={formik.touched.phone && formik.errors.phone}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                margin="dense"
                label="Date of Birth"
                type="date"
                name="dob"
                InputLabelProps={{ shrink: true }}
                value={formik.values.dob}
                onChange={formik.handleChange}
                error={formik.touched.dob && Boolean(formik.errors.dob)}
                helperText={formik.touched.dob && formik.errors.dob}
                inputProps={{
                  max: new Date().toISOString().split("T")[0],
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                margin="dense"
                label="Date of Joining"
                type="date"
                name="dateOfJoining"
                InputLabelProps={{ shrink: true }}
                value={formik.values.dateOfJoining}
                onChange={formik.handleChange}
                error={formik.touched.dateOfJoining && Boolean(formik.errors.dateOfJoining)}
                helperText={formik.touched.dateOfJoining && formik.errors.dateOfJoining}
                inputProps={{
                  min: formik.values.dob || "",
                  max: new Date().toISOString().split("T")[0],
                }}
              />
            </Grid>


            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="dense">
                <InputLabel>Role</InputLabel>
                <Select
                  name="role"
                  value={formik.values.role}
                  onChange={formik.handleChange}
                  label="Role"
                >
                  {/* <MenuItem value="admin">Admin</MenuItem> */}
                  <MenuItem value="manager">Manager</MenuItem>
                  <MenuItem value="user">User</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <FormControl
                component="fieldset"
                margin="dense"
                error={formik.touched.languages && Boolean(formik.errors.languages)}
              >
                <FormLabel>Languages</FormLabel>
                <FormGroup row>
                  {["English", "Tamil", "Hindi"].map((lang) => (
                    <FormControlLabel
                      key={lang}
                      control={
                        <Checkbox
                          name="languages"
                          value={lang}
                          checked={formik.values.languages.includes(lang)}
                          onChange={formik.handleChange}
                        />
                      }
                      label={lang}
                    />
                  ))}
                </FormGroup>
                {formik.touched.languages && formik.errors.languages && (
                  <Typography variant="caption" color="error">
                    {formik.errors.languages}
                  </Typography>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="dense">
                <InputLabel>Status</InputLabel>
                <Select
                  name="status"
                  value={formik.values.status}
                  onChange={formik.handleChange}
                  label="Status"
                >
                  <MenuItem value={true}>Active</MenuItem>
                  <MenuItem value={false}>Inactive</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <FormControl
                component="fieldset"
                margin="dense"
                error={formik.touched.gender && Boolean(formik.errors.gender)}
              >
                <FormLabel>Gender</FormLabel>
                <RadioGroup
                  row
                  name="gender"
                  value={formik.values.gender}
                  onChange={formik.handleChange}
                >
                  {["male", "female", "other"].map((g) => (
                    <FormControlLabel
                      key={g}
                      value={g}
                      control={<Radio />}
                      label={g.charAt(0).toUpperCase() + g.slice(1)}
                    />
                  ))}
                </RadioGroup>
                {formik.touched.gender && formik.errors.gender && (
                  <Typography variant="caption" color="error">
                    {formik.errors.gender}
                  </Typography>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <Box mt={2}>
                <TextField
                  fullWidth
                  margin="dense"
                  label="Add Skill"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={handleAddSkill}
                  helperText="Press Enter to add"
                />
                <Box mt={1} display="flex" flexWrap="wrap" gap={1}>
                  {skills.map((skill) => (
                    <Chip
                      key={skill}
                      label={skill}
                      onDelete={() => handleDeleteSkill(skill)}
                      color="primary"
                      variant="outlined"
                    />
                  ))}
                </Box>
              </Box>
            </Grid>
          </Grid>
        </form>
      </DialogContent>

      <DialogActions>
        <Button onClick={() => dispatch(setSelected(null))} style={{ color: '#1976d2', borderColor: '#1976d2' }}>
          Cancel
        </Button>
        <Button type="submit" form="userForm" variant="contained" color="primary">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}