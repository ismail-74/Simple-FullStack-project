import React, { useEffect } from "react";
import { Button, Paper, TextField } from "@mui/material";
import data, { type User } from "../utils/data";
import { createStudent } from "../api/students";

interface Props {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
}
const initialState: User = {
  id: 0,
  FullName: "",
  age: "",
  Email: "",
  class: "",
};
export default function AddStudent({ users, setUsers }: Props) {
  const [formData, setFormData] = React.useState<User>(initialState);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOnSubmit = async () => {
    try {
      const data = await createStudent(formData);
      // const newUser = { ...formData, id: Date.now() }; // generate id
      setUsers([...users, data]);
      setFormData(initialState);
    } catch(err) {alert(err)}
  };

  useEffect(() => {
    console.log("useEffect firing");
    if (formData.FullName === "admin") {
      alert("dont use admin i will not store it");
    }
  }, [formData.FullName]);
  return (
    <>
      <Paper
        sx={{
          marginTop: 3,
          padding: { xs: 3, sm: 4 },
          display: "flex",
          flexDirection: "column",
          gap: { xs: 1.5, sm: 2 },
          width: "100%",
          maxWidth: 520,
          textAlign: "center",
          margin: "auto",
          borderRadius: 3,
          boxShadow: "0 24px 60px rgba(15, 23, 42, 0.12)",
          backgroundColor: "rgba(248, 250, 252, 0.96)",
          border: "1px solid rgba(15, 23, 42, 0.08)",
        }}
      >
        <TextField
          fullWidth
          onChange={handleOnChange}
          id="standard-fullname"
          label="Full Name"
          variant="standard"
          name="FullName"
          value={formData.FullName}
          sx={{
            bgcolor: "#ffffff",
            borderRadius: 2,
            px: 1,
            py: 0.5,
            boxShadow: "inset 0 0 0 1px rgba(15, 23, 42, 0.08)",
          }}
        />
        <TextField
          fullWidth
          onChange={handleOnChange}
          id="standard-age"
          label="Age"
          variant="standard"
          name="age"
          value={formData.age}
          sx={{
            bgcolor: "#ffffff",
            borderRadius: 2,
            px: 1,
            py: 0.5,
            boxShadow: "inset 0 0 0 1px rgba(15, 23, 42, 0.08)",
          }}
        />
        <TextField
          fullWidth
          onChange={handleOnChange}
          id="standard-email"
          label="Email"
          variant="standard"
          name="Email"
          value={formData.Email}
          sx={{
            bgcolor: "#ffffff",
            borderRadius: 2,
            px: 1,
            py: 0.5,
            boxShadow: "inset 0 0 0 1px rgba(15, 23, 42, 0.08)",
          }}
        />
        <TextField
          fullWidth
          onChange={handleOnChange}
          id="standard-class"
          label="Class"
          variant="standard"
          name="class"
          value={formData.class}
          sx={{
            bgcolor: "#ffffff",
            borderRadius: 2,
            px: 1,
            py: 0.5,
            boxShadow: "inset 0 0 0 1px rgba(15, 23, 42, 0.08)",
          }}
        />
        <Button
          onClick={handleOnSubmit}
          variant="contained"
          sx={{
            mt: 1,
            alignSelf: "center",
            textTransform: "capitalize",
            borderRadius: 2,
            boxShadow: "0 14px 34px rgba(25, 118, 210, 0.22)",
            px: 4,
            py: 1.25,
            width: { xs: "100%", sm: "auto" },
          }}
        >
          Add User
        </Button>
      </Paper>
    </>
  );
}
