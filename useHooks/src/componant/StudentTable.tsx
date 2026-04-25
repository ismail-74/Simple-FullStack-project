import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useEffect } from "react";
import useToggle from "../utils/useToggle";
import { Button, Box } from "@mui/material";
import type { User } from "../utils/data";

interface Props {
  users: User[];
}

export default function StudentTable(props: Props) {
  const [isTableshown, toggleTable] = useToggle(true);

  useEffect(() => {
    if (props.users.length === 40) {
      alert("limit reached");
    }
  }, [props.users]);

  return (
    <Box sx={{ mt: "70px", px: 2 }}>
      <Box sx={{ maxWidth: 960, margin: "auto", mb: 2 }}>
        <Button variant="outlined" onClick={toggleTable}>
          {isTableshown ? "Hide Table" : "Show Table"}
        </Button>
      </Box>

      <TableContainer
        component={Paper}
        sx={{
          maxWidth: 960,
          margin: "auto",
          borderRadius: 3,
          boxShadow: "0 24px 60px rgba(15, 23, 42, 0.14)",
          overflow: "hidden",
        }}
      >
        <Table size="small">
          <TableHead>
            <TableRow
              sx={{
                background: "linear-gradient(90deg, #0d47a1 0%, #1976d2 100%)",
              }}
            >
              <TableCell sx={{ color: "white", fontWeight: 700 }}>
                Name
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 700 }}>
                Username
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 700 }}>
                Email
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 700 }}>
                Phone
              </TableCell>
            </TableRow>
          </TableHead>

          {isTableshown && (
            <TableBody>
              {props.users.map((item) => (
                <TableRow
                  key={item.id}
                  sx={{
                    "&:hover": { backgroundColor: "rgba(25, 118, 210, 0.06)" },
                  }}
                >
                  <TableCell>{item.FullName}</TableCell>
                  <TableCell>{item.age}</TableCell>
                  <TableCell>{item.Email}</TableCell>
                  <TableCell>{item.class}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          )}
        </Table>
      </TableContainer>
    </Box>
  );
}
