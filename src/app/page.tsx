"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import FloatingButton from '@/components/FloatingButton';
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [sourceText, setSourceText] = useState("Tap the floating button to copy this text!");
  const [destinationText, setDestinationText] = useState("");
  const [isButtonVisible, setIsButtonVisible] = useState(true);
  const { toast } = useToast();

  const handleCopy = () => {
    if (!sourceText) {
        toast({
            variant: "destructive",
            title: "Nothing to copy",
            description: "Source text area is empty.",
        });
        return false;
    }
    navigator.clipboard.writeText(sourceText).then(() => {
      toast({
        title: "Copied to clipboard!",
        description: "The source text has been copied.",
      });
    }).catch(err => {
        toast({
            variant: "destructive",
            title: "Copy failed",
            description: "Could not copy text to clipboard.",
        });
    });
    return true;
  };

  const handlePaste = () => {
    navigator.clipboard.readText().then(text => {
      if (text) {
        setDestinationText(text);
        toast({
          title: "Pasted from clipboard!",
          description: "Text has been pasted into the destination.",
        });
      } else {
        toast({
            title: "Clipboard is empty",
            description: "There is no text on the clipboard to paste.",
        });
      }
    }).catch(err => {
        toast({
            variant: "destructive",
            title: "Paste failed",
            description: "Could not read text from clipboard. You may need to grant permission.",
        });
    });
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-headline font-bold text-primary">PastePal</h1>
          <p className="text-muted-foreground mt-2 text-lg">Your quick copy-paste companion.</p>
        </header>

        <Card className="mb-8 shadow-md">
          <CardHeader>
            <CardTitle>Settings</CardTitle>
            <CardDescription>Configure your PastePal experience.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <Switch id="floating-button-toggle" checked={isButtonVisible} onCheckedChange={setIsButtonVisible} aria-label="Toggle floating button"/>
              <Label htmlFor="floating-button-toggle">Show Floating Button</Label>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              This button simulates a native-like floating button. You can drag it around the screen.
              It allows you to quickly copy from the source box and paste into the destination box.
              This demo uses the browser's Clipboard API, which may require you to grant permissions.
            </p>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Source</CardTitle>
              <CardDescription>Text to be copied.</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                rows={10}
                placeholder="Type or paste text here to copy..."
                className="resize-none"
              />
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Destination</CardTitle>
              <CardDescription>Pasted text will appear here.</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={destinationText}
                onChange={(e) => setDestinationText(e.target.value)}
                rows={10}
                placeholder="...pasted text will appear here."
                className="resize-none"
                readOnly
              />
            </CardContent>
          </Card>
        </div>
      </div>

      {isButtonVisible && (
        <FloatingButton onCopy={handleCopy} onPaste={handlePaste} />
      )}
    </main>
  );
}
