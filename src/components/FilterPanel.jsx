import React from 'react'
import { Row, Col, Select, Input } from 'antd'
import { SearchOutlined } from '@ant-design/icons'

const { Option } = Select

function FilterPanel({ filters, onFilterChange }) {
  const handleStatusChange = (value) => {
    onFilterChange({ ...filters, status: value || null })
  }

  const handleSearchChange = (e) => {
    onFilterChange({ ...filters, search: e.target.value })
  }

  return (
    <Row gutter={16} style={{ marginBottom: 24 }}>
      <Col xs={24} sm={12} md={8}>
        <Select
          placeholder="Фильтр по статусу"
          allowClear
          style={{ width: '100%' }}
          value={filters.status}
          onChange={handleStatusChange}
        >
          <Option value="В работе">В работе</Option>
          <Option value="Решено">Решено</Option>
          <Option value="Отклонено">Отклонено</Option>
        </Select>
      </Col>
      <Col xs={24} sm={12} md={16}>
        <Input
          placeholder="Поиск по категории или адресу"
          prefix={<SearchOutlined />}
          value={filters.search}
          onChange={handleSearchChange}
          allowClear
        />
      </Col>
    </Row>
  )
}

export default FilterPanel

