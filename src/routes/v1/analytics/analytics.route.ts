import express from "express";
import { getCitiesAnalytics, getCityAnalytics } from "../../../controller/v1/analytics";

const router = express.Router();

router.post("/cities", getCitiesAnalytics);
router.get("/city/:name", getCityAnalytics);

export default router;
