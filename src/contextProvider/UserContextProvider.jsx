import { useState } from "react";
import { UserContext } from "./UserContext";

const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState({ name: "Rana Islam", roll: 20 });
  
  function handleClick() {
    setUser({ ...user, roll: user.roll + 1 });
  }

  return (
   <UserContext.Provider value={{user,setUser, handleClick}}>
      {children}
   </UserContext.Provider>
  );
};
export default UserContextProvider;
