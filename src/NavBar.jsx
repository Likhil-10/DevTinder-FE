const NavBar = () => {
  return (
    <section id="center">
      <div className="navbar bg-primary shadow-sm">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl"> DevTinder</a>
        </div>
        <div className="flex gap-2">
          <div className="dropdown dropdown-end">
            <div className="avatar avatar-online">
              <div className="w-10 rounded-full">
                <img
                  alt="Tailwind-CSS-Avatar-component"
                  src="https://img.daisyui.com/images/profile/demo/spiderperson@192.webp"
                />
              </div>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a className="justify-between">
                  Profile
                  <span className="badge">New</span>
                </a>
              </li>
              <li>
                <a>Settings</a>
              </li>
              <li>
                <a>Logout</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
export default NavBar;
