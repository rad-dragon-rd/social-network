import { NavLink } from 'react-router-dom';
import './navbar.css';

function Navbar() {
  return (
    <div className='navbar'>
      <label htmlFor="nav-togool-checkbox" className='nav-togool'>
        <i class="fa-solid fa-bars fa-2x"></i>
      </label>
      <NavLink to="/profile" className="navbar-link"><i class="fa-solid fa-user"></i><span>Профиль</span></NavLink>
      <NavLink to="/friends" className="navbar-link"><i class="fa-solid fa-people-group"></i><span>Друзья</span></NavLink>
      <NavLink to="/dialogs" className="navbar-link"><i class="fa-solid fa-comment"></i><span>Сообщения</span></NavLink>
      <NavLink to="/popular" className="navbar-link"><i class="fa-solid fa-compass"></i><span>Популярное</span></NavLink>
    </div>


  );
}

export default Navbar;