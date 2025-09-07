import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { ArrowLeft, Package, MapPin, Phone, Mail, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertPriceInquirySchema } from "@shared/schema";
import { z } from "zod";

const priceInquiryFormSchema = insertPriceInquirySchema.extend({
  phone: z.string().min(1, "Phone number is required"),
  deliveryAddress: z.string().min(1, "Delivery address is required"),
});

type PriceInquiryFormData = z.infer<typeof priceInquiryFormSchema>;

export default function PriceInquiry() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [product, setProduct] = useState(() => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('product') || '';
  });

  const form = useForm<PriceInquiryFormData>({
    resolver: zodResolver(priceInquiryFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      product: product,
      quantity: "",
      deliveryAddress: "",
    },
  });

  const priceMutation = useMutation({
    mutationFn: async (data: PriceInquiryFormData) => {
      return apiRequest("POST", "/api/price-inquiry", data);
    },
    onSuccess: () => {
      toast({
        title: "Price inquiry submitted successfully!",
        description: "We will contact you shortly with pricing information and next steps.",
        duration: 5000,
      });
      form.reset();
      // Redirect back to home after success
      setTimeout(() => navigate("/"), 2000);
    },
    onError: (error) => {
      toast({
        title: "Error submitting inquiry",
        description: "Please check your information and try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: PriceInquiryFormData) => {
    priceMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-ubuntu-cream to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <button 
            onClick={() => navigate("/")}
            className="flex items-center text-ubuntu-green hover:text-green-700 mb-4 transition-colors"
            data-testid="button-back-home"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back to Home
          </button>
          <h1 className="text-4xl font-bold text-earth-gray mb-4" data-testid="text-inquiry-title">
            Request Price Quote
          </h1>
          <p className="text-lg text-earth-gray" data-testid="text-inquiry-description">
            Get competitive pricing for premium Nigerian agricultural products. Fill out the form below and we'll contact you with detailed pricing and availability.
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Product Selection */}
              <FormField
                control={form.control}
                name="product"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-semibold text-earth-gray flex items-center">
                      <Package className="mr-2 h-5 w-5 text-ubuntu-green" />
                      Product
                    </FormLabel>
                    <FormControl>
                      <select
                        {...field}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ubuntu-green focus:border-ubuntu-green transition-colors"
                        data-testid="select-product"
                      >
                        <option value="">Select a product</option>
                        <option value="Hibiscus">Hibiscus</option>
                        <option value="Sesame Seeds">Sesame Seeds</option>
                        <option value="Cashew Nuts">Cashew Nuts</option>
                        <option value="Ginger">Ginger</option>
                      </select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Personal Information */}
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-semibold text-earth-gray">
                        Full Name
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Enter your full name"
                          className="px-4 py-3 text-base"
                          data-testid="input-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-semibold text-earth-gray">
                        Quantity Needed
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="e.g., 50 tons, 1000 kg"
                          className="px-4 py-3 text-base"
                          data-testid="input-quantity"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Contact Information */}
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-semibold text-earth-gray flex items-center">
                        <Mail className="mr-2 h-4 w-4 text-ubuntu-green" />
                        Email Address
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="email"
                          placeholder="your.email@company.com"
                          className="px-4 py-3 text-base"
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
                      <FormLabel className="text-lg font-semibold text-earth-gray flex items-center">
                        <Phone className="mr-2 h-4 w-4 text-ubuntu-green" />
                        Phone Number
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="tel"
                          placeholder="+44 7xxx xxx xxx"
                          className="px-4 py-3 text-base"
                          data-testid="input-phone"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Delivery Address */}
              <FormField
                control={form.control}
                name="deliveryAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-semibold text-earth-gray flex items-center">
                      <MapPin className="mr-2 h-5 w-5 text-ubuntu-green" />
                      Delivery Address
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        placeholder="Complete delivery address including country, postal code"
                        className="px-4 py-3 text-base min-h-[100px]"
                        data-testid="textarea-delivery-address"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={priceMutation.isPending}
                className="w-full bg-ubuntu-green hover:bg-green-700 text-white py-4 text-lg font-semibold rounded-lg transition-colors duration-200"
                data-testid="button-submit-inquiry"
              >
                {priceMutation.isPending ? (
                  "Submitting..."
                ) : (
                  <>
                    <CheckCircle className="mr-2 h-5 w-5" />
                    Submit Price Inquiry
                  </>
                )}
              </Button>
            </form>
          </Form>
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 text-center">
          <div className="bg-ubuntu-cream rounded-lg p-6">
            <h3 className="text-lg font-semibold text-earth-gray mb-3" data-testid="text-trust-title">
              Why Choose Ubuntu Harvest?
            </h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm text-earth-gray">
              <div className="flex items-center justify-center" data-testid="text-trust-quality">
                <CheckCircle className="mr-2 h-4 w-4 text-ubuntu-green" />
                International Quality Standards
              </div>
              <div className="flex items-center justify-center" data-testid="text-trust-delivery">
                <CheckCircle className="mr-2 h-4 w-4 text-ubuntu-green" />
                Pay After Delivery
              </div>
              <div className="flex items-center justify-center" data-testid="text-trust-certified">
                <CheckCircle className="mr-2 h-4 w-4 text-ubuntu-green" />
                Certified & Traceable
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}