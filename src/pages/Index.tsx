import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventCard from "@/components/EventCard";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Shield, Sparkles, Users } from "lucide-react";

// Sample featured events
const featuredEvents = [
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
];

const features = [
  {
    icon: Calendar,
    title: "Easy Event Management",
    description: "Create and manage events with our intuitive dashboard. Track registrations in real-time.",
  },
  {
    icon: Shield,
    title: "AI-Powered Validation",
    description: "Our AI ensures all events meet community standards for safety and quality.",
  },
  {
    icon: Sparkles,
    title: "Smart Recommendations",
    description: "Discover events tailored to your interests and professional goals.",
  },
  {
    icon: Users,
    title: "Community Driven",
    description: "Connect with like-minded professionals and expand your network.",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] gradient-bg-hero flex items-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1s" }} />
        </div>

        <div className="container mx-auto px-4 pt-20 pb-16 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="secondary" className="mb-6 px-4 py-1.5">
                <Sparkles className="w-3.5 h-3.5 mr-2" />
                AI-Powered Event Platform
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl md:text-7xl font-bold text-primary-foreground leading-tight mb-6"
            >
              Discover Events <br />
              <span className="text-accent">That Inspire</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-primary-foreground/80 mb-8 max-w-xl"
            >
              Join thousands of professionals discovering, creating, and attending world-class events. 
              Powered by AI to ensure quality and safety.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/events">
                <Button variant="hero" size="xl">
                  Explore Events
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/admin/create-event">
                <Button variant="hero-outline" size="xl">
                  Host an Event
                </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-16 grid grid-cols-3 gap-8 max-w-lg"
            >
              <div>
                <div className="text-4xl font-bold text-primary-foreground">500+</div>
                <div className="text-sm text-primary-foreground/60">Events Monthly</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary-foreground">25K+</div>
                <div className="text-sm text-primary-foreground/60">Active Users</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary-foreground">98%</div>
                <div className="text-sm text-primary-foreground/60">Satisfaction</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Why Choose Eventory?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our platform combines cutting-edge technology with user-centric design to deliver the best event experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card-elevated p-6 text-center"
                >
                  <div className="w-14 h-14 gradient-bg-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-between mb-12"
          >
            <div>
              <h2 className="font-display text-4xl font-bold text-foreground mb-2">
                Featured Events
              </h2>
              <p className="text-muted-foreground">
                Handpicked events you won't want to miss
              </p>
            </div>
            <Link to="/events">
              <Button variant="outline" className="gap-2">
                View All Events
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <EventCard {...event} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Host Your Event?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Create professional events with AI-powered validation to ensure safety and quality.
            </p>
            <Link to="/admin/create-event">
              <Button variant="accent" size="xl" className="gap-2">
                Create Your Event
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
