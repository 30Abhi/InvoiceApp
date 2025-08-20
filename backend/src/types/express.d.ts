import { LooseAuthProp } from '@clerk/clerk-sdk-node';

// This declares a global module modification.
declare global {
  namespace Express {
    // This merges our 'auth' property into the existing Request interface.
    interface Request {
      auth: any;
    }
  }
}
