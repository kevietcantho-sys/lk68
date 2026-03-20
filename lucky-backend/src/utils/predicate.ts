import { APIException } from "src/exceptions";

export function predicate(bool: boolean, message?: string) {
  if (!bool) {
    throw new APIException(message || 'Info Error');
  }
}
