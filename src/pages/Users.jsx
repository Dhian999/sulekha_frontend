import React, { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Tabs,
  Tab,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
} from "@mui/material";
import FiltersBar from "../../components/FilterBar";
import UsersList from "../../components/UsersList";
import UserModal from "../../components/UserModal";
import { fetchUsers, setFilters, setSelected, setSort } from "../store/store";
import Loader from "../../components/Loader";

export default function Users() {
  const role = localStorage.getItem("role");
  const dispatch = useDispatch();
  const { filters, sortBy, order, selected,status } = useSelector((s) => s.users);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    const applied = { ...filters };
    if (activeTab === "active") applied.status = true;
    if (activeTab === "inactive") applied.status = false;
    dispatch(fetchUsers({ ...applied, sortBy, order, limit: 500 }));

  }, [filters, sortBy, order, activeTab]);

  const onFilterChange = useCallback((f) => dispatch(setFilters(f)), []);
  const onSortChange = useCallback((s) => dispatch(setSort(s)), []);

  return (
    <div className="users-layout">
      <Tabs
        value={activeTab}
        onChange={(_, newVal) => setActiveTab(newVal)}
        textColor="primary"
        indicatorColor="primary"
        className="tabs"
      >
        <Tab label="All" value="all" />
        <Tab label="Active" value="active" />
        <Tab label="Inactive" value="inactive" />
      </Tabs>

      <div className="controls">
        <FiltersBar onChange={onFilterChange} />
        <div className="actions">
          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel>Sort</InputLabel>
            <Select
              value={`${sortBy}:${order}`}
              label="Sort"
              onChange={(e) => {
                const [s, o] = e.target.value.split(":");
                onSortChange({ sortBy: s, order: o });
              }}
            >
              <MenuItem value="createdAt:DESC">Newest</MenuItem>
              <MenuItem value="createdAt:ASC">Oldest</MenuItem>
              <MenuItem value="name:ASC">Name A-Z</MenuItem>
              <MenuItem value="name:DESC">Name Z-A</MenuItem>
            </Select>
          </FormControl>
          {role === 'admin' && (
            <Button
              variant="contained"
              className="create-btn"
              onClick={() => dispatch(setSelected({}))}
            >
              + Create User
            </Button>
          )}
        </div>
      </div>

      <div className="content">
        {status === "loading" ? <Loader /> : <UsersList />}
      </div>

      {selected !== null && <UserModal />}
    </div>
  );
}
