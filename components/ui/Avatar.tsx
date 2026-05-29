"use client";

import { cn, getInitials } from "@/lib/utils";
import { User, Camera } from "lucide-react";

interface AvatarProps {
  src?: string | null;
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  editable?: boolean;
  onEdit?: () => void;
  className?: string;
}

const sizeStyles = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-16 h-16 text-lg",
  xl: "w-24 h-24 text-2xl",
};

const editButtonSize = {
  sm: "w-6 h-6",
  md: "w-7 h-7",
  lg: "w-8 h-8",
  xl: "w-9 h-9",
};

export function Avatar({
  src,
  name,
  size = "md",
  editable = false,
  onEdit,
  className,
}: AvatarProps) {
  if (src) {
    return (
      <div className={cn("relative inline-flex", className)}>
        <img
          src={src}
          alt={name}
          className={cn(
            "rounded-full object-cover ring-2 ring-border",
            sizeStyles[size]
          )}
        />
        {editable && (
          <button
            onClick={onEdit}
            className={cn(
              "absolute -bottom-0.5 -right-0.5 gradient-primary rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform",
              editButtonSize[size]
            )}
          >
            <Camera className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={cn("relative inline-flex", className)}>
      <div
        className={cn(
          "rounded-full gradient-primary flex items-center justify-center text-white font-semibold ring-2 ring-border",
          sizeStyles[size]
        )}
      >
        {name ? getInitials(name) : <User className="w-1/2 h-1/2" />}
      </div>
      {editable && (
        <button
          onClick={onEdit}
          className={cn(
            "absolute -bottom-0.5 -right-0.5 gradient-primary rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform",
            editButtonSize[size]
          )}
        >
          <Camera className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
