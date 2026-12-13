(() => {
  const lab = document.querySelector("#aero-live-demo");
  if (!lab) return;

  const vehicles = {
    f1: {
      name: "Formula 1",
      label: "Racing car",
      image: "assets/vehicles/formula-1-cutout.png",
      imageAlt: "Formula 1 car in Red Bull Racing livery",
      dragArea: 1.5,
      verticalArea: 3.1,
      explanation: "At speed, F1 wings and the floor push the car down. This can help its tyres grip in corners, but it also adds air resistance."
    },
    road: {
      name: "Road car",
      label: "Passenger car",
      image: "assets/vehicles/road-car-cutout-left.png",
      imageAlt: "Silver BMW performance sedan viewed from the side",
      dragArea: 0.65,
      verticalArea: 0.18,
      explanation: "Road cars are usually shaped to meet less air resistance and stay stable. At highway speed, this can reduce the energy needed to keep moving."
    }
  };
  const speedInput = lab.querySelector("#aero-speed");
  const speedOutput = lab.querySelector("#aero-speed-value");
  const densityInput = lab.querySelector("#aero-density");
  const densityOutput = lab.querySelector("#aero-density-value");
  const dragOutput = lab.querySelector("#aero-drag");
  const powerOutput = lab.querySelector("#aero-power");
  const verticalOutput = lab.querySelector("#aero-vertical");
  const comparisonBody = lab.querySelector("#aero-comparison");
  const explanation = lab.querySelector("#aero-explanation");
  const sceneLabel = lab.querySelector("#aero-scene-label");
  const vehicleImage = lab.querySelector("#aero-vehicle-image");
  const vehicleStage = lab.querySelector(".aero-vehicle-stage");
  const flowGroups = {
    f1: lab.querySelector("#flow-f1"),
    road: lab.querySelector("#flow-road")
  };
  const numberFormat = new Intl.NumberFormat("en", { maximumFractionDigits: 0 });
  let selectedVehicle = "f1";

  function calculate(vehicle, speedKmh, airDensity) {
    const speed = speedKmh / 3.6;
    const dynamicPressure = 0.5 * airDensity * speed * speed;
    const drag = dynamicPressure * vehicle.dragArea;
    return {
      drag,
      power: drag * speed,
      vertical: dynamicPressure * vehicle.verticalArea
    };
  }

  function formatVertical(force) {
    if (Math.abs(force) < 0.5) return "≈ 0 N";
    return `${numberFormat.format(Math.abs(force))} N ${force > 0 ? "downforce" : "lift"}`;
  }

  function updateDemo() {
    const speed = Number(speedInput.value);
    const airDensity = Number(densityInput.value);
    const selected = vehicles[selectedVehicle];
    const selectedResult = calculate(selected, speed, airDensity);

    speedOutput.value = `${speed} km/h`;
    speedOutput.textContent = `${speed} km/h`;
    densityOutput.value = `${airDensity.toFixed(3)} kg/m³`;
    densityOutput.textContent = densityOutput.value;
    densityInput.setAttribute("aria-valuetext", `${airDensity.toFixed(3)} kilograms per cubic meter`);
    dragOutput.textContent = `${numberFormat.format(selectedResult.drag)} N`;
    powerOutput.textContent = `${(selectedResult.power / 1000).toFixed(1)} kW`;
    verticalOutput.textContent = formatVertical(selectedResult.vertical);
    explanation.textContent = selected.explanation;
    sceneLabel.textContent = `${selected.name} · ${selected.label}`;
    lab.style.setProperty("--flow-duration", `${Math.max(1.2, 8.5 - speed / 35)}s`);
    vehicleStage.classList.toggle("is-road", selectedVehicle === "road");

    if (vehicleImage.dataset.vehicle !== selectedVehicle) {
      vehicleImage.src = selected.image;
      vehicleImage.alt = selected.imageAlt;
      vehicleImage.dataset.vehicle = selectedVehicle;
    }
    Object.entries(flowGroups).forEach(([key, group]) => {
      group.style.display = key === selectedVehicle ? "" : "none";
    });
    lab.querySelectorAll("[data-aero-vehicle]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.aeroVehicle === selectedVehicle));
    });

    comparisonBody.innerHTML = Object.entries(vehicles).map(([key, vehicle]) => {
      const result = calculate(vehicle, speed, airDensity);
      return `<tr aria-current="${key === selectedVehicle}"><th scope="row">${vehicle.name}</th><td>${numberFormat.format(result.drag)} N</td><td>${(result.power / 1000).toFixed(1)} kW</td><td>${formatVertical(result.vertical)}</td></tr>`;
    }).join("");
  }

  lab.addEventListener("click", (event) => {
    const button = event.target.closest("[data-aero-vehicle]");
    if (!button || !lab.contains(button)) return;
    selectedVehicle = button.dataset.aeroVehicle;
    updateDemo();
  });
  speedInput.addEventListener("input", updateDemo);
  densityInput.addEventListener("input", updateDemo);
  updateDemo();
})();
