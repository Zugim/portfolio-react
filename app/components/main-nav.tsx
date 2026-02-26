import logo from "../assests/images/logo.svg";

export function MainNav() {
  return (
    <nav className="w-[80px] bg-background-navigation">
      <a href="#top">
        <img
          className="mx-auto mb-5 w-[48px] drop-shadow-md/20 drop-shadow-black"
          src={logo}
        />
      </a>
      <ul>
        <li>
          <a href="#about">About me</a>
        </li>
        <li>
          <a href="#skills">Skills</a>
        </li>
        <li>
          <a href="#work">Work</a>
        </li>
        <li>
          <a href="#top">Projects</a>
        </li>
      </ul>
    </nav>
  );
}
