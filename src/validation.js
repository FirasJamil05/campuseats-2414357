// Check the checkout form values and return any errors.
export function validateCheckout(values) {
  // Store validation error messages.
  const errors = {}

  // Check whether the name has at least 3 characters.
  if (values.name.trim().length < 3) {
    errors.name = 'Enter your name (at least 3 characters).'
  }

  // Check whether the user selected a mahallah.
  if (!values.mahallah) {
    errors.mahallah = 'Choose your mahallah.'
  }

  // Check whether the user selected a pickup time.
  if (!values.pickupTime) {
    errors.pickupTime = 'Choose a pickup time.'
  } else if (
    values.pickupTime < '07:00' ||
    values.pickupTime > '22:00'
  ) {
    errors.pickupTime = 'Pickup must be between 7:00 am and 10:00 pm.'
  }

  // Return all validation errors.
  return errors
}