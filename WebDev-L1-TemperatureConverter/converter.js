const form = document.querySelector("form");
const input = document.querySelector("#temperature");
const unit = document.querySelector("#unit");
const error = document.querySelector("#error");
const outputs = ["celsius", "fahrenheit", "kelvin"].map((id) => document.getElementById(id));
const minimum = { C: -273.15, F: -459.67, K: 0 };
const labels = { C: "°C", F: "°F", K: "K" };

function convert(value, scale) {
  if (value === minimum[scale]) {
    return [minimum.C, minimum.F, minimum.K];
  }

  switch (scale) {
    case "F": {
      const celsius = (value - 32) / 1.8;
      return [celsius, value, celsius + 273.15];
    }
    case "K": {
      const celsius = value - 273.15;
      return [celsius, celsius * 1.8 + 32, value];
    }
    default:
      return [value, value * 1.8 + 32, value + 273.15];
  }
}

function validate(required) {
  const value = input.valueAsNumber;
  const scale = unit.value;
  let message = "";
  let results;

  if (input.validity.badInput || (input.value !== "" && !Number.isFinite(value))) {
    message = "Enter a valid number.";
  } else if (input.value === "") {
    if (required) message = "Enter a temperature.";
  } else if (value < minimum[scale]) {
    message = `Absolute zero is ${minimum[scale]} ${labels[scale]}. Enter that value or a higher temperature.`;
  } else {
    results = convert(value, scale);
    if (!results.every(Number.isFinite)) {
      message = "This temperature is too large to convert.";
    }
  }

  error.textContent = message;
  input.setAttribute("aria-invalid", String(Boolean(message)));
  return message ? undefined : results;
}

function updateResults(results) {
  outputs.forEach((output, index) => {
    if (!results) {
      output.textContent = "—";
      return;
    }

    const value = results[index];
    const rounded = Number(value.toFixed(2));
    output.textContent = Math.abs(value) >= 1e12 ? value.toExponential(2) : String(rounded);
  });
}

function handleEdit() {
  validate(false);
  updateResults();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const results = validate(true);
  updateResults(results);
  if (!results) input.focus();
});

input.addEventListener("input", handleEdit);
unit.addEventListener("change", handleEdit);

