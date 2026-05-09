import { useParams, useNavigate } from "react-router-dom";

import users from "../data/users";

function UserDetail() {

  const { id } = useParams();

  const navigate = useNavigate();

  const user = users.find(
    (u) => u.id === parseInt(id)
  );

  return (

    <div className="page">

      <h1>User Details</h1>

      <h3>{user.name}</h3>

      <p>{user.email}</p>

      <button onClick={() => navigate("/users")}>
        Go Back
      </button>

    </div>

  );
}

export default UserDetail;