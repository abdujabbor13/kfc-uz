import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const containerStyle = {
  width: '790px',
  height: '800px',
  borderRadius: '32px'
};

const center = {
  lat: 41.311081, // Tashkent
  lng: 69.240562
};

export default function Map() {
  return (
      <LoadScript googleMapsApiKey="AIzaSyC5eA4jNNBbtoKc93kzG6WqmzrFzp3tFDs">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={12}
      >
        <Marker position={center} />
      </GoogleMap>
    </LoadScript>
  );
}
