export function calculateGiftSplit(inrAmount) {
  const amount = Number(inrAmount);
  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error("Invalid INR amount");
  }

  const creatorShare = Number((amount * 0.6).toFixed(2));
  const ownerShare = Number((amount * 0.4).toFixed(2));

  return {
    totalInr: amount,
    creatorShare,
    ownerShare
  };
}
