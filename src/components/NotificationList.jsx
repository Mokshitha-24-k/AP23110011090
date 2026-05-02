import { Card, CardContent, Typography, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import "./NotificationList.css";

function NotificationList({ notifications, onDelete, onToggleImportant }) {
  return (
    <>
      {notifications.map((n) => (
        <Card key={n.id} className={`card ${n.important ? "important" : ""}`}>
          <CardContent className="card-content">

            {/* LEFT SIDE */}
            <div className="left">

              {/* ⭐ STAR TOGGLE */}
              <IconButton onClick={() => onToggleImportant(n.id)}>
                {n.important ? (
                  <StarIcon className="star" />
                ) : (
                  <StarBorderIcon className="star-outline" />
                )}
              </IconButton>

              <Typography>{n.text}</Typography>
            </div>

            {/* DELETE */}
            <IconButton onClick={() => onDelete(n.id)}>
              <DeleteIcon className="delete-icon" />
            </IconButton>

          </CardContent>
        </Card>
      ))}
    </>
  );
}

export default NotificationList;