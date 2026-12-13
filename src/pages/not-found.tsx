import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ShieldAlert } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <Card className="w-full max-w-md mx-4 border-destructive/20 bg-background/50 backdrop-blur-sm">
        <CardContent className="pt-6 flex flex-col items-center">
          <div className="p-4 bg-destructive/10 rounded-full mb-4">
            <ShieldAlert className="h-12 w-12 text-destructive" />
          </div>
          <h1 className="mb-2 text-3xl font-bold tracking-tight">Page Not Found</h1>
          <p className="mb-6 text-muted-foreground">
            The page you are looking for does not exist or has been moved. In an emergency, please use the SOS button or contact authorities directly.
          </p>
          <Link href="/">
            <Button size="lg" className="w-full">Return to Dashboard</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
