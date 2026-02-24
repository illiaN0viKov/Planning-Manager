"use client";

import { useState } from "react";

type Place = {
  id: number;
  title: string;
  notes?: string;
  is_visited: boolean;
};

type Props = {
  place: Place;
  onUpdate: (id: number, data: Partial<Place>) => void;
};

export default function PlaceItem({ place, onUpdate }: Props) {
  const [notes, setNotes] = useState(place.notes || "");

  return (
    <div className="border rounded-lg p-3 bg-gray-50">
      <div className="flex justify-between items-center">
        <h4 className="font-medium">{place.title}</h4>

    <div>
        
        <input
          type="checkbox"
          checked={place.is_visited}
          onChange={() =>
            onUpdate(place.id, { is_visited: !place.is_visited })
          }
        />
        <p>Visited</p>
      </div>
      
      </div>

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        onBlur={() => onUpdate(place.id, { notes })}
        placeholder="Add notes…"
        className="mt-2 w-full text-sm border rounded p-2"
      />
    </div>
  );
}