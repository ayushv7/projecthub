import { Link, NavLink } from "react-router-dom";
function Sidebar() {
  const NAV_ITEMS = [
    { name: "Dashboard", path: "/" },
    { name: "Projects", path: "/projects" },
  ];
  return (
    <>
      <aside>
        <nav>
          {NAV_ITEMS.map((navs) => (
            <NavLink key={navs.name} to={navs.path}>
              {navs.name}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
