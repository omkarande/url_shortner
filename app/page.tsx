"use client";

import { useState } from "react";
import { shortenUrl } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Copy, Check, Eye } from "lucide-react"; // Added Eye icon

export default function Home() {
  const [shortUrl, setShortUrl] = useState<string | null>(null);
  const [views, setViews] = useState<number>(0); // State for views
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function clientAction(formData: FormData) {
    setIsLoading(true);
    try {
      const result = await shortenUrl(formData);
      setShortUrl(`${window.location.origin}/${result.shortCode}`);
      setViews(result.clicks); // Set initial views (usually 0)
    } catch (error) {
      alert("Error creating link.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">TinyLink</CardTitle>
          <CardDescription>Shorten your URL and track views.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={clientAction} className="space-y-4">
            <Input
              name="url"
              type="url"
              placeholder="Paste your link..."
              required
            />
            <Button className="w-full" type="submit" disabled={isLoading}>
              {isLoading ? "Shortening..." : "Generate Link"}
            </Button>
          </form>

          {shortUrl && (
            <div className="mt-6 p-4 bg-muted rounded-lg border border-border space-y-4">
              <div className="flex items-center justify-between">
                <a
                  href={shortUrl}
                  target="_blank"
                  className="text-primary underline font-mono text-sm truncate mr-4"
                >
                  {shortUrl}
                </a>

                <div className="flex items-center gap-2">
                  {/* Views Display */}
                  <div className="flex items-center gap-1 bg-white px-2 py-1 rounded border text-xs font-medium text-slate-600">
                    <Eye className="h-3.5 w-3.5" />
                    <span>{views} views</span>
                  </div>

                  {/* Copy Button */}
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 w-8 p-0"
                    onClick={() => {
                      navigator.clipboard.writeText(shortUrl);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
