import React from 'react'

export default function TabsScrollable({ tabs=[], active, onChange }) {
return (
<div className="tabs-scroll">
{tabs.map(t => (
<button key={t.key} className={`tab ${active===t.key ? 'active' : ''}`} onClick={() => onChange(t.key)}>{t.title}</button>
))}
</div>
)
}