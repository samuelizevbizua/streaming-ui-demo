import headerStyles from "../styles/Header.module.css";

const Header = ({ sign }) => {
  return (
    <header className={headerStyles.header}>
      <h1>STREAMING UI</h1>
      {sign && <span aria-label="Demo interface" style={{ border: "1px solid currentColor", borderRadius: 4, padding: "6px 10px", fontSize: 13 }}>UI DEMO</span>}
    </header>
  );
};

export default Header;
