import React, { useState, useRef, useEffect } from "react";
import { FixedSizeGrid as Grid } from "react-window";
import { useSelector, useDispatch } from "react-redux";
import UserCard from "./UserCard";
import { deleteUser, setSelected } from "../src/store/store";
import ConfirmDialog from "../components/ConfirmDialog";
import { toast } from "sonner";

export default function UsersList() {
  const dispatch = useDispatch();
  const { list, total } = useSelector((s) => s.users);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [containerWidth, setContainerWidth] = useState(0);

  const containerRef = useRef(null);

  const columnCount = 4;
  const rowCount = Math.ceil(list.length / columnCount);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deleteId) {
      dispatch(deleteUser(deleteId));
      toast.success("User deleted successfully");
    }
    setConfirmOpen(false);
    setDeleteId(null);
  };

  const Cell = ({ columnIndex, rowIndex, style }) => {
    const index = rowIndex * columnCount + columnIndex;
    const user = list[index];
    if (!user) return null;

    return (
      <div style={{ ...style, padding: 8 }}>
        <UserCard
          user={user}
          onEdit={() => dispatch(setSelected(user))}
          onDelete={() => handleDeleteClick(user.id)}
        />
      </div>
    );
  };

  return (
    <div
      className="users-list"
      ref={containerRef}
      style={{ width: "100%", height: 640 }}
    >
      <div className="list-header">Total: {total}</div>

      {containerWidth > 0 && (
        <Grid
          columnCount={columnCount}
          columnWidth={containerWidth / columnCount +10} 
          height={600}
          rowCount={rowCount}
          rowHeight={355}
          width={containerWidth} 
        >
          {Cell}
        </Grid>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Confirm Delete"
        message="Are you sure you want to delete this user?"
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}

