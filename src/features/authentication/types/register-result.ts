export type RegisterResult =
  | {
      success: true;
    }
  | { success: false; errors: Record<string, string[]> };
