import React from 'react'
import { Modal, Descriptions, Tag, Image } from 'antd'

function DetailModal({ appeal, visible, onClose }) {
  if (!appeal) return null

  const getStatusColor = (status) => {
    const colors = {
      'В работе': 'processing',
      'Решено': 'success',
      'Отклонено': 'error'
    }
    return colors[status] || 'default'
  }

  return (
    <Modal
      title={`Обращение №${appeal.id}`}
      open={visible}
      onCancel={onClose}
      footer={null}
      width={800}
    >
      <Descriptions bordered column={1}>
        <Descriptions.Item label="ID">{appeal.id}</Descriptions.Item>
        <Descriptions.Item label="Категория">{appeal.category}</Descriptions.Item>
        <Descriptions.Item label="Адрес">{appeal.address}</Descriptions.Item>
        <Descriptions.Item label="Статус">
          <Tag color={getStatusColor(appeal.status)}>{appeal.status}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Дата регистрации">
          {appeal.created_at}
        </Descriptions.Item>
        <Descriptions.Item label="Описание">
          {appeal.description}
        </Descriptions.Item>
        <Descriptions.Item label="Координаты">
          Широта: {appeal.latitude}, Долгота: {appeal.longitude}
        </Descriptions.Item>
        {appeal.photo && (
          <Descriptions.Item label="Фото">
            <Image
              src={appeal.photo}
              alt={appeal.category}
              style={{ maxWidth: '100%', borderRadius: '4px' }}
            />
          </Descriptions.Item>
        )}
      </Descriptions>
    </Modal>
  )
}

export default DetailModal

