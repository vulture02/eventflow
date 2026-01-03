import { Button } from "@/components/ui/button";
import { Briefcase, Code, GraduationCap, LayoutGrid } from "lucide-react";

interface CategoryFilterProps {
  selected: string;
  onChange: (category: string) => void;
}

const categories = [
  { id: "all", label: "All Events", icon: LayoutGrid },
  { id: "tech", label: "Tech", icon: Code },
  { id: "business", label: "Business", icon: Briefcase },
  { id: "workshop", label: "Workshop", icon: GraduationCap },
];

const CategoryFilter = ({ selected, onChange }: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const Icon = category.icon;
        const isActive = selected === category.id;
        
        return (
          <Button
            key={category.id}
            variant={isActive ? "default" : "secondary"}
            size="sm"
            onClick={() => onChange(category.id)}
            className="gap-2"
          >
            <Icon className="w-4 h-4" />
            {category.label}
          </Button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
