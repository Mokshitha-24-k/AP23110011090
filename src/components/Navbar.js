import { AppBar, Toolbar, Typography, TextField, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AddIcon from "@mui/icons-material/Add";
import "./Navbar.css";

function Navbar({ search, setSearch, onAddClick, toggleDrawer }) {
  return (
    <AppBar position="static" className="navbar">
      <Toolbar className="toolbar">

        {/* LEFT: Menu + Logo */}
        <div className="left-section">
          <IconButton onClick={toggleDrawer}>
            <MenuIcon />
          </IconButton>

          <Typography className="logo">Notification App</Typography>
        </div>

        {/* CENTER: Search */}
        <TextField
          size="small"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search"
        />

        {/* RIGHT: Add Button */}
        <IconButton onClick={onAddClick} className="add-icon">
          <AddIcon />
        </IconButton>

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;