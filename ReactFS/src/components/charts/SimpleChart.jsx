import React from 'react'

export default function SimpleChart({ data, title = 'Chart' }) {
  if (!data || !data.datasets) {
    return <div>No chart data available</div>
  }

  const { labels, datasets } = data
  const maxValue = Math.max(...datasets.flatMap(d => d.data))

  return (
    <div style={{ padding: '1rem' }}>
      <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>{title}</h3>
      
      {/* Simple bar chart using CSS */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'end', 
        gap: '1rem',
        height: '200px',
        padding: '1rem 0'
      }}>
        {labels.map((label, index) => (
          <div key={label} style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center',
              height: '180px',
              justifyContent: 'flex-end'
            }}>
              {datasets.map((dataset, datasetIndex) => (
                <div
                  key={datasetIndex}
                  style={{
                    width: '30px',
                    height: `${(dataset.data[index] / maxValue) * 150}px`,
                    backgroundColor: dataset.backgroundColor || '#007bff',
                    border: `1px solid ${dataset.borderColor || '#0056b3'}`,
                    marginBottom: '2px',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '0.75rem',
                    padding: '2px'
                  }}
                  title={`${dataset.label}: ${dataset.data[index]}`}
                >
                  {dataset.data[index]}
                </div>
              ))}
            </div>
            <div style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>
              {label}
            </div>
          </div>
        ))}
      </div>
      
      {/* Legend */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '1rem',
        marginTop: '1rem'
      }}>
        {datasets.map((dataset, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              width: '12px',
              height: '12px',
              backgroundColor: dataset.backgroundColor,
              border: `1px solid ${dataset.borderColor}`
            }} />
            <span style={{ fontSize: '0.875rem' }}>{dataset.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}