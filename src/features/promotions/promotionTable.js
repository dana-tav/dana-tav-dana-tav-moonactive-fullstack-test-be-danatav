"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Promotion = void 0;
const mongoose_1 = require("mongoose");
const promotionSchema = new mongoose_1.Schema({
    promotionName: { type: String, required: true },
    type: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    userGroupName: { type: String, required: true },
});
exports.Promotion = mongoose_1.default.model("Promotion", promotionSchema);
//# sourceMappingURL=promotionTable.js.map