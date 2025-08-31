import app from "./app";
import dotenv from "dotenv";

dotenv.config({
  path: "./env",
});

const port = process.env["PORT"] || 8000;

// Create server instance to handle graceful shutdown
const server = app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
});

// Track active connections
const connections = new Set<any>();

server.on("connection", (connection) => {
  connections.add(connection);
  connection.on("close", () => {
    connections.delete(connection);
  });
});

// Graceful shutdown function
const gracefulShutdown = (signal: string) => {
  console.log(`\n${signal} received. Starting graceful shutdown...`);

  // Stop accepting new connections
  server.close((err) => {
    if (err) {
      console.error("Error during server close:", err);
      process.exit(1);
    }

    console.log("Server closed. Closing remaining connections...");

    // Close all remaining connections
    connections.forEach((connection) => {
      connection.destroy();
    });

    console.log("All connections closed. Shutting down gracefully.");
    process.exit(0);
  });

  // Force shutdown after 30 seconds if graceful shutdown fails
  setTimeout(() => {
    console.error(
      "Could not close connections in time, forcefully shutting down"
    );
    process.exit(1);
  }, 30000);
};

// Handle different termination signals
process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

// Handle uncaught exceptions
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
  gracefulShutdown("Uncaught Exception");
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
  gracefulShutdown("Unhandled Rejection");
});
