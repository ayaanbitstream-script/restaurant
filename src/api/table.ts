import tablesData from "../data/tables.json";
import type {
  RestaurantTable,
  SearchTablePayload,
  SearchTableResponse,
} from "../types/table";

const RESERVATIONS_KEY = "foodie_table_reservations";

export interface TableReservation {
  id: number;
  table_id: number;
  table_number: number;
  reservationDate: string;
  reservationTime: string;
  guests: number;
  tableType: "Silver" | "Gold" | "VIP";
  durationMinutes: number;
}

export const getReservations = (): TableReservation[] => {
  try {
    const raw = localStorage.getItem(RESERVATIONS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const reserveTable = async (
  table: RestaurantTable,
  payload: SearchTablePayload
): Promise<{ success: boolean; message: string }> => {
  const existing = getReservations();
  const newReservation: TableReservation = {
    id: Date.now(),
    table_id: table.id,
    table_number: table.table_number,
    ...payload,
  };
  localStorage.setItem(
    RESERVATIONS_KEY,
    JSON.stringify([...existing, newReservation])
  );
  return {
    success: true,
    message: `Table #${table.table_number} reserved successfully!`,
  };
};

export const searchAvailableTables = async (
  payload: SearchTablePayload
): Promise<SearchTableResponse> => {
  const allTables = tablesData as RestaurantTable[];
  const reservations = getReservations();

  const available = allTables.filter((table) => {
    const matchesType = table.type === payload.tableType;
    const matchesSeats = table.seats >= payload.guests;
    const isAlreadyBooked = reservations.some(
      (res) =>
        res.table_id === table.id &&
        res.reservationDate === payload.reservationDate &&
        res.reservationTime === payload.reservationTime
    );
    return matchesType && matchesSeats && !isAlreadyBooked;
  });

  return {
    success: true,
    data: available,
  };
};
