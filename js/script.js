let input = document.getElementById("input");
let btn = document.getElementById("btn");
let ipAddress = document.getElementById("ipAddress");
let Location = document.getElementById("location");
let timezone = document.getElementById("timezone");
let isp = document.getElementById("isp");
let iFrame = document.getElementById("iFrame");

btn.addEventListener("click", () => {
  const resultInput = input.value.trim();

  if (!resultInput) {
    alert("Please inter an Ip Address");
    return;
  }

  fetch(`http://ip-api.com/json/${resultInput}`)
    .then((res) => res.json())
    .then((data) => {
      const lat = data.lat;
      const lon = data.lon;
      console.log(data);
      ipAddress.textContent = data.query || "غير متوفر";
      Location.textContent = `${data.city}, ${data.country}` || "غير متوفر";
      timezone.textContent = data.timezone || "غير متوفر";
      isp.textContent = data.isp || "غير متوفر";
      iFrame.src = `https://maps.google.com/maps?q=${lat},${lon}&z=10&output=embed`;
    })
    .catch((err) => {
      console.error("Error ", err);
      alert("Data is not response");
    });
});
