# Notification System Design

## 1. Overview

This system allows users to create, view, and delete notifications. It also integrates a logging middleware to track important actions such as adding or deleting notifications.

---

## 2. Components

### Frontend (React)

* Input field to enter notification message
* Button to add notification
* List to display notifications
* Delete button for each notification

### Logging Middleware

* Function: `Log(stack, level, package, message)`
* Sends logs to external API (or logs locally if API fails)

---

## 3. Data Flow

1. User enters a message
2. Clicks "Add"
3. Notification is stored in state
4. UI updates and displays notification
5. Logging middleware logs the event

---

## 4. Architecture

User → React UI → State Management → Logging Middleware → API (if available)

---

## 5. Logging Strategy

* Logs are generated for:

  * App initialization
  * Adding notification
  * Deleting notification

Example:

```
Log("frontend", "info", "component", "Notification added")
```

---

## 6. Error Handling

* API failures are handled gracefully
* Logging continues even if API is unavailable
* Console logs are used as fallback

---

## 7. Conclusion

This system demonstrates:

* Clean component structure
* State management using React hooks
* Logging middleware integration
* Basic system design understanding
