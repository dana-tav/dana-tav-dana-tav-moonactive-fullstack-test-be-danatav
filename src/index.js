"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const dotenv = require("dotenv");
const mongoose_1 = require("mongoose");
const http = require("http");
const socket_io_1 = require("socket.io");
const promotionsController_1 = require("./controller/promotionsController");
const dbConnection_1 = require("./config/dbConnection");
const promotionListener_1 = require("./features/promotions/promotionListener");
dotenv.config();
const app = express();
const port = process.env.PORT || 8000;
const server = http.createServer(app);
const io = new socket_io_1.Server(server, {
    cors: {
        origin: "http://localhost:3000",
    },
});
(() => __awaiter(void 0, void 0, void 0, function* () {
    yield (0, dbConnection_1.connectToDB)();
    app.use("/", promotionsController_1.default);
    app.get('/', (req, res) => {
        res.send('Welcome to Express & TypeScript Server');
    });
    const promotionsEmitter = (0, promotionListener_1.listenToPromotions)();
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
    process.on("SIGINT", () => __awaiter(void 0, void 0, void 0, function* () {
        console.log("Closing connection");
        yield mongoose_1.default.connection.close();
        server.close();
        process.exit(0);
    }));
}))();
//# sourceMappingURL=index.js.map