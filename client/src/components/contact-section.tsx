import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactSection() {
  const { toast } = useToast();
  
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "We will respond within 24 hours.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error sending message",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  return (
    <div className="py-16 bg-ubuntu-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-earth-gray mb-6" data-testid="text-contact-title">
            Get In Touch
          </h2>
          <p className="text-xl text-earth-gray max-w-3xl mx-auto" data-testid="text-contact-description">
            Ready to partner with us? Contact our offices in Nigeria or the UK to discuss your bulk export requirements to the UK, Netherlands, Spain, Germany, France, US, and other international markets. 
            All communications are handled by our professional export team.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-earth-gray mb-8" data-testid="text-offices-title">
              Our Offices
            </h3>
            
            {/* Nigeria Office */}
            <div className="bg-white rounded-xl p-6 shadow-md mb-6">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <MapPin className="text-white w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-earth-gray mb-2" data-testid="text-nigeria-office-title">
                    Nigeria Office
                  </h4>
                  <p className="text-earth-gray mb-2" data-testid="text-nigeria-office-address">
                    No. 5, Ojoo, Oyo State, Nigeria
                  </p>
                  <p className="text-earth-gray font-medium">
                    <a 
                      href="tel:+2348165073846" 
                      className="hover:text-ubuntu-green transition-colors flex items-center"
                      data-testid="link-nigeria-phone"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      +234 816 507 3846
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* UK Office */}
            <div className="bg-white rounded-xl p-6 shadow-md mb-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-ubuntu-green rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <MapPin className="text-white w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-earth-gray mb-2" data-testid="text-uk-office-title">
                    UK Office
                  </h4>
                  <p className="text-earth-gray mb-2" data-testid="text-uk-office-address">
                    38 Rhydyddings Park Road, Swansea, SA2 0AF, UK
                  </p>
                  <p className="text-earth-gray mb-2">
                    <a 
                      href="tel:+447401324679" 
                      className="hover:text-ubuntu-green transition-colors flex items-center"
                      data-testid="link-uk-phone"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      +44 7401324679
                    </a>
                  </p>
                  <p className="text-earth-gray">
                    <a 
                      href="mailto:ubuntuharvests@gmail.com" 
                      className="hover:text-ubuntu-green transition-colors flex items-center"
                      data-testid="link-email"
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      ubuntuharvests@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h4 className="text-xl font-semibold text-earth-gray mb-4 flex items-center" data-testid="text-business-hours-title">
                <Clock className="w-5 h-5 mr-2" />
                Business Hours
              </h4>
              <div className="space-y-2 text-earth-gray">
                <div className="flex justify-between" data-testid="text-business-hours-weekdays">
                  <span>Monday - Friday</span>
                  <span>8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between" data-testid="text-business-hours-saturday">
                  <span>Saturday</span>
                  <span>9:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between" data-testid="text-business-hours-sunday">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-earth-gray mb-6" data-testid="text-contact-form-title">
              Send Us a Message
            </h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Your full name" 
                          {...field} 
                          data-testid="input-contact-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input 
                          type="email" 
                          placeholder="your.email@example.com" 
                          {...field} 
                          data-testid="input-contact-email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company (Optional)</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Your company name" 
                          {...field} 
                          data-testid="input-contact-company"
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
                          placeholder="Tell us about your requirements..." 
                          rows={5}
                          {...field} 
                          data-testid="input-contact-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button 
                  type="submit" 
                  className="w-full bg-ubuntu-green hover:bg-green-700 text-white py-3 px-6 text-lg"
                  disabled={contactMutation.isPending}
                  data-testid="button-submit-contact"
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
