import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventCard from "@/components/EventCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { Calendar, CheckCircle } from "lucide-react";

const registeredEvents = [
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
];

const pastEvents = [
  {
    id: "7",
    title: "Product Management Conference",
    description: "Learn from top product managers at leading tech companies.",
    category: "business" as const,
    location: "New York, NY",
    date: "Jan 10, 2025",
    time: "9:00 AM",
    thumbnail: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&auto=format&fit=crop&q=60",
    attendees: 180,
  },
];

const MyEvents = () => {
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
              My Events
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Track all the events you've registered for
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="mb-8">
              <TabsTrigger value="upcoming" className="gap-2">
                <Calendar className="w-4 h-4" />
                Upcoming
              </TabsTrigger>
              <TabsTrigger value="past" className="gap-2">
                <CheckCircle className="w-4 h-4" />
                Past Events
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming">
              {registeredEvents.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {registeredEvents.map((event, index) => (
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
                <EmptyState message="No upcoming events" />
              )}
            </TabsContent>

            <TabsContent value="past">
              {pastEvents.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {pastEvents.map((event, index) => (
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
                <EmptyState message="No past events" />
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const EmptyState = ({ message }: { message: string }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="text-center py-16"
  >
    <Calendar className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
    <p className="text-xl text-muted-foreground">{message}</p>
    <p className="text-muted-foreground mt-2">
      Browse events and register to see them here
    </p>
  </motion.div>
);

export default MyEvents;
