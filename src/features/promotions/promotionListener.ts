// import { ChangeStream } from 'mongodb';
import { EventEmitter } from 'events';
import { IPromotion, Promotion } from './promotionTable';

export const listenToPromotions = (): EventEmitter => {
    const eventEmitter = new EventEmitter();

    const changeStream = Promotion.watch();

    changeStream.on('change', (change) => {
        switch (change.operationType) {
            case 'insert':
                eventEmitter.emit('promotion:new', change.fullDocument);
                break;
            case 'update':
                eventEmitter.emit('promotion:update', {
                    _id: change.documentKey._id,
                    ...change.updateDescription.updatedFields,
                });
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
