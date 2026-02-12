import { useState } from 'react';
import { componentCategories } from '../componentData';

const ComponentSidebar = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedCategories, setExpandedCategories] = useState(
        componentCategories.reduce((acc, cat) => ({ ...acc, [cat.name]: true }), {})
    );

    const toggleCategory = (categoryName) => {
        setExpandedCategories(prev => ({
            ...prev,
            [categoryName]: !prev[categoryName]
        }));
    };

    const onDragStart = (event, component, category) => {
        event.dataTransfer.setData(
            'application/reactflow',
            JSON.stringify({
                ...component,
                category: category.name.toLowerCase(),
            })
        );
        event.dataTransfer.effectAllowed = 'move';
    };

    const filteredCategories = componentCategories.map(category => ({
        ...category,
        components: category.components.filter(comp =>
            comp.label.toLowerCase().includes(searchTerm.toLowerCase())
        )
    })).filter(category => category.components.length > 0);

    return (
        <div
            style={{
                width: '280px',
                background: 'white',
                borderRight: '1px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: 'var(--shadow-sm)',
            }}
        >
            <div style={{
                padding: 'var(--spacing-lg)',
                borderBottom: '1px solid var(--color-border)',
            }}>
                <h2 style={{
                    fontSize: 'var(--font-size-lg)',
                    fontWeight: 600,
                    marginBottom: 'var(--spacing-md)',
                    color: 'var(--color-text-primary)',
                }}>
                    Components
                </h2>
                <input
                    type="search"
                    placeholder="Search components..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div style={{
                flex: 1,
                overflowY: 'auto',
                padding: 'var(--spacing-md)',
            }}>
                {filteredCategories.map((category) => (
                    <div
                        key={category.name}
                        style={{ marginBottom: 'var(--spacing-md)' }}
                    >
                        <button
                            onClick={() => toggleCategory(category.name)}
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: 'var(--spacing-sm)',
                                background: 'var(--color-bg-secondary)',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                color: 'var(--color-text-primary)',
                                cursor: 'pointer',
                                fontWeight: 600,
                                fontSize: 'var(--font-size-sm)',
                                marginBottom: 'var(--spacing-xs)',
                            }}
                        >
                            <span>{category.name}</span>
                            <span style={{
                                transform: expandedCategories[category.name] ? 'rotate(180deg)' : 'rotate(0deg)',
                                transition: 'transform 0.2s',
                            }}>
                                ▼
                            </span>
                        </button>

                        {expandedCategories[category.name] && (
                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 'var(--spacing-xs)',
                            }}>
                                {category.components.map((component) => (
                                    <div
                                        key={component.id}
                                        draggable
                                        onDragStart={(e) => onDragStart(e, component, category)}
                                        style={{
                                            padding: 'var(--spacing-sm)',
                                            background: 'var(--color-bg-secondary)',
                                            border: '1px solid var(--color-border)',
                                            borderRadius: 'var(--radius-sm)',
                                            color: 'var(--color-text-secondary)',
                                            cursor: 'grab',
                                            fontSize: 'var(--font-size-sm)',
                                            transition: 'all 0.2s',
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = 'var(--color-accent-light)';
                                            e.currentTarget.style.borderColor = 'var(--color-accent-primary)';
                                            e.currentTarget.style.color = 'var(--color-accent-primary)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'var(--color-bg-secondary)';
                                            e.currentTarget.style.borderColor = 'var(--color-border)';
                                            e.currentTarget.style.color = 'var(--color-text-secondary)';
                                        }}
                                    >
                                        {component.label}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ComponentSidebar;
