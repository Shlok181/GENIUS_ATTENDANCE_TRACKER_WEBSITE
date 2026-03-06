import express from "express";
import { createServer as createViteServer } from "vite";
import type { Request, Response } from "express";

const app = express();
const PORT = 3000;

// Enable trust proxy to correctly handle X-Forwarded-* headers
app.enable("trust proxy");

// Helper to get redirect URI
const getRedirectUri = (req: Request) => {
  const protocol = req.headers["x-forwarded-proto"] || req.protocol;
  const host = req.headers["x-forwarded-host"] || req.get("host");
  return `${protocol}://${host}/auth/callback`;
};

// API Routes
app.use(express.json()); // Ensure JSON body parsing is enabled

app.get("/api/auth/url", (req: Request, res: Response) => {
  const { provider } = req.query;
  const redirectUri = getRedirectUri(req);
  
  let authUrl = "";
  let clientId = "";
  let scope = "";
  let providerUrl = "";

  switch (provider) {
    case "google":
      clientId = process.env.GOOGLE_CLIENT_ID || "";
      scope = "email profile";
      providerUrl = "https://accounts.google.com/o/oauth2/v2/auth";
      // Fallback for demo/preview if no client ID is configured
      if (!clientId || clientId === "YOUR_GOOGLE_CLIENT_ID") {
        return res.json({ url: `/api/auth/mock?provider=google` });
      }
      authUrl = `${providerUrl}?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}&access_type=offline&prompt=consent`;
      break;
      
    case "github":
      clientId = process.env.GITHUB_CLIENT_ID || "";
      scope = "read:user user:email";
      providerUrl = "https://github.com/login/oauth/authorize";
      // Fallback for demo/preview if no client ID is configured
      if (!clientId || clientId === "YOUR_GITHUB_CLIENT_ID") {
        return res.json({ url: `/api/auth/mock?provider=github` });
      }
      authUrl = `${providerUrl}?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}`;
      break;

    case "apple":
      clientId = process.env.APPLE_CLIENT_ID || "";
      scope = "name email";
      providerUrl = "https://appleid.apple.com/auth/authorize";
      // Fallback for demo/preview if no client ID is configured
      if (!clientId || clientId === "YOUR_APPLE_CLIENT_ID") {
        return res.json({ url: `/api/auth/mock?provider=apple` });
      }
      authUrl = `${providerUrl}?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}&response_mode=form_post`;
      break;

    default:
      return res.status(400).json({ error: "Invalid provider" });
  }

  res.json({ url: authUrl });
});

// Mock Auth Route for Demo
app.get("/api/auth/mock", (req: Request, res: Response) => {
  const { provider } = req.query;
  const redirectUri = getRedirectUri(req);
  // Redirect back to the callback immediately with a mock code
  res.redirect(`${redirectUri}?code=mock_${provider}_code`);
});

// Callback Route
app.get("/auth/callback", async (req: Request, res: Response) => {
  const { code, error } = req.query;

  if (error) {
    return res.send(`
      <html>
        <body>
          <script>
            if (window.opener) {
              window.opener.postMessage({ type: 'OAUTH_ERROR', error: '${error}' }, '*');
              window.close();
            }
          </script>
          <p>Authentication failed: ${error}</p>
        </body>
      </html>
    `);
  }

  // In a real app, you would exchange the code for tokens here.
  // For this demo, we'll pass the code back to the client to simulate a successful login.
  // The client can then use this code to fetch user details (if we implemented that part).
  
  res.send(`
    <html>
      <body>
        <script>
          if (window.opener) {
            window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS', code: '${code}' }, '*');
            window.close();
          } else {
            window.location.href = '/';
          }
        </script>
        <p>Authentication successful. You can close this window.</p>
      </body>
    </html>
  `);
});

// Handle Apple's form_post response
app.post("/auth/callback", express.urlencoded({ extended: true }), async (req: Request, res: Response) => {
  const { code, error } = req.body;

  if (error) {
    return res.send(`
      <html>
        <body>
          <script>
            if (window.opener) {
              window.opener.postMessage({ type: 'OAUTH_ERROR', error: '${error}' }, '*');
              window.close();
            }
          </script>
          <p>Authentication failed: ${error}</p>
        </body>
      </html>
    `);
  }

  res.send(`
    <html>
      <body>
        <script>
          if (window.opener) {
            window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS', code: '${code}' }, '*');
            window.close();
          } else {
            window.location.href = '/';
          }
        </script>
        <p>Authentication successful. You can close this window.</p>
      </body>
    </html>
  `);
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve static files from dist
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
