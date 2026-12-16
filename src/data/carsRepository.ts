import { Car } from "../types/car";
import { carsMoch } from "./carsMoch";

// Implementação local (mock). A do banco está em src/supabase/carsRepository.ts.
export interface CarsRepository {
  // quando existe, o catálogo nasce pronto
  initialCars?: Car[];
  getCars(): Promise<Car[]>;
  getCachedCars?(): Promise<Car[]>;
}

export const localCarsRepository: CarsRepository = {
  initialCars: carsMoch,
  getCars: async () => carsMoch,
};
