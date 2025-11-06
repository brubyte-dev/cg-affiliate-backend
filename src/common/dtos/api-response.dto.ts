export class ApiResponseDto {
  public message: string;
  public error?: string;

  public constructor(message: string, error?: string) {
    this.message = message;
    this.error = error || null;
  }
}
