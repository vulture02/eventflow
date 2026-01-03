import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users } from "lucide-react";
import { motion } from "framer-motion";

interface EventCardProps {
  id: string;
  title: string;
  description: string;
  category: "tech" | "business" | "workshop" | "other";
  location: string;
  date: string;
  time: string;
  thumbnail: string;
  attendees?: number;
}

const categoryVariants = {
  tech: "tech",
  business: "business",
  workshop: "workshop",
  other: "other",
} as const;

const EventCard = ({
  id,
  title,
  description,
  category,
  location,
  date,
  time,
  thumbnail,
  attendees = 0,
}: EventCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group card-elevated card-hover overflow-hidden"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <Badge
          variant={categoryVariants[category]}
          className="absolute top-4 left-4"
        >
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </Badge>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>
        </div>

        {/* Meta */}
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            <span>{date} at {time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="line-clamp-1">{location}</span>
          </div>
          {attendees > 0 && (
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <span>{attendees} attending</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="pt-2">
          <Link to={`/events/${id}`}>
            <Button variant="default" className="w-full">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;
