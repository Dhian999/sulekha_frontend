import React, { useState, useEffect, useMemo } from "react";
import {
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Stack,
} from "@mui/material";
import debounce from "lodash/debounce";

export default function FiltersBar({ onChange }) {
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const debounced = useMemo(
    () => debounce((payload) => onChange(payload), 350),
    [onChange]
  );

  useEffect(() => {
    const payload = {
      search: search || undefined,
      gender: gender || undefined,
      role: role || undefined,
      status: status === "" ? undefined : status === "true",
      dateFilter: dateFilter || undefined,
      dateFrom: dateFilter === "custom" ? dateFrom || undefined : undefined,
      dateTo: dateFilter === "custom" ? dateTo || undefined : undefined,
    };
    debounced(payload);
    return () => debounced.cancel();
  }, [search, gender, status, dateFilter, dateFrom, dateTo, role]);

  const resetFilters = () => {
    setSearch("");
    setGender("");
    setStatus("");
    setDateFilter("");
    setDateFrom("");
    setDateTo("");
    setRole("");
    onChange({});
  };

  return (
    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
      <TextField
        sx={{ minWidth: 250 }}
        label="Search (Name or Email or Phone)"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        size="small"
        InputLabelProps={{
          sx: { fontSize: "0.90rem" }
        }}
      />

      <FormControl size="small" sx={{ minWidth: 120 }} variant="outlined" >
        <InputLabel>Gender</InputLabel>
        <Select value={gender} onChange={(e) => setGender(e.target.value)}>
          <MenuItem value="">All</MenuItem>
          <MenuItem value="male">Male</MenuItem>
          <MenuItem value="female">Female</MenuItem>
          <MenuItem value="other">Other</MenuItem>
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 120 }} variant="outlined" >
        <InputLabel>Role</InputLabel>
        <Select value={role} onChange={(e) => setRole(e.target.value)}>
          <MenuItem value="">All</MenuItem>
          <MenuItem value="manager">Manager</MenuItem>
          <MenuItem value="user">User</MenuItem>
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 150 }}>
        <InputLabel>Date of Joining</InputLabel>
        <Select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} label="Gender" >
          <MenuItem value="">Any</MenuItem>
          <MenuItem value="today">Today</MenuItem>
          <MenuItem value="lastWeek">Last Week</MenuItem>
          <MenuItem value="lastMonth">Last Month</MenuItem>
          <MenuItem value="custom">Custom Range</MenuItem>
        </Select>
      </FormControl>

      {dateFilter === "custom" && (
        <>
          <TextField
            type="date"
            size="small"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            InputLabelProps={{ shrink: true }}
            inputProps={{ max: new Date().toISOString().split("T")[0] }}
          />
          <TextField
            type="date"
            size="small"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            InputLabelProps={{ shrink: true }}
            inputProps={{ max: new Date().toISOString().split("T")[0] }}
          />
        </>
      )}


      <Button variant="outlined" style={{ color: '#1976d2', borderColor: '#1976d2' }} onClick={resetFilters}>
        Reset
      </Button>
    </Stack>
  );
}
