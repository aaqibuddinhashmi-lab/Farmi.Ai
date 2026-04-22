export const auth = async () => ({
  userId: "user_mock_12345",
  sessionId: "sess_mock_123",
  getToken: async () => "mock-token",
  isAuthenticated: true,
  sessionClaims: { metadata: { onboardingComplete: true } },
  redirectToSignIn: () => null,
});

export const clerkClient = {
  users: {
    getUser: async () => ({ id: "user_mock_12345", publicMetadata: { onboardingComplete: true } }),
    updateUserMetadata: async () => ({}),
  }
};

export const clerkMiddleware = (handler: any) => handler;
export const createRouteMatcher = (routes: any[]) => () => false;
