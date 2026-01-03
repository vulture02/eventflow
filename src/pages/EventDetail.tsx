import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, MapPin, Share2, Users, CheckCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

// Sample event data
const eventData = {
  id: "1",
  title: "Tech Innovation Summit 2025",
  description: "Join industry leaders to explore the future of technology, AI, and digital transformation. This summit brings together the brightest minds in tech to share insights, network, and shape the future of innovation.",
  learningOutcomes: [
    "Understand the latest trends in AI and machine learning",
    "Learn best practices for digital transformation",
    "Network with industry leaders and peers",
    "Gain practical insights for implementing new technologies",
  ],
  category: "tech" as const,
  location: "Moscone Center, San Francisco, CA",
  date: "February 15, 2025",
  time: "9:00 AM - 6:00 PM PST",
  thumbnail: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80",
  attendees: 250,
  organizer: "TechVentures Inc.",
};

const categoryVariants = {
  tech: "tech",
  business: "business",
  workshop: "workshop",
  other: "other",
} as const;

const EventDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [isRegistered, setIsRegistered] = useState(false);

  const handleRegister = () => {
    setIsRegistered(true);
    toast({
      title: "Registration Successful!",
      description: "You've been registered for this event. Check your email for confirmation.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Image */}
      <section className="relative h-[50vh] min-h-[400px]">
        <img
          src={eventData.thumbnail}
          alt={eventData.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/50 to-transparent" />
        
        {/* Back Button */}
        <div className="absolute top-24 left-4 md:left-8">
          <Link to="/events">
            <Button variant="hero-outline" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Events
            </Button>
          </Link>
        </div>

        {/* Event Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant={categoryVariants[eventData.category]} className="mb-4">
                {eventData.category.charAt(0).toUpperCase() + eventData.category.slice(1)}
              </Badge>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                {eventData.title}
              </h1>
              <p className="text-primary-foreground/80 text-lg">
                Organized by {eventData.organizer}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Description */}
              <div className="card-elevated p-6">
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  About This Event
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {eventData.description}
                </p>
              </div>

              {/* Learning Outcomes */}
              <div className="card-elevated p-6">
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  What You'll Learn
                </h2>
                <ul className="space-y-3">
                  {eventData.learningOutcomes.map((outcome, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="card-elevated p-6 sticky top-24 space-y-6">
                {/* Event Details */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="font-medium text-foreground">{eventData.date}</p>
                      <p className="text-sm text-muted-foreground">Date</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="font-medium text-foreground">{eventData.time}</p>
                      <p className="text-sm text-muted-foreground">Time</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="font-medium text-foreground">{eventData.location}</p>
                      <p className="text-sm text-muted-foreground">Location</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="font-medium text-foreground">{eventData.attendees} attending</p>
                      <p className="text-sm text-muted-foreground">Participants</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-6 space-y-3">
                  {isRegistered ? (
                    <Button variant="secondary" className="w-full" disabled>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Registered
                    </Button>
                  ) : (
                    <Button variant="gradient" className="w-full" onClick={handleRegister}>
                      Register Now
                    </Button>
                  )}
                  <Button variant="outline" className="w-full gap-2">
                    <Share2 className="w-4 h-4" />
                    Share Event
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EventDetail;
