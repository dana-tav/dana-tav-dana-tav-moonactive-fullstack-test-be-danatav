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
const promotionDao_1 = require("../features/promotions/promotionDao");
const mongoose_1 = require("mongoose");
const express = require('express');
const router = express.Router();
router.get('/promotions', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const lastPromotionIdParam = req.query.lastId;
        const lastPromotionId = lastPromotionIdParam ? new mongoose_1.default.Types.ObjectId(lastPromotionIdParam) : undefined;
        const promotionsBulk = yield (0, promotionDao_1.fetchPromotionsBulk)(lastPromotionId);
        return res.status(200).json(promotionsBulk);
    }
    catch (error) {
        console.error('Error fetching promotions:', error);
        return res.status(500).json({
            message: 'Failed to fetch promotions.',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
}));
exports.default = router;
//# sourceMappingURL=promotionsController.js.map