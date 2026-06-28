import Fastify from "fastify";
import { createServer } from "node:http";
import { Server } from "socket.io";

const app = Fastify({
    logger: true,
});
app.get("/", (req, res) => {
    res.send("hello from server!!");
});
// const httpServer = createServer(app.server);

const io = new Server(app.server, {
    cors: {
        origin: "*",
    },
});

io.on("connection", () => {
    console.log("connected to websocket");
});

io.on("connection", (socket) => {
    console.log("User connected to socket", socket.id);

    socket.on("message", (data) => {
        io.emit("message", data);
    });
});

app.server.listen({ port: 3000 });
