// Call.ts
// Represents a single incoming call

export interface Call {
  id: number;
  clientName: string;
  reason: string;
  waitTime: number; // in seconds
}
