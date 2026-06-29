const dotenv = require('dotenv');
const { app, connectDB } = require('./src/app');
const dns = require("dns");
// Force public DNS servers
dns.setServers(["8.8.8.8", "1.1.1.1"]);

console.log("DNS servers:", dns.getServers());

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();




