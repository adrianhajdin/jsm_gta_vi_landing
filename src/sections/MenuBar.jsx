import React,{ useState } from 'react'

const MenuBar = () => {
    const [isOpen, setisopen] = useState(false);

  const handleToggle = () => {
    setisopen(prev => !prev);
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
