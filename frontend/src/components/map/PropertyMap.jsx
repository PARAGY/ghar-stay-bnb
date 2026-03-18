import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { motion, AnimatePresence } from 'framer-motion';

// Mock properties for the map
const properties = [
  { id: '1', lat: -8.4965, lng: 115.0688, price: 135, title: 'Balian Beach Villa' },
  { id: '2', lat: -8.5, lng: 115.2, price: 342, title: 'Abiansemal Retreat' },
  { id: '3', lat: 9.5120, lng: 100.0136, price: 850, title: 'Koh Samui Estate' },
];

const createCustomIcon = (price, isActive) => {
  return L.divIcon({
    className: 'custom-leaflet-icon',
    html: `<div class="bg-white rounded-full px-3 py-1 font-bold text-sm shadow-md transition-all ${isActive ? 'bg-gray-900 text-white scale-110' : 'text-gray-900 hover:scale-110'}">$${price}</div>`,
    iconSize: [50, 30],
    iconAnchor: [25, 15],
  });
};

const PropertyMap = () => {
  const [activeProperty, setActiveProperty] = useState(null);

  // Position for Southeast Asia area roughly
  const center = [-3.0, 110.0];

  return (
    <div className="w-full h-full min-h-[500px] rounded-3xl overflow-hidden shadow-lg relative">
      <MapContainer 
        center={center} 
        zoom={4} 
        scrollWheelZoom={false} 
        className="w-full h-full absolute inset-0 z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        
        {properties.map(property => (
          <Marker 
            key={property.id} 
            position={[property.lat, property.lng]}
            icon={createCustomIcon(property.price, activeProperty === property.id)}
            eventHandlers={{
              click: () => setActiveProperty(property.id),
            }}
          >
            <Popup className="custom-popup" closeButton={false}>
              <div className="w-48 overflow-hidden rounded-xl bg-white outline-none -m-[13px]">
                <div className="aspect-[4/3] bg-gray-200" style={{ 
                  backgroundImage: 'url("https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60")', 
                  backgroundSize: 'cover' 
                }} />
                <div className="p-3">
                  <h4 className="font-bold text-gray-900 truncate">{property.title}</h4>
                  <p className="text-gray-500 text-sm mt-1">115 km away</p>
                  <p className="font-bold text-gray-900 mt-1">${property.price} <span className="font-normal text-sm text-gray-500">night</span></p>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Global styles for leaflet overrides */}
      <style dangerouslySetInnerHTML={{__html: `
        .leaflet-popup-content-wrapper { padding: 0; rounded: 12px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
        .leaflet-popup-tip { background-color: white; }
        .custom-leaflet-icon { background: transparent; border: none; }
      `}} />
    </div>
  );
};

export default PropertyMap;
