const express = require("express");
const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Docker Demo App</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }
        
        .container {
          background: white;
          border-radius: 20px;
          padding: 60px 40px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          text-align: center;
          max-width: 600px;
          animation: fadeIn 0.8s ease-in;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .rocket {
          font-size: 80px;
          animation: bounce 2s infinite;
          display: inline-block;
        }
        
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        
        h1 {
          color: #333;
          font-size: 2.5rem;
          margin: 20px 0;
          font-weight: 700;
        }
        
        .subtitle {
          color: #666;
          font-size: 1.2rem;
          margin-bottom: 30px;
        }
        
        .badge {
          display: inline-block;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 12px 30px;
          border-radius: 50px;
          font-weight: 600;
          font-size: 1rem;
          margin-top: 20px;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        }
        
        .info {
          margin-top: 40px;
          padding-top: 30px;
          border-top: 2px solid #f0f0f0;
        }
        
        .info-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 15px 0;
          padding: 10px;
          background: #f8f9fa;
          border-radius: 8px;
        }
        
        .info-label {
          color: #666;
          font-weight: 600;
        }
        
        .info-value {
          color: #333;
          font-family: monospace;
          background: #e9ecef;
          padding: 5px 10px;
          border-radius: 4px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="rocket">🚀</div>
        <h1>Hello from Adeola</h1>
        <p class="subtitle">This is simple app Docker. Congrats!</p>
        <div class="badge">✓ Container Active</div>
        
        <div class="info">
          <div class="info-item">
            <span class="info-label">Port</span>
            <span class="info-value">3000</span>
          </div>
          <div class="info-item">
            <span class="info-label">Runtime</span>
            <span class="info-value">Node.js + Express</span>
          </div>
          <div class="info-item">
            <span class="info-label">Status</span>
            <span class="info-value">🟢 Online</span>
          </div>
        </div>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});
