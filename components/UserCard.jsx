import React from "react";
import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Avatar,
  Typography,
  IconButton,
  Chip,
  Box,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import dayjs from "dayjs";

export default function UserCard({ user, onEdit, onDelete }) {
   const role = localStorage.getItem("role");
  console.log("Rendering UserCard for:", user);

  return (
    <Card className="user-card" style={{backgroundColor:'azure'}}>
      <CardHeader
        avatar={
          <Avatar
            src={`http://localhost:4000${user.avatarUrl || "/placeholder.png"}`}
            alt={user.name}
            sx={{ width: 56, height: 56 }}
          />
        }
        title={<Typography variant="h6">{user.name}</Typography>}
        subheader={user.email}
      />

      <CardContent>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          <strong>Phone:</strong> {user.phone}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          <strong>Role:</strong> {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          <strong>Gender:</strong> {user.gender.charAt(0).toUpperCase() + user.gender.slice(1)}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          <strong>Languages:</strong> {user.languages && user.languages.length > 0 ? user.languages.join(", ") : "N/A"}
        </Typography>
         <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          <strong>Joining Date:</strong> {dayjs(user.dateOfJoining).format("DD-MM-YYYY")}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          <strong>Status:</strong> {user.status ? "Active" : "Inactive"}
        </Typography>

        <Box className="skills-container" mt={1}>
          {user.skills && user.skills.length > 0 ? (
            user.skills.map((skill) => (
              <Chip key={skill} label={skill} className="skill-chip" size="small" />
            ))
          ) : (
            <Typography variant="body2" color="text.secondary">
              No skills added
            </Typography>
          )}
        </Box>
      </CardContent>
      {role === 'admin' && (
      <CardActions className="user-card-actions">
        <IconButton color="primary" onClick={onEdit}>
          <EditIcon />
        </IconButton>
        <IconButton color="error" onClick={onDelete}>
          <DeleteIcon />
        </IconButton>
      </CardActions>
      )}
    </Card>
  );
}
