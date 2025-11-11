"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listenToPromotions = void 0;
const events_1 = require("events");
const promotionTable_1 = require("./promotionTable");
const listenToPromotions = () => {
    const eventEmitter = new events_1.EventEmitter();
    const changeStream = promotionTable_1.Promotion.watch();
    changeStream.on('change', (change) => {
        switch (change.operationType) {
            case 'insert':
                eventEmitter.emit('promotion:new', change.fullDocument);
                break;
            case 'update':
                eventEmitter.emit('promotion:update', Object.assign({ _id: change.documentKey._id }, change.updateDescription.updatedFields));
                break;
            case 'delete':
                eventEmitter.emit('promotion:delete', {
                    _id: change.documentKey._id,
                });
                break;
        }
    });
    changeStream.on('error', (err) => {
        console.error('Change stream error:', err);
    });
    return eventEmitter;
};
exports.listenToPromotions = listenToPromotions;
//# sourceMappingURL=promotionListener.js.map