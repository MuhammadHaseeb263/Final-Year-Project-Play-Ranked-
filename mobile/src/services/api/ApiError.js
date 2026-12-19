/**
 * One error shape for the whole app, whether it came from the network, the backend or the mock.
 * Backend error body: { code, message, details: [{ field, message }] }.
 */
export default class ApiError extends Error {
  constructor({ status = 0, code = 'UNKNOWN', message = 'Something went wrong', details = [] }) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }

  /** Converts details into { field: message } so forms can show errors under each input. */
  get fieldErrors() {
    return Object.fromEntries(this.details.filter((d) => d.field).map((d) => [d.field, d.message]));
  }

  static fromAxios(error) {
    if (error.response) {
      const { status, data } = error.response;
      return new ApiError({ status, code: data?.code, message: data?.message, details: data?.details });
    }
    return new ApiError({
      code: 'NETWORK_ERROR',
      message: 'Cannot reach the server. Check your connection and try again.',
    });
  }
}
