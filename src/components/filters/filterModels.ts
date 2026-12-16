import type { Strings } from "../../i18n/en";
import type { Language } from "../../i18n/language";
import { FilterCriteria, hasActiveFilters } from "../../data/filterCars";
import { getFilterOptions } from "../../data/filterOptions";
import {
  BuildFilterCriteria,
  CompatibilityFilter,
  HP_RANGES,
  hasActiveBuildFilters,
  HpRangeId,
} from "../../engine/filterBuilds";
import { Build } from "../../types/build";
import { Car } from "../../types/car";
import { FilterMenuModel } from "./types";

function toggled<T>(list: T[], value: T): T[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

type CarFilterModelInput = {
  cars: Car[];
  filters: FilterCriteria;
  onToggle: (category: keyof FilterCriteria, value: string) => void;
  onClear: () => void;
  resultCount: number;
  t: Strings;
  language: Language;
};

export function buildCarFilterModel({
  cars,
  filters,
  onToggle,
  onClear,
  resultCount,
  t,
  language,
}: CarFilterModelInput): FilterMenuModel {
  const options = getFilterOptions(cars, language);
  const active = hasActiveFilters(filters);

  return {
    resultLabel: t.filters.cars(resultCount),
    active,
    canClear: active,
    onClear,
    sections: [
      {
        kind: "multi",
        id: "brand",
        title: t.fields.brand,
        options: options.brands,
        selected: filters.selectedBrand,
        onToggle: (value) => onToggle("selectedBrand", value),
      },
      {
        kind: "multi",
        id: "country",
        title: t.filters.country,
        options: options.countries,
        selected: filters.selectedCountry,
        onToggle: (value) => onToggle("selectedCountry", value),
      },
      {
        kind: "multi",
        id: "type",
        title: t.fields.type,
        options: options.types,
        selected: filters.selectedType,
        onToggle: (value) => onToggle("selectedType", value),
      },
    ],
  };
}

type BuildFilterModelInput = {
  cars: Car[];
  builds: Build[];
  criteria: BuildFilterCriteria;
  onChange: (criteria: BuildFilterCriteria) => void;
  onClear: () => void;
  resultCount: number;
  t: Strings;
  language: Language;
};

const COMPATIBILITY_VALUES: CompatibilityFilter[] = ["all", "compatible", "warnings"];

// As opções de carro e marca são só as dos carros que têm build salva.
export function buildBuildFilterModel({
  cars,
  builds,
  criteria,
  onChange,
  onClear,
  resultCount,
  t,
}: BuildFilterModelInput): FilterMenuModel {
  const usedIds = new Set(builds.map((build) => build.carId));
  const usedCars = cars.filter((car) => usedIds.has(car.info.id));
  const brands = Array.from(new Set(usedCars.map((car) => car.info.brand)));
  const active = hasActiveBuildFilters(criteria);

  return {
    resultLabel: t.filters.builds(resultCount),
    active,
    canClear: active,
    onClear,
    sections: [
      {
        kind: "multi",
        id: "base-car",
        title: t.filters.baseCar,
        options: usedCars.map((car) => ({
          value: String(car.info.id),
          label: car.info.model,
        })),
        selected: criteria.carIds.map(String),
        onToggle: (value) =>
          onChange({ ...criteria, carIds: toggled(criteria.carIds, Number(value)) }),
      },
      {
        kind: "multi",
        id: "brand",
        title: t.fields.brand,
        options: brands.map((brand) => ({ value: brand, label: brand })),
        selected: criteria.brands,
        onToggle: (value) =>
          onChange({ ...criteria, brands: toggled(criteria.brands, value) }),
      },
      {
        kind: "single",
        id: "power",
        title: t.filters.power,
        options: HP_RANGES.map(({ id }) => ({ value: id, label: t.filters.hpRanges[id] })),
        value: criteria.hpRange,
        onChange: (value) =>
          onChange({ ...criteria, hpRange: value as HpRangeId }),
      },
      {
        kind: "single",
        id: "compatibility",
        title: t.filters.compatibility,
        options: COMPATIBILITY_VALUES.map((value) => ({
          value,
          label: t.filters.compatibilityOptions[value],
        })),
        value: criteria.compatibility,
        onChange: (value) =>
          onChange({ ...criteria, compatibility: value as CompatibilityFilter }),
      },
    ],
  };
}
