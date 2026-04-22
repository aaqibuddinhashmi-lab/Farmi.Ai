import { Request, Response, NextFunction } from "express";
import { getAuth } from "@clerk/express";
import { ApiError } from "../utils/api-error.js";

/**
 * Middleware that extracts and validates the Clerk userId from the request,
 * then attaches it as `req.uid`. Must be used AFTER `clerkMiddleware()`.
 */
export const requireAuthWithUser = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  // Use mocked userId if available (for local development without Clerk keys)
  let userId = (req as any).auth?.userId;

  if (!userId) {
    try {
      const auth = getAuth(req);
      userId = auth.userId;
    } catch (error) {
      // If getAuth fails (e.g. because of missing keys), we stay with undefined userId
    }
  }

  if (!userId) {
    throw ApiError.unauthorized("Authentication required");
  }

  req.uid = userId;
  next();
};
