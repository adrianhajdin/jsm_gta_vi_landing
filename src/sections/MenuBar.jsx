import React, { useState } from 'react'

const MenuBar = () => {
    const [isOpen, setisOpen] = useState(false);

  const handleToggle = () => {
    setisOpen(prev => !prev);
}

  return (
    <>
      <div className="menu-bar" onClick={handleToggle}>
          <div className={`first-bar ${isOpen ? 'open' : 'closed' }`}></div>
          <div className={`second-bar ${isOpen ? 'open' : 'closed'}`}></div>
        </div>
    </>
  )
}

export default MenuBar
