import React, { useState, useEffect, useRef } from 'react';
import ClientMap from './components/ClientMap';
import ClientList from './components/ClientList';
import MobileLayout from './components/MobileLayout';
import { clients as allClients } from './data/clients';

function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const mapRef = useRef();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleClientClick = (client) => {
    if (mapRef.current) {
      mapRef.current.flyTo(client.lat, client.lng);
    }
  };

  if (isMobile) {
    return <MobileLayout clients={allClients} />;
  }

  return (
    <div className="App" style={{ display: 'flex', height: '100vh' }}>
      <ClientList
        clients={allClients}
        onClientClick={handleClientClick}
      />
      <div style={{ flex: 1 }}>
        <ClientMap ref={mapRef} clients={allClients} />
      </div>
    </div>
  );
}

export default App;
