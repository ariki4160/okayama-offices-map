import React, { useState } from 'react';
import { FaMap, FaSearch } from 'react-icons/fa';
import ClientMap from './ClientMap';
import { APP_NAME } from '../config';

function MobileLayout({ clients }) {
  const [activeTab, setActiveTab] = useState('map');
  const [searchTerm, setSearchTerm] = useState('');
  const mapRef = React.useRef();

  const filteredClients = clients.filter(client => 
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.name_yomi.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleClientClick = (client) => {
    // 先に地図タブに切り替え
    setActiveTab('map');
    
    // 少し遅延して地図の移動を実行
    setTimeout(() => {
      if (mapRef.current && mapRef.current.flyTo) {
        mapRef.current.flyTo(client.lat, client.lng);
      }
    }, 100);
  };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* ヘッダー */}
      <div style={{
        backgroundColor: '#2196f3',
        color: 'white',
        padding: '10px 15px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        minHeight: '50px'
      }}>
        <h1 style={{ margin: 0, fontSize: '16px' }}>{APP_NAME}</h1>
      </div>

      {/* メインコンテンツ */}
      <div style={{ flex: 1, position: 'relative', paddingBottom: '60px' }}>
        {activeTab === 'map' ? (
          <ClientMap ref={mapRef} clients={filteredClients} />
        ) : (
          <div style={{ height: '100%', backgroundColor: '#f8f9fa', padding: '15px' }}>
            {/* 検索ボックス */}
            <div style={{ marginBottom: '15px' }}>
              <input
                type="text"
                placeholder="クライアント名、読みで検索"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  fontSize: '16px',
                  border: '1px solid #dee2e6',
                  borderRadius: '8px',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>
            
            {/* 検索結果 */}
            <div style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
              {filteredClients.length}件見つかりました
            </div>
            
            {/* クライアントリスト */}
            <div style={{ height: 'calc(100% - 80px)', overflowY: 'auto' }}>
              {filteredClients.map((client) => (
                <div
                  key={client.id}
                  onClick={() => handleClientClick(client)}
                  style={{
                    padding: '15px',
                    marginBottom: '10px',
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    border: '1px solid #e9ecef',
                    cursor: 'pointer',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                  }}
                >
                  <div style={{
                    fontWeight: 'bold',
                    fontSize: '16px',
                    marginBottom: '5px',
                    color: '#333'
                  }}>
                    {client.name}
                  </div>
                  <div style={{ fontSize: '14px', color: '#666' }}>
                    {client.address}
                  </div>
                  <div style={{ fontSize: '12px', color: '#999', marginTop: '5px' }}>
                    読み: {client.name_yomi}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 下部タブバー */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        display: 'flex',
        backgroundColor: '#f8f9fa',
        borderTop: '1px solid #dee2e6',
        height: '60px',
        zIndex: 1000,
        boxShadow: '0 -2px 8px rgba(0,0,0,0.1)'
      }}>
        <button
          onClick={() => setActiveTab('map')}
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none',
            backgroundColor: activeTab === 'map' ? '#e3f2fd' : 'transparent',
            color: activeTab === 'map' ? '#2196f3' : '#666',
            cursor: 'pointer',
            fontSize: '12px'
          }}
        >
          <FaMap size={20} />
          <span style={{ marginTop: '4px' }}>地図</span>
        </button>
        
        <button
          onClick={() => setActiveTab('search')}
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none',
            backgroundColor: activeTab === 'search' ? '#e3f2fd' : 'transparent',
            color: activeTab === 'search' ? '#2196f3' : '#666',
            cursor: 'pointer',
            fontSize: '12px'
          }}
        >
          <FaSearch size={20} />
          <span style={{ marginTop: '4px' }}>検索</span>
        </button>
      </div>
    </div>
  );
}

export default MobileLayout;