import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Users = () => {
  // Change users from an object to an array of objects to use map()
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001")
      .then((result) => setUsers(result.data))
      .catch((err) => console.log(err));
  }, []);

  const handleDelete = (id) => {
    axios
      .delete("http://localhost:3001/deleteUser/" + id)
      .then((del) => {
        console.log(del);
        window.location.reload(); //page reload
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="d-flex vh-100 vw-100 justify-content-center align-items-center">
      <div className="table-responsive m-5 p-5 rounded">
        <Link to="/create" className="btn btn-success float-start">
          Add+
        </Link>
        <table className="table table-bordered shadow">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.age}</td>
                <td>
                  <Link
                    to={`/update/${user._id}`}
                    className="btn btn-success float-start"
                  >
                    Update
                  </Link>
                  <button
                    className="btn btn-danger float-start"
                    onClick={(e) => handleDelete(user._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
