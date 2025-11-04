import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const UpdateUser = () => {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const navigate = useNavigate();

  const Update = (e) => {
    e.preventDefault();

    axios
      .put("http://localhost:3001/updateUser/" + id, {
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

  useEffect(() => {
    axios
      .get(`http://localhost:3001/getUser/` + id)
      .then((result) => {
        console.log(result);
        setName(result.data.name);
        setEmail(result.data.email);
        setAge(result.data.age);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center vw-100 modal-fullscreen">
      <form
        onSubmit={Update}
        className="p-4 shadow rounded bg-light w-100"
        style={{ maxWidth: "450px" }}
      >
        <h3 className="mb-4 text-center text-black text-uppercase">
          Update User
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
            placeholder="update your name"
            required
            value={name}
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
            placeholder="Update your email"
            required
            value={email}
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
            placeholder="Update your age"
            onChange={(e) => setAge(e.target.value)}
            min="0"
            required
            value={age}
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit
        </button>
      </form>
    </div>
  );
};

export default UpdateUser;
