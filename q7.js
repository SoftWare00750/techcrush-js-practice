function formatName(firstName, lastName) {
  const formattedFirst =
    firstName.trim().charAt(0).toUpperCase() +
    firstName.trim().slice(1).toLowerCase();

  const formattedLast = lastName.trim().toUpperCase();

  return `${formattedLast}, ${formattedFirst}`;
}

console.log(formatName("  esther  ", "  ogbu  "));
