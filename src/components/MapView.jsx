import React, { useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { Spin } from 'antd'
import L from 'leaflet'
import DetailModal from './DetailModal'
import 'leaflet/dist/leaflet.css'

// Исправление иконок маркеров для Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

function MapView({ appeals, loading }) {
  const [selectedAppeal, setSelectedAppeal] = useState(null)
  const [isModalVisible, setIsModalVisible] = useState(false)

  // Центр карты (Костанай)
  const center = [53.2205, 63.6283]

  const getStatusColor = (status) => {
    const colors = {
      'В работе': '#1890ff',
      'Решено': '#52c41a',
      'Отклонено': '#ff4d4f'
    }
    return colors[status] || '#999'
  }

  const handleMarkerClick = (appeal) => {
    setSelectedAppeal(appeal)
    setIsModalVisible(true)
  }

  const handleModalClose = () => {
    setIsModalVisible(false)
    setSelectedAppeal(null)
  }

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
      </div>
    )
  }

  return (
    <>
      <div style={{ height: '600px', width: '100%', borderRadius: '8px', overflow: 'hidden' }}>
        <MapContainer
          center={center}
          zoom={13}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {appeals.map((appeal) => (
            <Marker
              key={appeal.id}
              position={[appeal.latitude, appeal.longitude]}
              eventHandlers={{
                click: () => handleMarkerClick(appeal),
              }}
            >
              <Popup>
                <div>
                  <strong>ID: {appeal.id}</strong>
                  <br />
                  <strong>Категория:</strong> {appeal.category}
                  <br />
                  <strong>Адрес:</strong> {appeal.address}
                  <br />
                  <strong>Статус:</strong>{' '}
                  <span style={{ color: getStatusColor(appeal.status) }}>
                    {appeal.status}
                  </span>
                  <br />
                  <em style={{ fontSize: '12px', color: '#666' }}>
                    Нажмите для подробностей
                  </em>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
      {selectedAppeal && (
        <DetailModal
          appeal={selectedAppeal}
          visible={isModalVisible}
          onClose={handleModalClose}
        />
      )}
    </>
  )
}

export default MapView

