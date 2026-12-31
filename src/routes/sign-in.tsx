import { PasswordInput } from "@/components/password-input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth/auth-client";
import {
  isTwoFactorRedirect,
  storeTwoFactorMethods,
} from "@/lib/auth/two-factor-methods";
import { FaGoogle } from "react-icons/fa";
import { Link, createFileRoute, useRouter } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

export const Route = createFileRoute("/sign-in")({
  component: SignIn,
});

function SignIn() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSignIn = async (e: React.SubmitEvent) => {
    e.preventDefault();

    setIsLoading(true);
    setError("");

    try {
      const { data, error } = await authClient.signIn.email({
        email: formData.email,
        password: formData.password,
      });

      if (error) {
        setError(
          error.status === 401
            ? "Incorrect email or password."
            : error.status === 429
              ? "Too many attempts. Please wait a moment and try again."
              : "An error occurred. Please try again.",
        );
        return;
      }

      // No session yet: the second step creates it.
      if (isTwoFactorRedirect(data)) {
        storeTwoFactorMethods(data.twoFactorMethods);
        await router.navigate({ to: "/two-factor" });
        return;
      }

      // Drop anything cached for a previous account.
      queryClient.clear();
      await router.navigate({ to: "/" });
    } catch {
      setError("An error occured. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setError("");
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });

    if (error) {
      setError("An error occured. Please try again");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-dvh p-4 flex items-center justify-center bg-background">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xl">𝕏</span>
          </div>
          <CardTitle className="text-2xl">Sign in to Twitter</CardTitle>
          <CardDescription>
            Enter your credentials to access your account
          </CardDescription>
        </CardHeader>

        <CardContent>
          {error && (
            <div className="p-3 text-sm text-red-600 bg-red-50 dark:text-red-300 dark:bg-red-950/50 rounded-md mb-4">
              {error}
            </div>
          )}
          <div className="space-y-3 mb-6">
            <Button
              className="w-full h-12 bg-white border border-gray-300 text-black hover:bg-gray-50 dark:bg-transparent dark:border-input dark:text-foreground dark:hover:bg-muted"
              onClick={handleGoogleSignIn}
            >
              <FaGoogle className="w-5 h-5 mr-2" />
              Sign in with Google
            </Button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">
                or
              </span>
            </div>
          </div>

          <form className="space-y-4" onSubmit={handleSignIn}>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <PasswordInput
                id="password"
                name="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90"
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link to={"/sign-up"} className="text-primary hover:underline">
                {" "}
                Sign up
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
