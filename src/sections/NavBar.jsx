import { useState } from "react"
import MenuBar from "./MenuBar";

const NavBar = () => {

  return (
    <nav>
        <img src="/images/nav-logo.svg" className="scale-90" />
        <MenuBar />
      </nav>
  )
}

export default NavBar