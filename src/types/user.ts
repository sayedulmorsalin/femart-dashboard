export interface UserAddress {
  id: string;
  label: string; // e.g., "Home", "Work"
  name: string;
  phone: string;
  zila: string;
  thana: string;
  address: string;
  isDefault: boolean;
}

export interface UserPreferences {
  newsletter: boolean;
  language: string;
  currency: string;
  theme?: "light" | "dark" | "system";
}

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  phone?: string;
  addresses: UserAddress[];
  wishlist: string[]; // product IDs
  preferences: UserPreferences;
  metadata: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}
