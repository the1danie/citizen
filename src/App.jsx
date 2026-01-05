import React, { useState, useEffect } from 'react'
import { Layout, Tabs } from 'antd'
import AppealsTable from './components/AppealsTable'
import MapView from './components/MapView'
import FilterPanel from './components/FilterPanel'
import './App.css'

const { Header, Content } = Layout

function App() {
  const [appeals, setAppeals] = useState([])
  const [filteredAppeals, setFilteredAppeals] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    status: null,
    search: ''
  })

  useEffect(() => {
    // Загрузка данных из data.json
    fetch('/data.json')
      .then(response => response.json())
      .then(data => {
        setAppeals(data)
        setFilteredAppeals(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Ошибка загрузки данных:', error)
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    // Применение фильтров
    let filtered = [...appeals]

    if (filters.status) {
      filtered = filtered.filter(item => item.status === filters.status)
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      filtered = filtered.filter(
        item =>
          item.category.toLowerCase().includes(searchLower) ||
          item.address.toLowerCase().includes(searchLower)
      )
    }

    setFilteredAppeals(filtered)
  }, [filters, appeals])

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
  }

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <h1>Обращения граждан</h1>
      </Header>
      <Content className="app-content">
        <FilterPanel filters={filters} onFilterChange={handleFilterChange} />
        <Tabs
          defaultActiveKey="table"
          items={[
            {
              key: 'table',
              label: 'Таблица',
              children: (
                <AppealsTable
                  appeals={filteredAppeals}
                  loading={loading}
                />
              )
            },
            {
              key: 'map',
              label: 'Карта',
              children: (
                <MapView
                  appeals={filteredAppeals}
                  loading={loading}
                />
              )
            }
          ]}
        />
      </Content>
    </Layout>
  )
}

export default App

