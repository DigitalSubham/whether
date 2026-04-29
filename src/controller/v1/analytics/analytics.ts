import { Request, Response, NextFunction } from "express";
import Analytics from "../../../sevices/v1/analytics";
import ErrorHandler from "../../../utils/error";

export const getCitiesAnalytics = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const cities = req.body.cities;
    const result = await new Analytics().getCitiesAnalytics(cities);
    return res.json(result);
  } catch (error) {
    next(error);
  }
};

export const getCityAnalytics = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const cityName = req.params.name as string;

    if (!cityName) {
      throw new ErrorHandler(400, "City name is required");
    }

    const result = await new Analytics().getCityAnalytics(cityName);
    return res.json(result);
  } catch (error) {
    next(error);
  }
};
