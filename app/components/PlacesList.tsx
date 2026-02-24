import PlaceItem from "./PlaceItem";

type Place = {
  id: number;
  title: string;
  notes?: string;
  is_visited: boolean;
};

type Props = {
  places: Place[];
  onUpdatePlace: (id: number, data: Partial<Place>) => void;
};

export default function PlacesList({ places, onUpdatePlace }: Props) {
  return (
    <div className="space-y-3">
      {places.map((place) => (
        <PlaceItem
          key={place.id}
          place={place}
          onUpdate={onUpdatePlace}
        />
      ))}
    </div>
  );
}