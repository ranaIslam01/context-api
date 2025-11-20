import React, { useContext } from 'react';
import { UserContext } from '../../contextProvider/UserContext';

const Contact = () => {
   const {user, setuser} = useContext(UserContext);
   return (
      <div>
         <h1>Contact section</h1>
         <h2>{user.name}</h2>
         
      </div>
   );
};

export default Contact;