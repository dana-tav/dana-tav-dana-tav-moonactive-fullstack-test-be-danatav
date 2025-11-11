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
exports.connectToDB = exports.client = void 0;
const mongoose_1 = require("mongoose");
const { MongoClient } = require('mongodb');
const USER_NAME = "user_name";
const PASS = "password";
const URI = `mongodb+srv://${USER_NAME}:${PASS}@operationscluster.64btjvn.mongodb.net/operations?retryWrites=true&w=majority`;
exports.client = new MongoClient(URI);
function connectToDB() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield mongoose_1.default.connect(URI, {
                serverSelectionTimeoutMS: 10000,
            });
            console.log("Successfully connected to MongoDB with Mongoose");
        }
        catch (error) {
            console.error("Cannot connect to MongoDB:", error);
            process.exit(1);
        }
    });
}
exports.connectToDB = connectToDB;
//# sourceMappingURL=dbConnection.js.map