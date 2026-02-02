import { createDb } from "./db.js";
import { createApp } from "./app.js";

const PORT = Number(process.env.PORT) || 3000;

const db = createDb();
const app = createApp(db);

app.listen(PORT, "0.0.0.0", () => {
	console.log(`[api] http://localhost:${PORT}`);
});