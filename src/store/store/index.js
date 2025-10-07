import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";
import { toast } from "sonner"; 

export const fetchUsers = createAsyncThunk(
  "users/fetch",
  async (params, { rejectWithValue }) => {
    try {
      const res = await api.get("/users", { params });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch users");
    }
  }
);

export const createUser = createAsyncThunk(
  "users/create",
  async (payload, { rejectWithValue }) => {
    try {
      const form = new FormData();
      Object.entries(payload).forEach(([k, v]) => {
        if (v !== undefined) form.append(k, v);
      });
      const res = await api.post("/users", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("User created successfully!");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to create user");
    }
  }
);

export const updateUser = createAsyncThunk(
  "users/update",
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      const form = new FormData();
      Object.entries(payload).forEach(([k, v]) => {
        if (v !== undefined) form.append(k, v);
      });
      const res = await api.put(`/users/${id}`, form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("User updated successfully!");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to update user");
    }
  }
);

export const deleteUser = createAsyncThunk(
  "users/delete",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/users/${id}`);
      toast.success("User deleted successfully!");
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to delete user");
    }
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState: {
    list: [],
    total: 0,
    page: 1,
    limit: 100,
    status: "idle",
    error: null,
    filters: {},
    sortBy: "createdAt",
    order: "DESC",
    selected: null,
  },
  reducers: {
    setFilters(state, action) {
      state.filters = action.payload;
    },
    setSort(state, action) {
      state.sortBy = action.payload.sortBy;
      state.order = action.payload.order;
    },
    setSelected(state, action) {
      state.selected = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (s) => {
        s.status = "loading";
      })
      .addCase(fetchUsers.fulfilled, (s, a) => {
        s.status = "succeeded";
        s.list = a.payload.data;
        s.total = a.payload.total;
      })
      .addCase(fetchUsers.rejected, (s, a) => {
        s.status = "failed";
        s.error = a.payload || a.error.message;
        toast.error(s.error); 
      })
      .addCase(createUser.rejected, (s, a) => {
        s.error = a.payload || a.error.message;
        toast.error(s.error);
      })
      .addCase(updateUser.rejected, (s, a) => {
        s.error = a.payload || a.error.message;
        toast.error(s.error);
      })
      .addCase(deleteUser.rejected, (s, a) => {
        s.error = a.payload || a.error.message;
        toast.error(s.error);
      })
      .addCase(createUser.fulfilled, (s, a) => {
        s.list.unshift(a.payload);
        s.total += 1;
      })
      .addCase(updateUser.fulfilled, (s, a) => {
        s.list = s.list.map((u) => (u.id === a.payload.id ? a.payload : u));
      })
      .addCase(deleteUser.fulfilled, (s, a) => {
        s.list = s.list.filter((u) => u.id !== a.payload);
        s.total -= 1;
      });
  },
});

export const { setFilters, setSort, setSelected } = usersSlice.actions;
export default usersSlice.reducer;
