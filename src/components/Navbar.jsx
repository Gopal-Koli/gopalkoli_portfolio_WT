import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Eductaion",
  "Contact",
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        Gopal Koli<span>.</span>
      </a>
      <button
      className="menu-btn"
      onClick={()=>setOpen(!open)}
      >
        {open ? <X/>:<Menu />}
        </button>

        <div className={`nav-links ${open ? "active" : "" }`}>
            {links.map((link)=>(
                <a
                key={link}
                href={`${link.toLowerCase()}`}
                onClick={()=>setOpen(false)}
                >
                    {link}
                    </a>
            ))}
            </div>
            <a href="#contact" className="nav-button">
            Let's Talk
            </a>

    </nav>


  );
}

export default Navbar;