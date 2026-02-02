"use client"; // required for forms and interactivity
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { CardContent } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");   
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null); // Inline error state
  const [options, setOptions] = useState<string[]>([]); // For dropdown options
  const [selectedOption, setSelectedOption] = useState<string>(""); // For selected dropdown value
  const router = useRouter();

  // Fetch options for the dropdown
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tenants`);
        if (!res.ok) {
          throw new Error("Failed to fetch options");
        }
        const data = await res.json();
        setOptions(data.options); // assuming data.options is an array
      } catch (err) {
        setError("Failed to load options");
        console.error(err);
      }
    };

    fetchOptions();
  }, []); // This will run on component mount

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null); // Clear previous error

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password,
            selectedOption, // Send selected option to backend
          }),
        }
      );

      let data: any = null;
      try {
        data = await res.json();
      } catch {
        // response is not JSON
      }

      if (!res.ok) {
        setError(data?.message || "Login failed");
        return; // exit early instead of throwing
      }

      if (!data?.token) {
        throw new Error("Invalid login response");
      }

      // Save token in localStorage
      localStorage.setItem("auth_token", data.token);

      router.push("/dashboard");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Unexpected error"); // Set inline error
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center text-2xl">Login</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <p className="text-sm text-red-600" aria-live="polite">
                {error}
              </p>
            )}

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                autoFocus
                type="email"
                name="email"
                id="email"
                placeholder="you@example.com"
                required
                value={email}  
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(null); // Clear error on input
                }}
              />
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                type="password"
                name="password"
                id="password"
                placeholder="********"
                required
                value={password}  
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(null); // Clear error on input
                }}
              />
            </div>

            {/* Dropdown Select */}
            <div>
              <Label htmlFor="option">Choose a Tenant</Label>
                
                <select
                id="option"
                name="option"
                value={selectedOption}
                onChange={(e) => setSelectedOption(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="">Select an option</option>
                {options.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>

            </div>

            <Button type="submit" className="w-full mt-2" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
