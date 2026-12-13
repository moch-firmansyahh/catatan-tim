import { app } from "./app";
import { env } from "./config/env";

app.listen(env.port, () => {
  console.info(
    `[${env.appName}] Server berjalan di http://localhost:${env.port} (env: ${env.nodeEnv})`
  );
});
