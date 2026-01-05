import React, { useState } from 'react'
import { Table, Tag, Spin } from 'antd'
import DetailModal from './DetailModal'

function AppealsTable({ appeals, loading }) {
  const [selectedAppeal, setSelectedAppeal] = useState(null)
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 10

  const getStatusColor = (status) => {
    const colors = {
      'В работе': 'processing',
      'Решено': 'success',
      'Отклонено': 'error'
    }
    return colors[status] || 'default'
  }

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: 'Категория',
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: 'Адрес',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'Статус',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={getStatusColor(status)}>{status}</Tag>
      ),
    },
    {
      title: 'Дата регистрации',
      dataIndex: 'created_at',
      key: 'created_at',
    },
  ]

  const handleRowClick = (record) => {
    setSelectedAppeal(record)
    setIsModalVisible(true)
  }

  const handleModalClose = () => {
    setIsModalVisible(false)
    setSelectedAppeal(null)
  }

  return (
    <>
      <Spin spinning={loading}>
        <Table
          columns={columns}
          dataSource={appeals}
          rowKey="id"
          pagination={{
            current: currentPage,
            pageSize: pageSize,
            total: appeals.length,
            showSizeChanger: false,
            showTotal: (total) => `Всего ${total} обращений`,
            onChange: (page) => setCurrentPage(page),
          }}
          onRow={(record) => ({
            onClick: () => handleRowClick(record),
            style: { cursor: 'pointer' },
          })}
          scroll={{ x: 'max-content' }}
        />
      </Spin>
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

export default AppealsTable

