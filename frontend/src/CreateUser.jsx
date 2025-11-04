import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateUser = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const navigate = useNavigate();

  const Submit = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:3001/createUsers", {
        name,
        email,
        age: Number(age),
      })

      .then((result) => {
        console.log(result);
        navigate("/");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center vw-100 modal-fullscreen">
      <form
        onSubmit={Submit}
        className="p-4 shadow rounded bg-light w-100"
        style={{ maxWidth: "450px" }}
      >
        <h3 className="mb-4 text-center text-black text-uppercase">
          Create User
        </h3>

        <div className="mb-3">
          <label htmlFor="Name" className="form-label">
            Name
          </label>
          <input
            type="text"
            className="form-control"
            id="Name"
            name="Name"
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="Email" className="form-label">
            Email
          </label>
          <input
            type="email"
            className="form-control"
            id="Email"
            name="Email"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="Age" className="form-label ">
            Age
          </label>
          <input
            type="number"
            className="form-control"
            id="Age"
            name="Age"
            onChange={(e) => setAge(e.target.value)}
            placeholder="Enter age"
            min="0"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit
        </button>
      </form>
    </div>
  );
};

export default CreateUser;
