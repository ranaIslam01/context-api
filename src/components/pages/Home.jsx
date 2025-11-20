import React, { useContext } from "react";
import { UserContext } from "../../contextProvider/UserContext";

const Home = () => {
  const { user, setUser, handleClick } = useContext(UserContext);

  return (
    <div>
      <h1>Home section {user.name}</h1>
      <p>{user.roll}</p>
      <button onClick={handleClick}>click me</button>
    </div>
  );
};

export default Home;
