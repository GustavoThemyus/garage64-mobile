import AsyncStorage from "@react-native-async-storage/async-storage";

import { CarsRepository } from "../data/carsRepository";
import { Car } from "../types/car";
import { getSupabase } from "./client";

function isCar(value: unknown): value is Car {
  if (typeof value !== "object" || value === null) return false;
  const car = value as Record<string, unknown>;
  const info = car.info as Record<string, unknown> | undefined;
  return (
    typeof info?.id === "number" &&
    ["specs", "performance", "rules", "history"].every(
      (group) => typeof car[group] === "object" && car[group] !== null,
    )
  );
}

const CACHE_KEY = "garage64:cars:v1";

// Lê a tabela cars (cada linha guarda o próprio Car em `data`). Sem `initialCars` de propósito:
// o provider mostra "Loading" e só depois do banco. Se o banco falhar ou vier vazio, usa o catálogo local.
export function createSupabaseCarsRepository(
  fallback: CarsRepository,
): CarsRepository {
  return {
    // a última resposta do banco: a partir da segunda abertura o catálogo aparece na hora
    async getCachedCars() {
      try {
        const data: unknown = JSON.parse((await AsyncStorage.getItem(CACHE_KEY)) ?? "[]");
        return Array.isArray(data) ? data.filter(isCar) : [];
      } catch {
        return [];
      }
    },
    async getCars() {
      try {
        const { data, error } = await getSupabase()
          .from("cars")
          .select("data")
          .order("id");
        if (error) throw error;
        const cars = (data ?? []).map((row) => row.data).filter(isCar);
        if (cars.length === 0) return fallback.getCars();
        AsyncStorage.setItem(CACHE_KEY, JSON.stringify(cars)).catch(() => {});
        return cars;
      } catch {
        return fallback.getCars();
      }
    },
  };
}
