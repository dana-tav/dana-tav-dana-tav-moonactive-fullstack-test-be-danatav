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
exports.fetchPromotionsBulk = void 0;
const promotionTable_1 = require("./promotionTable");
const BULK_SIZE = 20;
const fetchPromotionsBulk = (lastId) => __awaiter(void 0, void 0, void 0, function* () {
    const query = lastId ? { _id: { $lt: lastId } } : {};
    const promotions = yield promotionTable_1.Promotion.find(query)
        .sort({ _id: -1 })
        .limit(BULK_SIZE);
    const lastPromotionId = promotions.length ? promotions[promotions.length - 1]._id : null;
    const hasNext = promotions.length === BULK_SIZE;
    return {
        promotions,
        lastPromotionId,
        hasNext,
    };
});
exports.fetchPromotionsBulk = fetchPromotionsBulk;
//# sourceMappingURL=promotionDao.js.map