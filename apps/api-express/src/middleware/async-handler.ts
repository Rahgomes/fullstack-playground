import { Request, Response, NextFunction } from "express";

/**
 * Wraps async route handlers to forward errors to Express error middleware.
 * Avoids repetitive try/catch in every route.
 */
export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<void>
) {
  return (req: Request, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next);
  };
}
