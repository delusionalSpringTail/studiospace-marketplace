"use client";

import React, { useState } from "react";
import { CheckCircle2, Circle, Plus } from "lucide-react";
import { PRESET_AMENITIES } from "./type";

interface AmenitiesSelectorProps {
  selected: string[];
  onToggle: (amenity: string) => void;
  onAddCustom: (amenity: string) => void;
}

export function AmenitiesSelector({
  selected,
  onToggle,
  onAddCustom,
}: AmenitiesSelectorProps) {
  const [customInput, setCustomInput] = useState("");

  // Combine preset amenities with any custom ones the user added
  const customAmenities = selected.filter(
    (item) => !(PRESET_AMENITIES as readonly string[]).includes(item)
  );
  const allAmenities = [...PRESET_AMENITIES, ...customAmenities];

  const handleAdd = () => {
    const trimmed = customInput.trim();
    if (!trimmed) return;
    onAddCustom(trimmed);
    setCustomInput("");
  };

  return (
    <div className="space-y-3">
      <label className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground">
        Amenities &amp; Equipment
      </label>

      {/* Pill Grid */}
      <div className="flex flex-wrap gap-2">
        {allAmenities.map((amenity) => {
          const isSelected = selected.includes(amenity);
          return (
            <button
              key={amenity}
              type="button"
              onClick={() => onToggle(amenity)}
              className={`cursor-pointer inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs sm:text-sm font-medium transition-all ${
                isSelected
                  ? "border-foreground bg-foreground text-background shadow-2xs"
                  : "border-border bg-background/70 text-muted-foreground hover:text-foreground hover:bg-accent/60"
              }`}
            >
              {isSelected ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-600 shrink-0" />
              ) : (
                <Circle className="h-3.5 w-3.5 opacity-60 shrink-0" />
              )}
              <span>{amenity}</span>
            </button>
          );
        })}
      </div>

      {/* Custom Amenity Input */}
      <div className="flex items-center gap-2 pt-1">
        <input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAdd();
            }
          }}
          placeholder="Add custom amenity (e.g. 8K Red Monstro)..."
          className="flex-1 rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500"
        />
        <button
          type="button"
          onClick={handleAdd}
          disabled={!customInput.trim()}
          className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-border bg-card hover:bg-accent px-4 py-2.5 text-sm font-medium text-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="h-4 w-4" />
          <span>Add</span>
        </button>
      </div>
    </div>
  );
}