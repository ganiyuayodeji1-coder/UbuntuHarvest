import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const priceInquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  product: z.string().min(1, "Product is required"),
  quantity: z.string().min(1, "Quantity is required"),
});

type PriceInquiryData = z.infer<typeof priceInquirySchema>;

export default function PriceInquiryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");
  const { toast } = useToast();
  
  const form = useForm<PriceInquiryData>({
    resolver: zodResolver(priceInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      product: "",
      quantity: "",
    },
  });

  const priceMutation = useMutation({
    mutationFn: async (data: PriceInquiryData) => {
      return apiRequest("POST", "/api/price-inquiry", data);
    },
    onSuccess: () => {
      toast({
        title: "Price inquiry submitted!",
        description: "We will contact you shortly with pricing information.",
      });
      form.reset();
      setIsOpen(false);
    },
    onError: () => {
      toast({
        title: "Error submitting inquiry",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: PriceInquiryData) => {
    priceMutation.mutate(data);
  };

  useEffect(() => {
    // Listen for price modal open events
    const handleOpenModal = (event: CustomEvent) => {
      setSelectedProduct(event.detail.product);
      form.setValue('product', event.detail.product);
      setIsOpen(true);
    };

    window.addEventListener('openPriceModal' as any, handleOpenModal);
    
    // Global function for opening modal (called from trade section)
    (window as any).openPriceModal = (product: string) => {
      const event = new CustomEvent('openPriceModal', { detail: { product } });
      window.dispatchEvent(event);
    };

    return () => {
      window.removeEventListener('openPriceModal' as any, handleOpenModal);
      delete (window as any).openPriceModal;
    };
  }, [form]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md" data-testid="modal-price-inquiry">
        <DialogHeader>
          <DialogTitle data-testid="text-price-modal-title">Request Price Quote</DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
                      data-testid="input-price-name"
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
                      data-testid="input-price-email"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="product"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product</FormLabel>
                  <FormControl>
                    <Input 
                      readOnly 
                      className="bg-gray-50" 
                      {...field} 
                      data-testid="input-price-product"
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
                  <FormLabel>Quantity Required</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="e.g., 1000 kg, 5 tons" 
                      {...field} 
                      data-testid="input-price-quantity"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button 
              type="submit" 
              className="w-full bg-ubuntu-green hover:bg-green-700"
              disabled={priceMutation.isPending}
              data-testid="button-submit-price"
            >
              {priceMutation.isPending ? "Submitting..." : "Submit Quote Request"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
