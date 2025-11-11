import * as express from 'express'
import * as dotenv from 'dotenv'
import mongoose from 'mongoose';
import * as http from "http";
import { Server as SocketIOServer } from "socket.io";
import promotionsController from './controller/promotionsController';
import { connectToDB, client } from './config/dbConnection';
import { listenToPromotions } from "./features/promotions/promotionListener";

dotenv.config();

const app: express.Application = express();
const port = process.env.PORT || 8000;

const server = http.createServer(app);

const io = new SocketIOServer(server, {
    cors: {
      origin: "http://localhost:3000", 
    },
});

(async () => {
    await connectToDB(); 

    app.use("/", promotionsController);

    app.get('/', (req: express.Request, res: express.Response) => {
        res.send('Welcome to Express & TypeScript Server');
    });

    const promotionsEmitter = listenToPromotions();

    promotionsEmitter.on("promotion:new", (promotion) => {
      console.log("New promotion created in the DB: ", promotion.promotionName);
      io.emit("promotion:new", promotion);
    });

    promotionsEmitter.on("promotion:update", (update) => {
      console.log("Promotion updated in the DB: ", update._id);
      io.emit("promotion:update", update);
    });

    promotionsEmitter.on("promotion:delete", (deleted) => {
      console.log("Promotion deleted from DB: ", deleted._id);
      io.emit("promotion:delete", deleted);
    });

    io.on("connection", (socket) => {
        console.log(`Client connected: ${socket.id}`);
    
        socket.on("disconnect", () => {
          console.log(`Client disconnected: ${socket.id}`);
        });
    });

    server.listen(port, () => {
        console.log(`Server is Running at http://localhost:${port}`);
    });

    process.on("SIGINT", async () => {
        console.log("Closing connection");
        await mongoose.connection.close();
        server.close();
        process.exit(0);
    });

})();