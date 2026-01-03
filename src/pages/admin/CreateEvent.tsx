import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Calendar, Clock, Image, MapPin, Sparkles, Upload, AlertCircle, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const CreateEvent = () => {
  const { toast } = useToast();
  const [isValidating, setIsValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<{
    status: "approved" | "rejected" | null;
    reason?: string;
    suggestions?: string[];
  }>({ status: null });

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    learningOutcomes: "",
    category: "",
    location: "",
    date: "",
    time: "",
    thumbnail: null as File | null,
  });

  const handleChange = (field: string, value: string | File | null) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setValidationResult({ status: null });
  };

  const handleValidate = async () => {
    setIsValidating(true);
    
    // Simulate AI validation
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    // Simulate validation result
    const isApproved = formData.title.toLowerCase().includes("tech") || 
                       formData.title.toLowerCase().includes("workshop") ||
                       formData.title.toLowerCase().includes("business");
    
    if (isApproved) {
      setValidationResult({
        status: "approved",
        reason: "Event meets all community guidelines and quality standards.",
        suggestions: [],
      });
      toast({
        title: "Validation Passed!",
        description: "Your event has been approved by AI validation.",
      });
    } else {
      setValidationResult({
        status: "rejected",
        reason: "Please provide more descriptive title and ensure the event follows community guidelines.",
        suggestions: [
          "Add more specific details about the event topic",
          "Include clear learning outcomes",
          "Ensure the description is professional",
        ],
      });
    }
    
    setIsValidating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validationResult.status !== "approved") {
      toast({
        title: "Validation Required",
        description: "Please validate your event before submitting.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Event Created!",
      description: "Your event has been published successfully.",
    });
  };

  return (
    <AdminLayout
      title="Create Event"
      description="Create a new event with AI-powered validation"
    >
      <div className="max-w-3xl">
        <form onSubmit={handleSubmit}>
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Event Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Event Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Tech Innovation Summit 2025"
                  value={formData.title}
                  onChange={(e) => handleChange("title", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your event in detail..."
                  rows={4}
                  value={formData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="learningOutcomes">Learning Outcomes</Label>
                <Textarea
                  id="learningOutcomes"
                  placeholder="What will attendees learn? (One per line)"
                  rows={3}
                  value={formData.learningOutcomes}
                  onChange={(e) => handleChange("learningOutcomes", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => handleChange("category", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tech">Tech</SelectItem>
                      <SelectItem value="business">Business</SelectItem>
                      <SelectItem value="workshop">Workshop</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="location"
                      placeholder="City or Online"
                      className="pl-10"
                      value={formData.location}
                      onChange={(e) => handleChange("location", e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="date"
                      type="date"
                      className="pl-10"
                      value={formData.date}
                      onChange={(e) => handleChange("date", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time">Time</Label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="time"
                      type="time"
                      className="pl-10"
                      value={formData.time}
                      onChange={(e) => handleChange("time", e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Event Thumbnail</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Drag and drop an image or click to upload
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    PNG, JPG up to 5MB
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Validation Section */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" />
                AI Validation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Our AI will validate your event to ensure it meets community guidelines 
                and quality standards before publishing.
              </p>

              <Button
                type="button"
                variant="accent"
                onClick={handleValidate}
                disabled={isValidating || !formData.title || !formData.description}
                className="w-full"
              >
                {isValidating ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles className="w-4 h-4" />
                    </motion.div>
                    Validating with AI...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Validate Event
                  </>
                )}
              </Button>

              {/* Validation Result */}
              {validationResult.status && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-4 p-4 rounded-lg ${
                    validationResult.status === "approved"
                      ? "bg-success/10 border border-success/20"
                      : "bg-destructive/10 border border-destructive/20"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {validationResult.status === "approved" ? (
                      <CheckCircle className="w-5 h-5 text-success mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-destructive mt-0.5" />
                    )}
                    <div>
                      <p className={`font-medium ${
                        validationResult.status === "approved"
                          ? "text-success"
                          : "text-destructive"
                      }`}>
                        {validationResult.status === "approved" ? "Approved" : "Needs Improvement"}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {validationResult.reason}
                      </p>
                      {validationResult.suggestions && validationResult.suggestions.length > 0 && (
                        <ul className="mt-2 space-y-1">
                          {validationResult.suggestions.map((suggestion, index) => (
                            <li key={index} className="text-sm text-muted-foreground">
                              • {suggestion}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </CardContent>
          </Card>

          <Button
            type="submit"
            variant="gradient"
            size="lg"
            className="w-full"
            disabled={validationResult.status !== "approved"}
          >
            Publish Event
          </Button>
        </form>
      </div>
    </AdminLayout>
  );
};

export default CreateEvent;
