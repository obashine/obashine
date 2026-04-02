'use client'
import Map, { Marker } from 'react-map-gl'
import 'mapbox-gl/dist/mapbox-gl.css'

interface PropertyMapProps {
  latitude: number
  longitude: number
}

export default function PropertyMap({ latitude, longitude }: PropertyMapProps) {
  return (
    <Map
      mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
      initialViewState={{ longitude, latitude, zoom: 14 }}
      style={{ width: '100%', height: '400px' }}
      mapStyle="mapbox://styles/mapbox/streets-v11"
    >
      <Marker longitude={longitude} latitude={latitude} color="#B8860B" />
    </Map>
  )
}