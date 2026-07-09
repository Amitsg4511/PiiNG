import { app } from "./app.js";
async function startServer() {
    const portStr = process.env.PORT || "3001";
    const PORT = Number(portStr);
    try {
        app.listen({ port: PORT });
        app.log.info(`🚀 Server listening at ${PORT}`);
    }
    catch (err) {
        app.log.error(err);
        process.exit(1);
    }
}
startServer();
//# sourceMappingURL=index.js.map