export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string
  ) {
    super(message);
    this.name = "AppError";
  }

  static badRequest(message: string) {
    return new AppError(400, message);
  }

  static notFound(resource: string) {
    return new AppError(404, `${resource} not found`);
  }
}
