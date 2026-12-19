import type { Request, Response, NextFunction } from "express";

export function asyncHandler<T = Record<string, unknown>>(
  controller: (
    req: Request<T>,
    res: Response,
    next: NextFunction,
  ) => Promise<void>,
) {
  return function (req: Request<T>, res: Response, next: NextFunction) {
    try {
      controller(req, res, next).catch(next);
    } catch (error) {
      res.status(500).json({
        message: "Internal Server Error",
        error: error instanceof Error ? error.message : String(error),
      });
    }
  };
}
