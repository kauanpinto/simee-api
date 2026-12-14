export function computeBilling({ monthKwh, projectedKwh, tariff, freeKwh }) {
  const billableKwh = Math.max(0, monthKwh - freeKwh);
  const projectedBillableKwh = projectedKwh === null ? null : Math.max(0, projectedKwh - freeKwh);

  return {
    freeKwhApplied: Math.min(freeKwh, monthKwh),
    billableKwh,
    monthBRL: billableKwh * tariff,
    projectedBRL: projectedBillableKwh === null ? null : projectedBillableKwh * tariff,
  };
}

export function shareOf(value, part, total) {
  return total > 0 ? (value * part) / total : 0;
}
