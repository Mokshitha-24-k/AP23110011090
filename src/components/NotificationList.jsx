import { Card, CardContent, Typography, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import "./NotificationList.css";

function NotificationList({ notifications, onDelete, onToggleImportant }) {
  return (
    <>
      {notifications.map((n) => (
        <Card key={n.id} className="card">
          <CardContent className="card-content">

            <div className="left">
              <IconButton onClick={() => onToggleImportant(n.id)}>
                {n.important ? (
                  <StarIcon className="star" />
                ) : (
                  <StarBorderIcon className="star-outline" />
                )}
              </IconButton>

              <Typography>{n.Message || n.text}</Typography>
            </div>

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