import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin } from "lucide-react";

interface LocationFilterProps {
  value: string;
  onChange: (location: string) => void;
}

const locations = [
  { id: "all", label: "All Locations" },
  { id: "new-york", label: "New York" },
  { id: "san-francisco", label: "San Francisco" },
  { id: "los-angeles", label: "Los Angeles" },
  { id: "chicago", label: "Chicago" },
  { id: "online", label: "Online" },
];

const LocationFilter = ({ value, onChange }: LocationFilterProps) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-[200px] bg-background">
        <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
        <SelectValue placeholder="Select location" />
      </SelectTrigger>
      <SelectContent>
        {locations.map((location) => (
          <SelectItem key={location.id} value={location.id}>
            {location.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default LocationFilter;
