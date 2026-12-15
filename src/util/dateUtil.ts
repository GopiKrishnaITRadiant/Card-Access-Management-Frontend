type DateInput = string | Date | null | undefined;

const HAS_ZONE = /(Z|[+-]\d{2}:?\d{2})$/i;

export const formatDateTime = (value: DateInput, empty = "—"): string => {
  if (!value) return empty;

  let d: Date;
  if (typeof value === "string") {
    // no Z/offset (e.g. SAP sync log times) -> these are stored in UTC
    d = new Date(HAS_ZONE.test(value) ? value : value + "Z");
  } else {
    d = value;
  }
  if (Number.isNaN(d.getTime())) return empty;

  return d.toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    // timeZoneName: "short",
  });
};
