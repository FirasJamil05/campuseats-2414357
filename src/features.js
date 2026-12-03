// Prepare cart lines before saving an order.
export function prepareCartLinesForOrder(cartLines) {

  // Create a new array with trimmed order notes.
  return cartLines.map((line) => ({
    ...line,
    note: (line.note ?? '').trim(),
  }))
}