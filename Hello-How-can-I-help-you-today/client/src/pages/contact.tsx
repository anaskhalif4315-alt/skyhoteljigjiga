import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Clock, Facebook, Instagram } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const { toast } = useToast();
  
  useEffect(() => {
    document.title = "Contact Us - SKY HOTEL AND SUITES";
  }, []);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contacts", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. We'll get back to you soon.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "skyhotel@gmail.com",
      link: "mailto:skyhotel@gmail.com"
    },
    {
      icon: Phone,
      title: "Phone",
      content: "095 366 6633",
      link: "tel:0953666633"
    },
    {
      icon: MapPin,
      title: "Address",
      content: "8QWV+WH6, Jijiga\nJijiga City Administration - Mayor Office",
      link: null
    },
    {
      icon: Clock,
      title: "Business Hours",
      content: "24/7 Reception\nCheck-in: 3:00 PM\nCheck-out: 11:00 AM",
      link: null
    }
  ];

  return (
    <div className="pt-20 min-h-screen bg-background">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="contact-title">Contact Us</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="contact-description">
              Get in touch with us for reservations, inquiries, or any assistance you may need. We're here to help make your stay exceptional.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="bg-card border-border" data-testid="contact-form-card">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6" data-testid="contact-form-title">Send us a Message</h2>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="John" 
                                {...field} 
                                data-testid="input-firstName"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Doe" 
                                {...field} 
                                data-testid="input-lastName"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input 
                              type="email" 
                              placeholder="john@example.com" 
                              {...field} 
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone (Optional)</FormLabel>
                          <FormControl>
                            <Input 
                              type="tel" 
                              placeholder="+1 (555) 123-4567" 
                              {...field} 
                              data-testid="input-phone"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              rows={4} 
                              placeholder="Your message here..." 
                              {...field} 
                              data-testid="input-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={contactMutation.isPending}
                      data-testid="submit-contact-form"
                    >
                      {contactMutation.isPending ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Contact Details */}
              <Card className="bg-secondary border-border" data-testid="contact-info-card">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold mb-6" data-testid="contact-info-title">Contact Information</h2>
                  <div className="space-y-6">
                    {contactInfo.map((info, index) => (
                      <div key={index} className="flex items-start space-x-4" data-testid={`contact-info-${index}`}>
                        <div className="bg-primary p-2 rounded-lg">
                          <info.icon className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">{info.title}</h3>
                          {info.link ? (
                            <a 
                              href={info.link} 
                              className="text-primary hover:underline"
                              data-testid={`contact-link-${index}`}
                            >
                              {info.content}
                            </a>
                          ) : (
                            <p className="text-muted-foreground whitespace-pre-line">
                              {info.content}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Google Map */}
              <Card className="bg-secondary border-border" data-testid="map-card">
                <CardContent className="p-8">
                  <h2 className="text-xl font-bold mb-4" data-testid="map-title">Location</h2>
                  <div className="w-full h-64 rounded-lg overflow-hidden" data-testid="google-map">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1655.2346974523432!2d42.794104493828236!3d9.347974859821084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x162e37007adda783%3A0xb271d1d6a6d341fc!2sHoyga%20Jiifka%20SKY%20HOTEL%20AND%20SUITES!5e0!3m2!1sen!2set!4v1755850774261!5m2!1sen!2set" 
                      width="100%" 
                      height="100%" 
                      style={{border: 0}} 
                      allowFullScreen={true}
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                      title="SKY HOTEL AND SUITES Location"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card className="bg-secondary border-border" data-testid="social-media-card">
                <CardContent className="p-8">
                  <h2 className="text-xl font-bold mb-4" data-testid="social-media-title">Follow Us</h2>
                  <div className="flex space-x-4">
                    <a 
                      href="#" 
                      className="bg-primary p-3 rounded-lg hover:bg-primary/90 transition-colors duration-300 icon-hover"
                      data-testid="social-facebook"
                    >
                      <Facebook className="h-5 w-5 text-primary-foreground" />
                    </a>
                    <a 
                      href="#" 
                      className="bg-primary p-3 rounded-lg hover:bg-primary/90 transition-colors duration-300 icon-hover"
                      data-testid="social-instagram"
                    >
                      <Instagram className="h-5 w-5 text-primary-foreground" />
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Booking CTA */}
              <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20" data-testid="booking-cta-card">
                <CardContent className="p-8 text-center">
                  <h2 className="text-2xl font-bold mb-4 text-primary" data-testid="booking-cta-title">Ready to Book?</h2>
                  <p className="text-muted-foreground mb-6">
                    Skip the form and call us directly for immediate assistance with your reservation.
                  </p>
                  <a href="tel:0953666633">
                    <Button size="lg" className="px-8" data-testid="booking-cta-button">
                      Call Now: 095 366 6633
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
