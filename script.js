let streetViewUrl = "";
const googleKey = "YOUR_GOOGLE_API_KEY";

async function getHouse() {
  const address = document.getElementById("address").value;

  const geoRes = await fetch(
    `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${googleKey}`
  );

  const geoData = await geoRes.json();
  const location = geoData.results[0].geometry.location;

  streetViewUrl = `https://maps.googleapis.com/maps/api/streetview?size=800x600&location=${location.lat},${location.lng}&key=${googleKey}`;

  document.getElementById("houseImage").src = streetViewUrl;
}

async function generateLights() {
  const packageType = document.getElementById("package").value;

  const res = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      imageUrl: streetViewUrl,
      packageType
    })
  });

  const data = await res.json();
  document.getElementById("result").src = data.image;
}
