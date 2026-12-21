import React, { useRef, useImperativeHandle, forwardRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from 'react-leaflet';
import RouteModal from './RouteModal';
import L from 'leaflet';
import { FaRoute } from 'react-icons/fa';
import 'leaflet/dist/leaflet.css';
import { DATA_SOURCE } from '../config';

// Leafletのデフォルトアイコンの問題を修正
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// カスタムアイコン
const clientIcon = new L.Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// 地図の中心位置から地域名を取得する関数
const getAreaName = (lat, lng) => {
  // 岡山県詳細
  if (lat >= 34.6 && lat <= 34.8 && lng >= 133.8 && lng <= 134.0) {
    return "岡山市周辺";
  } else if (lat >= 34.5 && lat <= 34.7 && lng >= 133.7 && lng <= 133.9) {
    return "倉敷市周辺";
  } else if (lat >= 34.4 && lat <= 34.9 && lng >= 133.3 && lng <= 134.2) {
    return "岡山県";
  }
  // 兵庫県詳細（大阪府より先に判定）
  else if (lat >= 34.65 && lat <= 34.7 && lng >= 135.15 && lng <= 135.25) {
    return "神戸市周辺";
  } else if (lat >= 34.4 && lat <= 35.0 && lng >= 134.8 && lng <= 135.4) {
    return "兵庫県";
  }
  // 大阪府詳細
  else if (lat >= 34.65 && lat <= 34.75 && lng >= 135.45 && lng <= 135.55) {
    return "大阪市周辺";
  } else if (lat >= 34.4 && lat <= 34.9 && lng >= 135.4 && lng <= 135.8) {
    return "大阪府";
  }
  // 広島県詳細
  else if (lat >= 34.35 && lat <= 34.45 && lng >= 132.4 && lng <= 132.5) {
    return "広島市周辺";
  } else if (lat >= 34.5 && lat <= 34.6 && lng >= 133.3 && lng <= 133.4) {
    return "福山市周辺";
  } else if (lat >= 34.2 && lat <= 34.8 && lng >= 132.0 && lng <= 133.5) {
    return "広島県";
  }
  // 東京都詳細
  else if (lat >= 35.6 && lat <= 35.8 && lng >= 139.6 && lng <= 139.8) {
    return "東京都心部";
  } else if (lat >= 35.5 && lat <= 35.9 && lng >= 139.3 && lng <= 140.0) {
    return "東京都";
  }
  // 静岡県（浜松市も含む）
  else if (lat >= 34.7 && lat <= 35.3 && lng >= 137.5 && lng <= 139.0) {
    return "静岡県";
  }
  // その他の地域
  else if (lat >= 34.0 && lat <= 35.5 && lng >= 133.0 && lng <= 135.0) {
    return "中国地方";
  } else if (lat >= 34.0 && lat <= 35.0 && lng >= 135.0 && lng <= 136.0) {
    return "関西地方";
  } else if (lat >= 35.0 && lat <= 36.0 && lng >= 139.0 && lng <= 140.5) {
    return "関東地方";
  } else {
    return "日本";
  }
};

// 地図イベントを監視するコンポーネント
function MapEventHandler({ onMapMove, mapRef }) {
  const map = useMap();
  
  React.useEffect(() => {
    if (mapRef) {
      mapRef.current = map;
    }
  }, [map, mapRef]);
  
  useMapEvents({
    moveend: (e) => {
      const center = e.target.getCenter();
      const zoom = e.target.getZoom();
      onMapMove(center.lat, center.lng, zoom);
    },
  });
  return null;
}

const ClientMap = forwardRef(({ clients }, ref) => {
  const mapRef = useRef();
  const [currentArea, setCurrentArea] = useState("岡山市周辺");
  const [zoomLevel, setZoomLevel] = useState(11);
  const [routeMode, setRouteMode] = useState(false);
  const [selectedClients, setSelectedClients] = useState([]);
  const [showRouteModal, setShowRouteModal] = useState(false);

  const handleMapMove = (lat, lng, zoom) => {
    setCurrentArea(getAreaName(lat, lng));
    setZoomLevel(zoom);
  };

  const handleClientSelect = (client) => {
    if (!routeMode) return;
    
    if (selectedClients.length === 0) {
      setSelectedClients([client]);
    } else if (selectedClients.length === 1) {
      setSelectedClients([...selectedClients, client]);
      setShowRouteModal(true);
    }
  };

  const resetRouteMode = () => {
    setRouteMode(false);
    setSelectedClients([]);
    setShowRouteModal(false);
  };

  useImperativeHandle(ref, () => ({
    flyTo: (lat, lng) => {
      const map = mapRef.current;
      if (map && map.flyTo) {
        // 既存のポップアップを閉じる
        map.closePopup();
        map.flyTo([lat, lng], 15);
      }
    }
  }));

  return (
    <div style={{ position: "relative", height: "100vh", width: "100%" }}>
      {/* 地図情報表示 */}
      <div style={{
        position: "absolute",
        top: "10px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 1000,
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        padding: "8px 16px",
        borderRadius: "20px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        fontSize: "14px",
        fontWeight: "bold",
        color: "#333",
        border: "1px solid #ddd"
      }}>
        📍 {currentArea} (ズーム: {Math.round(zoomLevel)})
      </div>
      
      {/* 経路プランナーボタン */}
      <div style={{
        position: "absolute",
        top: "10px",
        right: "10px",
        zIndex: 1000
      }}>
        <button
          onClick={() => routeMode ? resetRouteMode() : setRouteMode(true)}
          style={{
            padding: "10px",
            backgroundColor: routeMode ? "#dc3545" : "#2196f3",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            display: "flex",
            alignItems: "center",
            gap: "5px"
          }}
        >
          <FaRoute size={16} />
          {routeMode ? "キャンセル" : "経路検索"}
        </button>
      </div>
      
      {/* 経路モードの説明 */}
      {routeMode && (
        <div style={{
          position: "absolute",
          top: "60px",
          right: "10px",
          zIndex: 1000,
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          padding: "10px",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          fontSize: "12px",
          maxWidth: "200px"
        }}>
          {selectedClients.length === 0 ? (
            "出発地を選択してください"
          ) : (
            "目的地を選択してください"
          )}
        </div>
      )}
      
      {/* 地図中心点の十字マーク */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: 1000,
        pointerEvents: "none",
        width: "20px",
        height: "20px"
      }}>
        {/* 縦線 */}
        <div style={{
          position: "absolute",
          top: "0",
          left: "50%",
          transform: "translateX(-50%)",
          width: "2px",
          height: "20px",
          backgroundColor: "#ff4444",
          boxShadow: "0 0 3px rgba(255, 68, 68, 0.8)"
        }}></div>
        {/* 横線 */}
        <div style={{
          position: "absolute",
          top: "50%",
          left: "0",
          transform: "translateY(-50%)",
          width: "20px",
          height: "2px",
          backgroundColor: "#ff4444",
          boxShadow: "0 0 3px rgba(255, 68, 68, 0.8)"
        }}></div>
        {/* 中心点 */}
        <div style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "4px",
          height: "4px",
          backgroundColor: "#ff4444",
          borderRadius: "50%",
          boxShadow: "0 0 4px rgba(255, 68, 68, 1)"
        }}></div>
      </div>
      
      <MapContainer 
        center={[34.660409, 133.898241]} 
        zoom={11} 
        scrollWheelZoom={true} 
        style={{ height: "100vh", width: "100%" }}
        ref={mapRef}
      >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution={`© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | ${DATA_SOURCE}`}
      />
      
        <MapEventHandler onMapMove={handleMapMove} mapRef={mapRef} />
        
        {clients.map((client) => {
          const isSelected = selectedClients.some(selected => selected.id === client.id);
          const markerIcon = isSelected ? 
            new L.Icon({
              ...clientIcon.options,
              iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
              className: 'selected-marker'
            }) : clientIcon;
            
          return (
            <Marker 
              key={client.id} 
              position={[client.lat, client.lng]} 
              icon={markerIcon}
              eventHandlers={{
                click: () => handleClientSelect(client)
              }}
            >
              <Popup maxWidth={300}>
              <div style={{ minWidth: '250px' }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>
                  {client.name}
                </h3>
                <div style={{ marginBottom: '8px' }}>
                  <strong>住所:</strong><br />
                  {client.postal_code ? `〒${client.postal_code} ` : ''}{client.address}
                </div>
                <div style={{ marginBottom: '8px' }}>
                  <strong>読み:</strong> {client.name_yomi}
                </div>
                <div style={{ marginBottom: '8px' }}>
                  <strong>電話:</strong> {client.phone || '-'}
                </div>
                {client.website && (
                  <div>
                    <a 
                      href={client.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{ color: '#007cba', textDecoration: 'none' }}
                    >
                      Webサイト →
                    </a>
                  </div>
                )}
              </div>
            </Popup>
            </Marker>
          );
        })}
      </MapContainer>
      
      {/* 経路モーダル */}
      <RouteModal
        isOpen={showRouteModal}
        onClose={() => {
          setShowRouteModal(false);
          resetRouteMode();
        }}
        startClient={selectedClients[0]}
        endClient={selectedClients[1]}
      />
    </div>
  );
});

export default ClientMap;