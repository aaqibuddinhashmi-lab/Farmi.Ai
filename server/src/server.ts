import { env } from "./lib/config/env.js";
import app from "./app.js";
import { connectToDB } from "./lib/database/mongoose.js";

const PORT = env.PORT;

// Connect to database and start server
const startServer = async () => {
  try {
    await connectToDB();
    app.listen(PORT, () => {
      console.log(`[INFO] 🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("[ERROR] Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
