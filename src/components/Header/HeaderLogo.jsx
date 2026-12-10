import { Link } from "react-router-dom";
import logo from "../../assets/logojpg.jpg";

function HeaderLogo({ onLogoClick }) {
  return (
    <Link
      to="/"
      onClick={onLogoClick}
      className="flex shrink-0 items-center gap-3 focus:outline-none"
    >
      <div className="h-11 w-15 overflow-hidden rounded-md bg-[#dfd2c3] ring-1 ring-[#3b2316]/10 sm:h-12 sm:w-16 dark:ring-[#f5ebe0]/15">
        <img
          src={logo}
          alt="Coffee Shop Logo"
          className="h-full w-full scale-115 object-cover"
        />
      </div>
      <span className="hidden text-lg font-bold tracking-tight text-[#2c1810] sm:inline dark:text-[#f5ebe0]">
        Coffee House
      </span>
    </Link>
  );
}

export default HeaderLogo;
