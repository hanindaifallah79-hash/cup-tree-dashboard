import logo from "../assets/logo.jpg";
function Header({onToggleSideBar}) {
  return (
<div className="header">
  <div className="header-logo">
        <img src={logo} alt="logo" />
      </div>
    <button className="toggle-btn" onClick={onToggleSideBar}> Menu</button>
</div>
   
  );
}

export default Header;
