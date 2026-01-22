# Event Emitter in Node.js - Microservice Logging Demo

A practical demonstration of Node.js EventEmitter pattern for building decoupled microservices with centralized logging.

## What You'll Learn

- How to use Node.js built-in `EventEmitter` class
- Implementing a centralized event bus (pub/sub pattern)
- Decoupling services using event-driven architecture
- Building a simple logging system that listens for events

## Project Structure

```
event_emitter/
├── index.js              # Entry point - runs the demo
├── eventBus.js           # Singleton EventEmitter instance (the event bus)
├── logger.js             # Subscriber that listens for LOG_EVENT
├── logs.json             # Generated log file
└── services/
    ├── userService.js    # User service - emits info/error logs
    └── productService.js # Product service - emits warning logs
```

## How It Works

### 1. Event Bus (`eventBus.js`)

A singleton instance of EventEmitter that acts as a central communication channel:

```javascript
const EventEmitter = require("events");

class EventBus extends EventEmitter {}

module.exports = new EventBus();
```

### 2. Publisher - User Service (`services/userService.js`)

Services emit events without knowing who's listening:

```javascript
const eventBus = require("../eventBus");

const createUser = (name) => {
  eventBus.emit("LOG_EVENT", {
    service_name: "UserService",
    log_level: "info",
    message: `User ${name} created`,
  });
};
```

### 3. Subscriber - Logger (`logger.js`)

The logger subscribes to events and processes them:

```javascript
eventBus.on("LOG_EVENT", (log) => {
  // Process and persist the log
});
```

## Running the Demo

```bash
node index.js
```

This will:

1. Clear any existing logs
2. Initialize the logger (subscriber)
3. Call `createUser()` - emits an info log
4. Call `failUserAction()` - emits an error log
5. Both events are captured and written to `logs.json`

## Sample Output

```json
[
  {
    "timestamp": 1705934521234,
    "service_name": "UserService",
    "log_level": "info",
    "message": "User undefined created"
  },
  {
    "timestamp": 1705934521235,
    "service_name": "UserService",
    "log_level": "error",
    "message": "Failed to create user"
  }
]
```

## Key Concepts

| Concept          | Description                                                  |
| ---------------- | ------------------------------------------------------------ |
| **EventEmitter** | Node.js built-in class for handling events                   |
| **Event Bus**    | Centralized channel for publishing and subscribing to events |
| **Publisher**    | Component that emits events (doesn't know about subscribers) |
| **Subscriber**   | Component that listens for and handles events                |
| **Decoupling**   | Services don't depend on each other directly                 |

## Why Use This Pattern?

- **Loose Coupling**: Services don't need to know about each other
- **Scalability**: Easy to add new subscribers without modifying publishers
- **Single Responsibility**: Each service focuses on its own task
- **Testability**: Services can be tested in isolation

## Extending This Demo

You could add:

- Multiple services emitting different events
- Multiple loggers (console, file, database)
- Event filtering by log level
- Async event handlers

## Resources

- [Node.js Events Documentation](https://nodejs.org/api/events.html)
- [EventEmitter API Reference](https://nodejs.org/api/events.html#class-eventemitter)
