import React from "react";

export const ClerkProvider = ({ children }: { children: React.ReactNode }) => <>{children}</>;

export const useAuth = () => ({
  isLoaded: true,
  isSignedIn: true,
  userId: "user_mock_12345",
  sessionId: "sess_mock_123",
  getToken: async () => "mock-token",
});

export const useUser = () => ({
  isLoaded: true,
  isSignedIn: true,
  user: {
    id: "user_mock_12345",
    fullName: "Mock User",
    firstName: "Mock",
    lastName: "User",
    imageUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mock",
    primaryEmailAddress: { emailAddress: "mock@example.com" },
    publicMetadata: { onboardingComplete: true },
  },
});

export const useClerk = () => ({
  signOut: () => console.log("Mock sign out"),
  openUserProfile: () => console.log("Mock open user profile"),
});

export const SignInButton = ({ children }: { children?: React.ReactNode }) => <button>{children || "Sign In"}</button>;
export const SignedIn = ({ children }: { children: React.ReactNode }) => <>{children}</>;
export const SignedOut = ({ children }: { children: React.ReactNode }) => null;
export const UserButton = () => <div style={{width: 32, height: 32, borderRadius: '50%', background: '#ccc'}} title="Mock User" />;
