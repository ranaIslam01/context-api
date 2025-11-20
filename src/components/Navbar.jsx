import { NavLink } from "react-router-dom";

const navbarData = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "Contact",
    path: "/contact",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
];

const Navbar = () => {
  return (
    <div>
      <ul>
        {navbarData.map((nav) => {
          return (
            <li key={nav.id}>
              <NavLink to={nav.path}> {nav.name} </NavLink>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Navbar;
