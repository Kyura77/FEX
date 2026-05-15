export function estimateAndApproveCost(payload: any) {
  const count = Number(payload.output?.count ?? 1);
  const max = Number(process.env.FEX_MAX_IMAGE_COUNT ?? 4);
  return { ok: count <= max, estimated_units: count, max_units: max };
}
