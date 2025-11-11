import { IPromotion, Promotion } from './promotionTable';
import mongoose from 'mongoose';

const BULK_SIZE = 100;

export interface PromotionsBulk {
    promotions: IPromotion[];
    lastPromotionId: any | null;
    hasNext: boolean;
}

export const fetchPromotionsBulk = async (lastId?: mongoose.Types.ObjectId): Promise<PromotionsBulk> => {

    const query = lastId ? { _id: { $lt: lastId } } : {};

    const promotions = await Promotion.find(query)
        .sort({ _id: -1 })
        .limit(BULK_SIZE);

    const lastPromotionId = promotions.length ? promotions[promotions.length - 1]._id : null;
    const hasNext = promotions.length === BULK_SIZE;

    return {
        promotions,
        lastPromotionId,
        hasNext,
    };
};