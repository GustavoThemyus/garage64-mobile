import { carText, Language, STRINGS } from "../i18n/language";
import { Car } from "../types/car";

type SpecValue = string | number | number[];

export type DetailRow = { key: string; label: string; value: string };

export type PerformanceStat = {
  key: string;
  label: string;
  value: string;
  unit: string;
  detail?: string;
};

// "1999" vira "1990s"
function decadeOf(year: number, language: Language): string {
  return STRINGS[language].values.decade(Math.floor(year / 10) * 10);
}

function formatSpecValue(field: string, value: SpecValue, language: Language): string {
  if (field === "weight" && Array.isArray(value)) {
    return `${value[0]} kg / ${value[1]} lb`;
  }
  if (field === "displacement" && typeof value === "number") {
    return `${value.toFixed(1)} L`;
  }
  if (field === "valves" && typeof value === "number") {
    return value === 0 ? STRINGS[language].values.noValves : String(value);
  }
  return carText(String(value), language);
}

// O rótulo vem dos textos da interface, nunca do nome da chave.
export function getSpecRows(car: Car, language: Language = "en"): DetailRow[] {
  const labels: Record<string, string> = STRINGS[language].fields;
  return Object.entries(car.specs).map(([field, value]) => ({
    key: field,
    label: labels[field] ?? field,
    value: formatSpecValue(field, value, language),
  }));
}

export function getIdentificationRows(car: Car, language: Language = "en"): DetailRow[] {
  const { info } = car;
  const label = STRINGS[language].fields;
  return [
    { key: "brand", label: label.brand, value: info.brand },
    { key: "model", label: label.model, value: info.model },
    { key: "year", label: label.year, value: String(info.year) },
    { key: "decade", label: label.decade, value: decadeOf(info.year, language) },
    { key: "color", label: label.color, value: carText(info.color, language) },
    { key: "generation", label: label.generation, value: carText(info.generation, language) },
  ];
}

// torque é [Nm, rpm] (duas grandezas); topSpeed é [km/h, mph] (uma, em duas unidades)
export function getPerformanceStats(
  performance: Car["performance"],
  language: Language = "en",
): PerformanceStat[] {
  const { hp, torque, topSpeed, acceleration, consumption } = performance;
  const { fields: label, values } = STRINGS[language];

  return [
    { key: "hp", label: label.hp, value: String(hp), unit: "HP" },
    {
      key: "torque",
      label: label.torque,
      value: String(torque[0]),
      unit: "Nm",
      detail: values.atRpm(torque[1]),
    },
    {
      key: "topSpeed",
      label: label.topSpeed,
      value: String(topSpeed[0]),
      unit: "km/h",
      detail: `${topSpeed[1]} mph`,
    },
    {
      key: "acceleration",
      label: label.acceleration,
      value: acceleration.toFixed(1),
      unit: "s",
      detail: values.zeroTo100,
    },
    {
      key: "consumption",
      label: label.consumption,
      value: String(consumption),
      unit: "km/L",
    },
  ];
}
