document.getElementById("tripForm").addEventListener("submit", function(e){
    e.preventDefault();

    // Get input values
    const start = document.getElementById("start").value;
    const destination = document.getElementById("destination").value;
    const stops = document.getElementById("stops").value.split(',').map(s => s.trim()).filter(s => s);
    const people = parseInt(document.getElementById("people").value);
    const tripType = document.getElementById("tripType").value;
    const mode = document.getElementById("mode").value;
    const days = parseInt(document.getElementById("days").value);

    // Simple distance map (demo purposes)
    const distanceMap = {
        "bus": 40,
        "car": 60,
        "train": 70
    };

    const travelSpeed = distanceMap[mode];
    const travelTime = 5; // For demo, assume 5 hours total (could be improved later)

    // Cost calculations
    const transportCostPerKm = {"bus": 5, "car": 10, "train": 8};
    const hotelCostPerNight = tripType === "solo" ? 1000 : 2000;
    const foodCostPerDay = 500;

    const totalTransportCost = travelTime * transportCostPerKm[mode] * people;
    const totalHotelCost = hotelCostPerNight * days;
    const totalFoodCost = foodCostPerDay * people * days;
    const totalCost = totalTransportCost + totalHotelCost + totalFoodCost;

    // Trip Flow Generator
    let tripFlow = `<h3>Trip Plan from ${start} to ${destination}</h3><ul>`;
    for(let i=1; i<=days; i++){
        tripFlow += `<li>Day ${i}: `;
        if(i === 1){
            tripFlow += `Travel to ${destination} ${stops.length ? "via " + stops.join(", ") : ""}, check-in & rest`;
        } else if(i === days){
            tripFlow += `Sightseeing / return journey`;
        } else {
            tripFlow += `Sightseeing / activities`;
        }
        tripFlow += `</li>`;
    }
    tripFlow += `</ul>`;

    tripFlow += `<h3>Estimated Cost</h3>
                 <ul>
                    <li>Transport: ₹${totalTransportCost}</li>
                    <li>Hotel: ₹${totalHotelCost}</li>
                    <li>Food: ₹${totalFoodCost}</li>
                    <li><b>Total: ₹${totalCost}</b></li>
                 </ul>`;

    document.getElementById("tripOutput").innerHTML = tripFlow;
});