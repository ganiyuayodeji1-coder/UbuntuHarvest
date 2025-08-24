import { ContactFormData, Product } from "../shared/schema.js";

export interface IStorage {
  // Contact form submissions
  saveContact(data: ContactFormData): Promise<void>;
  getContacts(): Promise<ContactFormData[]>;
  
  // Products
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | null>;
}

// In-memory storage implementation
export class MemStorage implements IStorage {
  private contacts: ContactFormData[] = [];
  private products: Product[] = [
    {
      id: "hibiscus",
      name: "Hibiscus",
      description: "Premium quality dried hibiscus petals sourced directly from trusted Nigerian farmers.",
      origin: "Northern Nigeria (Kano, Kaduna, Sokoto states)",
      quality: "Grade A, sun-dried, deep red color, free from impurities",
      uses: ["Herbal teas", "Natural food coloring", "Health supplements", "Cosmetic products"],
      benefits: [
        "Direct sourcing ensures freshness and quality",
        "Full traceability from farm to export",
        "Supports sustainable farming practices",
        "Competitive pricing with consistent supply",
        "Ethical sourcing with fair trade practices"
      ],
    },
    {
      id: "sesame",
      name: "Sesame Seeds",
      description: "High-quality white sesame seeds with excellent oil content and purity standards.",
      origin: "Middle Belt Nigeria (Benue, Nasarawa, Niger states)",
      quality: "99.9% purity, low moisture content, high oil yield",
      uses: ["Oil production", "Bakery products", "Tahini production", "Confectionery"],
      benefits: [
        "Consistent quality and grading",
        "Bulk supply capabilities",
        "Meets international export standards",
        "Reliable year-round availability",
        "Direct farmer relationships ensure best pricing"
      ],
    },
    {
      id: "cashew",
      name: "Cashew Nuts",
      description: "Premium raw cashew nuts with excellent kernel recovery rates and superior taste.",
      origin: "Southwest Nigeria (Ogun, Oyo, Osun states)",
      quality: "Large kernel size, minimal breakage, natural flavor",
      uses: ["Snack foods", "Nut butter production", "Baking ingredients", "Cashew milk"],
      benefits: [
        "Superior kernel-to-shell ratio",
        "Sustainable harvesting methods",
        "Quality assurance at every stage",
        "Flexible packaging options",
        "Partnership with processing facilities"
      ],
    },
  ];

  async saveContact(data: ContactFormData): Promise<void> {
    this.contacts.push(data);
  }

  async getContacts(): Promise<ContactFormData[]> {
    return this.contacts;
  }

  async getProducts(): Promise<Product[]> {
    return this.products;
  }

  async getProduct(id: string): Promise<Product | null> {
    return this.products.find(p => p.id === id) || null;
  }
}

export const storage = new MemStorage();