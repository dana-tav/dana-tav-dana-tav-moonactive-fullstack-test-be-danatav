import { Request, Response } from 'express';
import { fetchPromotionsBulk } from '../features/promotions/promotionDao';
import { connectToDB, client } from '../config/dbConnection';
import mongoose, { ObjectId } from 'mongoose';

const express = require('express');
const router = express.Router();


router.get('/promotions', async (req: Request, res: Response) => {
    try {
        const lastPromotionIdParam = req.query.lastId as string | undefined;
        const lastPromotionId = lastPromotionIdParam ? new mongoose.Types.ObjectId(lastPromotionIdParam) : undefined;
        const promotionsBulk = await fetchPromotionsBulk(lastPromotionId);
        return res.status(200).json(promotionsBulk);
    } catch (error) {
        console.error('Error fetching promotions:', error);
        return res.status(500).json({
            message: 'Failed to fetch promotions.',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});

export default router;