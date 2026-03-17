import { useNavigate } from "react-router-dom";

function Header({ role }) {

  const navigate = useNavigate();

  const logout = () => {
    navigate("/");
  };

  return (

    <div style={{
      background:"#0D47A1",   // Header Ink Blue
      color:"white",
      padding:"15px 25px",
      display:"flex",
      justifyContent:"space-between",
      alignItems:"center"
    }}>

      <h2 style={{
        fontWeight:"bold",
        letterSpacing:"1px"
      }}>
        Ticketing Portal
      </h2>

      <button
        onClick={logout}
        style={{
          background:"#1565C0",
          border:"none",
          color:"white",
          padding:"8px 16px",
          borderRadius:"6px",
          cursor:"pointer",
          fontWeight:"bold"
        }}
      >
        Logout
      </button>

    </div>

  );

}

export default Header;