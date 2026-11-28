export interface RequestFingerPrint {
  method: string;
  path: string;
  body: Record<string, unknown>;
}
