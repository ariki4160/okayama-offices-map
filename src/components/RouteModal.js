import React from 'react';
import { FaTimes, FaRoad } from 'react-icons/fa';

function RouteModal({ isOpen, onClose, startClient, endClient }) {
  if (!isOpen || !startClient || !endClient) return null;

  // 2地点間の直線距離を計算（ハーバーサイン公式）
  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371; // 地球の半径（km）
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const directDistance = calculateDistance(
    startClient.lat, startClient.lng,
    endClient.lat, endClient.lng
  );

  // 実際の道路距離は直線距離の1.3-1.5倍程度
  const shortDistance = directDistance * 1.3;


  const routes = [
    {
      id: 1,
      type: '最短距離',
      distance: `${shortDistance.toFixed(1)}km`,
      icon: <FaRoad />,
      color: '#4caf50'
    }
  ];

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      zIndex: 2000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        maxWidth: '400px',
        width: '100%',
        maxHeight: '80vh',
        overflow: 'auto'
      }}>
        {/* ヘッダー */}
        <div style={{
          padding: '20px',
          borderBottom: '1px solid #eee',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h3 style={{ margin: 0, fontSize: '18px' }}>経路候補</h3>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '20px',
              cursor: 'pointer',
              color: '#666'
            }}
          >
            <FaTimes />
          </button>
        </div>

        {/* 出発地・目的地 */}
        <div style={{ padding: '20px', borderBottom: '1px solid #eee' }}>
          <div style={{ marginBottom: '10px' }}>
            <div style={{ fontSize: '12px', color: '#666' }}>出発地</div>
            <div style={{ fontWeight: 'bold' }}>{startClient.name}</div>
          </div>
          <div>
            <div style={{ fontSize: '12px', color: '#666' }}>目的地</div>
            <div style={{ fontWeight: 'bold' }}>{endClient.name}</div>
          </div>
        </div>

        {/* 経路候補 */}
        <div style={{ padding: '20px' }}>
          {routes.map((route) => (
            <div
              key={route.id}
              style={{
                padding: '15px',
                marginBottom: '10px',
                border: `2px solid ${route.color}`,
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onClick={() => {
                // 経路選択時の処理
                console.log(`${route.type}ルートを選択`);
                onClose();
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '8px'
              }}>
                <span style={{ color: route.color, marginRight: '8px' }}>
                  {route.icon}
                </span>
                <span style={{ fontWeight: 'bold', color: route.color }}>
                  {route.type}
                </span>
              </div>
              
              <div style={{
                textAlign: 'center',
                fontSize: '14px',
                color: '#666'
              }}>
                <span>📏 {route.distance}</span>
              </div>
            </div>
          ))}
        </div>

        {/* 注意書き */}
        <div style={{
          padding: '15px 20px 0',
          fontSize: '12px',
          color: '#666',
          textAlign: 'center'
        }}>
          ※ 表示される距離は概算値です<br />
          詳細な距離、時間、料金については<br />
          Google Maps でご確認ください。
        </div>

        {/* フッター */}
        <div style={{
          padding: '20px',
          borderTop: '1px solid #eee',
          textAlign: 'center'
        }}>
          <button
            onClick={() => {
              // Google Mapsで開く
              const url = `https://www.google.com/maps/dir/${startClient.lat},${startClient.lng}/${endClient.lat},${endClient.lng}`;
              window.open(url, '_blank');
            }}
            style={{
              padding: '10px 20px',
              backgroundColor: '#2196f3',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Google Mapsで開く
          </button>
        </div>
      </div>
    </div>
  );
}

export default RouteModal;