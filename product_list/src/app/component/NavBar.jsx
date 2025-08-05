import Link from "next/link";
import React from "react";

const NavBar = () => {
  return (
    <>
      <div>
        <ul className="flex gap-3 justify-center bg-blue-500 text-white py-2 ">
          <Link href="/">
            <li>Home</li>
          </Link>
          <Link href="/about">
            <li>About Us</li>
          </Link>
          <li>Contact</li>
        </ul>
      </div>
    </>
  );
};

export default NavBar;
