function getCamera() {
  navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
      document.getElementById("video").srcObject = stream;
    })
    .catch(err => {
      alert("Camera access was denied.");
    });
}

function getLocation() {
  if (!navigator.geolocation) {
    alert("Geolocation not supported.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      document.getElementById("location").innerHTML =
        "Latitude: " + pos.coords.latitude +
        "<br>Longitude: " + pos.coords.longitude;
    },
    (err) => {
      alert("Location permission denied.");
    }
  );
}
