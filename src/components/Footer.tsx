import { Link } from "react-router-dom";
import { Calendar, Github, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 gradient-bg-primary rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold">Eventory</span>
            </Link>
            <p className="text-sm text-primary-foreground/70">
              Discover and manage amazing events. Connect with professionals and grow your network.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/events" className="hover:text-primary-foreground transition-colors">Browse Events</Link></li>
              <li><Link to="/my-events" className="hover:text-primary-foreground transition-colors">My Events</Link></li>
              <li><Link to="/notifications" className="hover:text-primary-foreground transition-colors">Notifications</Link></li>
            </ul>
          </div>

          {/* For Organizers */}
          <div>
            <h4 className="font-semibold mb-4">For Organizers</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link to="/admin/create-event" className="hover:text-primary-foreground transition-colors">Create Event</Link></li>
              <li><Link to="/admin/dashboard" className="hover:text-primary-foreground transition-colors">Dashboard</Link></li>
              <li><Link to="/admin/registrations" className="hover:text-primary-foreground transition-colors">Manage Registrations</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Connect With Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center text-sm text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} Eventory. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
