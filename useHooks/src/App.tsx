import AddStudent from "./componant/AddStudent";
import { useState, useEffect } from "react";
import StudentTable from "./componant/StudentTable";
import data, { type User } from "./utils/data";
// import useFetch from "./utils/useFetch";
import { fetchStudents } from "./api/students";

function App() {
  const [users, setUsers] = useState<User[]>(data);

  useEffect(() => {
    fetchStudents()
      .then((data) => {
        setUsers(data);
      })
      .catch((err) => {
        alert(err);
      });
  }, []);

  return (
    <>
      <AddStudent users={users} setUsers={setUsers} />
      <StudentTable users={users} />
    </>
  );
}

export default App;
