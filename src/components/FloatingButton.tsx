"use client";

import { useState, useEffect, useRef, useCallback, type MouseEvent } from "react";
import { ArrowDownToLine, ArrowUpFromLine } from "lucide-react";
import { cn } from "@/lib/utils";

interface FloatingButtonProps {
  onCopy: () => boolean;
  onPaste: () => void;
}
type Mode = 'copy' | 'paste';

const FloatingButton = ({ onCopy, onPaste }: FloatingButtonProps) => {
  const [mode, setMode] = useState<Mode>('copy');
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: -1000, y: -1000 }); // Start off-screen
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dragOffset = useRef({ x: 0, y: 0 });
  const hasDragged = useRef(false);

  useEffect(() => {
    const setInitialPosition = () => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const buttonSize = 64; // w-16 -> 4rem -> 64px
        setPosition({ x: vw - buttonSize - 48, y: vh - buttonSize - 48 });
    };
    
    setInitialPosition();
    window.addEventListener('resize', setInitialPosition);

    return () => {
        window.removeEventListener('resize', setInitialPosition);
    };
  }, []);

  const handleMouseDown = (e: MouseEvent<HTMLButtonElement>) => {
    if (buttonRef.current) {
      hasDragged.current = false;
      setIsDragging(true);
      const rect = buttonRef.current.getBoundingClientRect();
      dragOffset.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      e.preventDefault();
    }
  };

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    if (!hasDragged.current) {
      if (mode === 'copy') {
        const success = onCopy();
        if (success) {
            setMode('paste');
        }
      } else {
        onPaste();
        setMode('copy');
      }
    }
  }, [mode, onCopy, onPaste]);

  useEffect(() => {
    const handleMouseMove = (e: globalThis.MouseEvent) => {
      if (!isDragging || !buttonRef.current) return;
      hasDragged.current = true;
      
      const newX = e.clientX - dragOffset.current.x;
      const newY = e.clientY - dragOffset.current.y;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const buttonSize = buttonRef.current.offsetWidth;
      
      const constrainedX = Math.max(8, Math.min(newX, vw - buttonSize - 8));
      const constrainedY = Math.max(8, Math.min(newY, vh - buttonSize - 8));

      setPosition({ x: constrainedX, y: constrainedY });
    };

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, handleMouseUp]);

  return (
    <button
      ref={buttonRef}
      onMouseDown={handleMouseDown}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
      className={cn(
        "z-50 flex items-center justify-center w-16 h-16 rounded-full shadow-2xl transition-all duration-300 ease-in-out cursor-grab focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        isDragging && "cursor-grabbing scale-110",
        mode === 'copy' ? 'bg-primary hover:bg-primary/90' : 'bg-accent hover:bg-accent/90'
      )}
      aria-label={mode === 'copy' ? 'Copy text from source' : 'Paste text to destination'}
    >
      <div className="relative w-8 h-8 overflow-hidden">
        <ArrowDownToLine
          aria-hidden="true"
          className={cn(
            "absolute inset-0 w-8 h-8 text-primary-foreground transition-all duration-300 ease-out",
            mode === 'copy' ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 -rotate-90'
          )}
        />
        <ArrowUpFromLine
          aria-hidden="true"
          className={cn(
            "absolute inset-0 w-8 h-8 text-accent-foreground transition-all duration-300 ease-out",
            mode === 'paste' ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 rotate-90'
          )}
        />
      </div>
    </button>
  );
};

export default FloatingButton;
