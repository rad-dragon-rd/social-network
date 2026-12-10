import { NavLink } from 'react-router-dom';
import './header.css';
import React from "react";
import logo from "../../img/Untitled_logo_3_free-file-Photoroom -1-.png"

let postText = React.createRef()

function Header(props) {
  function onHeaderChange(){
    props.dispatch({type: "ON-HEADER-CHANGE", text: postText.current.value})
}
  return (
    <header className='header'>
      <div className='header-container'>
        <a href="#main-div" className='header-link'><img src={logo} alt="" /></a>
        <div className='header-center'>
          <input onChange={onHeaderChange} ref={postText} type="text" placeholder='Поиск' className='header-input' />
          <div className='header-search'>
            <i class="fa-solid fa-magnifying-glass"></i>
          </div>
        </div>
        <div className='header-right'>
          <NavLink to="/profile" className="header-right-link"><i class="fa-solid fa-user"></i></NavLink>
          <NavLink to="/friends" className="header-right-link"><i class="fa-solid fa-people-group"></i></NavLink>
          <NavLink to="/dialogs" className="header-right-link"><i class="fa-solid fa-comment"></i></NavLink>
          <NavLink to="/popular" className="header-right-link"><i class="fa-solid fa-compass"></i></NavLink>
        </div>
      </div>
    </header>
  );
}

export default Header;