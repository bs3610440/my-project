import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import { useState } from 'react';

const containerStyle = {
  width: "100%",
  height: "500px"
};

const center = {
  lat: 28.6139,
  lng: 77.2090
};

export default function Map() {
  const [position, setPosition] = useState(null);
  const [address, setAddress] = useState("");

  const handleClick = async (e) => {
    const lat = e.latLng.lat();
    const lng = e.latLng.lng();

    setPosition({ lat, lng });

    // 🔥 Reverse Geocoding
    const res = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=AIzaSyCqgcHznudAGgccLHWNx1r03Di6Bv0OUgA`
    );

    const data = await res.json();

    if (data.results.length > 0) {
      setAddress(data.results[0].formatted_address);
    }
  };

  return (
    <LoadScript googleMapsApiKey="AIzaSyCqgcHznudAGgccLHWNx1r03Di6Bv0OUgA">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={12}
        onClick={handleClick}
      >
        {position && (
          <Marker position={position} />
        )}
      </GoogleMap>

      {address && (
        <div style={{ marginTop: "10px" }}>
          <h3>📍 Address:</h3>
          <p>{address}</p>
        </div>
      )}
    </LoadScript>
  );
}