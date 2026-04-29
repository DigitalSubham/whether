import express from "express";
import analyticsRoute from "../v1/analytics/analytics.route";

const router = express.Router();
router.use("/analytics", analyticsRoute);

export default router;
