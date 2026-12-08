import { app } from "./app";
import { env } from "./config/env";

app.listen(env.port, () => {
  console.log(`API démarrée sur le port ${env.port}`);
});