import { useState, useEffect } from "react";
import { registerUser, getAuthToken } from "./services/api";
import { setToken, Log } from "./logging_middleware/logger";

import Navbar from "./components/Navbar";
import NotificationList from "./components/NotificationList";

import {
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  IconButton,
  Drawer,
  List,
  ListItem
} from "@mui/material";

import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";

import "./App.css";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [isImportant, setIsImportant] = useState(false);
  const [showImportantOnly, setShowImportantOnly] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    try {
      let regData;
      try {
        regData = await registerUser({
          email: "mokshitha_kamatham@srmap.edu.in",
          name: "Kamatham Naga Sai Mokshitha",
          mobileNo: "6281157790",
          githubUsername: "Mokshitha-24-k",
          rollNo: "AP23110011090",
          accessCode: "QkbpxH"
        });
      } catch {}

      if (regData && regData.clientID) {
        const authData = await getAuthToken({
          email: "mokshitha_kamatham@srmap.edu.in",
          name: "Kamatham Naga Sai Mokshitha",
          rollNo: "AP23110011090",
          accessCode: "QkbpxH",
          clientID: regData.clientID,
          clientSecret: regData.clientSecret
        });

        setToken(authData.access_token);
        await Log("frontend", "info", "component", "App initialized");
      }
    } catch {}
  };

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  const toggleImportantStatus = (id) => {
    setNotifications(
      notifications.map((n) =>
        n.id === id ? { ...n, important: !n.important } : n
      )
    );

    Log("frontend", "info", "component", "Important toggled");
  };

  const handleAdd = () => {
    if (!message.trim()) return;

    const newNotification = {
      id: Date.now(),
      text: message,
      important: isImportant
    };

    setNotifications([newNotification, ...notifications]);

    Log("frontend", "info", "component", "Notification added");

    setMessage("");
    setIsImportant(false);
    setOpen(false);
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter((n) => n.id !== id));
    Log("frontend", "warn", "component", "Notification deleted");
  };

  const filtered = notifications.filter((n) => {
    const matchesSearch = n.text.toLowerCase().includes(search.toLowerCase());

    if (showImportantOnly) {
      return matchesSearch && n.important;
    }

    return matchesSearch;
  });

  // ⭐ COUNTS
  const totalCount = notifications.length;
  const importantCount = notifications.filter(n => n.important).length;

  return (
    <>
      <Navbar
        search={search}
        setSearch={setSearch}
        onAddClick={() => setOpen(true)}
        toggleDrawer={toggleDrawer}
      />

      {/* 🔥 DRAWER WITH COUNTS */}
      <Drawer open={drawerOpen} onClose={toggleDrawer}>
        <div className="drawer">
          <List>

            <ListItem
              button
              className="drawer-item"
              onClick={() => {
                setShowImportantOnly(false);
                toggleDrawer();
              }}
            >
              <span>All Notifications</span>
              <span className="count-badge">{totalCount}</span>
            </ListItem>

            <ListItem
              button
              className="drawer-item"
              onClick={() => {
                setShowImportantOnly(true);
                toggleDrawer();
              }}
            >
              <span>Important</span>
              <span className="count-badge">{importantCount}</span>
            </ListItem>

          </List>
        </div>
      </Drawer>

      <Container className="container">
        <NotificationList
          notifications={filtered}
          onDelete={deleteNotification}
          onToggleImportant={toggleImportantStatus}
        />
      </Container>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add Notification</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            placeholder="Enter notification..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <div className="important-toggle">
            <span>Mark as Important</span>
            <IconButton onClick={() => setIsImportant(!isImportant)}>
              {isImportant ? <StarIcon /> : <StarBorderIcon />}
            </IconButton>
          </div>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleAdd} variant="contained">
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default App;