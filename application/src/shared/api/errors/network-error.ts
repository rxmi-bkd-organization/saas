export class NetworkError extends Error {
  constructor() {
    super("Server unreachable");
  }
}
