import React, { useState } from "react";
import { APP_NAME } from "../config";

function ClientList({
  clients,
  onClientClick,
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const itemsPerPage = 10;
  
  const filteredClients = clients.filter(client => 
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.name_yomi.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const totalPages = Math.ceil(filteredClients.length / itemsPerPage);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentClients = filteredClients.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div
      style={{
        width: "320px",
        height: "100vh",
        backgroundColor: "#f8f9fa",
        borderRight: "1px solid #dee2e6",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ padding: "20px", paddingBottom: "10px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "10px",
          }}
        >
          <h2 style={{ margin: "0", fontSize: "18px", color: "#333" }}>
            {APP_NAME}
          </h2>
        </div>
        
        <div style={{ marginBottom: "10px", display: "flex", gap: "5px" }}>
          <input
            type="text"
            placeholder="クライアント名、読みで検索"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              flex: 1,
              padding: "6px 8px",
              fontSize: "12px",
              border: "1px solid #dee2e6",
              borderRadius: "4px",
              outline: "none",
            }}
          />
          <button
            onClick={() => setSearchTerm("")}
            style={{
              padding: "6px 10px",
              fontSize: "12px",
              border: "1px solid #dee2e6",
              borderRadius: "4px",
              backgroundColor: "white",
              cursor: "pointer",
              color: "#666",
            }}
          >
            リセット
          </button>
        </div>

        <div style={{ fontSize: "12px", color: "#666" }}>
          全{filteredClients.length}件 ({currentPage}/{totalPages}ページ)
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "0 20px" }}>
        {currentClients.map((client) => (
          <div
            key={client.id}
            onClick={() => onClientClick(client)}
            style={{
              padding: "12px",
              marginBottom: "8px",
              backgroundColor: "white",
              borderRadius: "6px",
              border: "1px solid #e9ecef",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#e3f2fd";
              e.target.style.borderColor = "#2196f3";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "white";
              e.target.style.borderColor = "#e9ecef";
            }}
          >
            <div
              style={{
                fontWeight: "bold",
                fontSize: "14px",
                marginBottom: "4px",
              }}
            >
              {client.name}
            </div>
            <div style={{ fontSize: "12px", color: "#666" }}>
              {client.address}
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: "20px", borderTop: "1px solid #dee2e6" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            style={{
              padding: "8px 12px",
              fontSize: "12px",
              border: "1px solid #dee2e6",
              borderRadius: "4px",
              backgroundColor: currentPage === 1 ? "#f8f9fa" : "white",
              color: currentPage === 1 ? "#6c757d" : "#495057",
              cursor: currentPage === 1 ? "not-allowed" : "pointer",
            }}
          >
            前へ
          </button>

          <span style={{ fontSize: "12px", color: "#666" }}>
            {currentPage} / {totalPages}
          </span>

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            style={{
              padding: "8px 12px",
              fontSize: "12px",
              border: "1px solid #dee2e6",
              borderRadius: "4px",
              backgroundColor: currentPage === totalPages ? "#f8f9fa" : "white",
              color: currentPage === totalPages ? "#6c757d" : "#495057",
              cursor: currentPage === totalPages ? "not-allowed" : "pointer",
            }}
          >
            次へ
          </button>
        </div>
      </div>
    </div>
  );
}

export default ClientList;
