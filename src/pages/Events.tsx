import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventCard from "@/components/EventCard";
import CategoryFilter from "@/components/CategoryFilter";
import LocationFilter from "@/components/LocationFilter";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

// Sample events data
const allEvents = [
  {
    id: "1",
    title: "Tech Innovation Summit 2025",
    description: "Join industry leaders to explore the future of technology, AI, and digital transformation.",
    category: "tech" as const,
    location: "San Francisco, CA",
    date: "Feb 15, 2025",
    time: "9:00 AM",
    thumbnail: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=60",
    attendees: 250,
  },
  {
    id: "2",
    title: "Startup Funding Masterclass",
    description: "Learn proven strategies for raising capital and scaling your business from successful founders.",
    category: "business" as const,
    location: "New York, NY",
    date: "Feb 22, 2025",
    time: "2:00 PM",
    thumbnail: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&auto=format&fit=crop&q=60",
    attendees: 120,
  },
  {
    id: "3",
    title: "React Workshop: Building Modern UIs",
    description: "Hands-on workshop covering React 19 features, performance optimization, and best practices.",
    category: "workshop" as const,
    location: "Online",
    date: "Mar 1, 2025",
    time: "10:00 AM",
    thumbnail: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=60",
    attendees: 85,
  },
  {
    id: "4",
    title: "Cloud Architecture Deep Dive",
    description: "Master cloud infrastructure design patterns with AWS and Azure certified architects.",
    category: "tech" as const,
    location: "Chicago, IL",
    date: "Mar 10, 2025",
    time: "11:00 AM",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=60",
    attendees: 75,
  },
  {
    id: "5",
    title: "Leadership & Team Building",
    description: "Develop essential leadership skills and learn how to build high-performing teams.",
    category: "business" as const,
    location: "Los Angeles, CA",
    date: "Mar 15, 2025",
    time: "9:00 AM",
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop&q=60",
    attendees: 60,
  },
  {
    id: "6",
    title: "UX/UI Design Sprint",
    description: "Intensive 2-day workshop on design thinking, prototyping, and user testing.",
    category: "workshop" as const,
    location: "San Francisco, CA",
    date: "Mar 20, 2025",
    time: "9:00 AM",
    thumbnail: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&auto=format&fit=crop&q=60",
    attendees: 40,
  },
];

const Events = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");

  const filteredEvents = allEvents.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          event.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || event.category === selectedCategory;
    const matchesLocation = selectedLocation === "all" || 
                            event.location.toLowerCase().includes(selectedLocation.replace("-", " "));
    
    return matchesSearch && matchesCategory && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-24 pb-12 gradient-bg-hero">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Discover Events
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Find the perfect events to grow your skills, expand your network, and advance your career.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-muted border-b border-border sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <CategoryFilter
                selected={selectedCategory}
                onChange={setSelectedCategory}
              />
              <LocationFilter
                value={selectedLocation}
                onChange={setSelectedLocation}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <EventCard {...event} />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-xl text-muted-foreground mb-4">No events found</p>
              <p className="text-muted-foreground">
                Try adjusting your filters or search query
              </p>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Events;
