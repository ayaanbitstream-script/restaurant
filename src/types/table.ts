export interface SearchTablePayload {
  reservationDate: string;
  reservationTime: string;
  guests: number;
  tableType: "Silver" | "Gold" | "VIP";
  durationMinutes: number;
}

export interface RestaurantTable {
  id: number;
  table_number: number;
  seats: number;
  type: "Silver" | "Gold" | "VIP";
  image: string;
}

export interface SearchTableResponse {
  success: boolean;
  message?: string;
  data: RestaurantTable[];
}