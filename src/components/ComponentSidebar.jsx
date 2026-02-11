import { motion } from 'framer-motion';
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
        <motion.div
            className="glass"
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            transition={{ type: 'spring', stiffness: 100 }}
            style={{
                width: '300px',
                borderRight: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                zIndex: 10,
            }}
        >
            <div style={{
                padding: 'var(--spacing-lg)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
                <h2 style={{
                    fontSize: 'var(--font-size-lg)',
                    fontWeight: 600,
                    marginBottom: 'var(--spacing-md)',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                }}>
                    Components
                </h2>
                <input
                    type="search"
                    placeholder="Search components..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        width: '100%',
                        padding: 'var(--spacing-sm) var(--spacing-md)',
                    }}
                />
            </div>

            <div style={{
                flex: 1,
                overflowY: 'auto',
                padding: 'var(--spacing-md)',
            }}>
                {filteredCategories.map((category) => (
                    <motion.div
                        key={category.name}
                        style={{ marginBottom: 'var(--spacing-lg)' }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <motion.button
                            onClick={() => toggleCategory(category.name)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: 'var(--spacing-sm) var(--spacing-md)',
                                background: 'rgba(255, 255, 255, 0.05)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderRadius: 'var(--radius-md)',
                                color: 'var(--text-primary)',
                                cursor: 'pointer',
                                fontWeight: 600,
                                fontSize: 'var(--font-size-sm)',
                                marginBottom: 'var(--spacing-sm)',
                                transition: 'all var(--transition-base)',
                            }}
                        >
                            <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                                <span style={{
                                    width: '10px',
                                    height: '10px',
                                    borderRadius: '50%',
                                    background: category.color,
                                    boxShadow: `0 0 10px ${category.color}`,
                                }}></span>
                                {category.name}
                            </span>
                            <span style={{
                                transform: expandedCategories[category.name] ? 'rotate(180deg)' : 'rotate(0deg)',
                                transition: 'transform var(--transition-base)',
                            }}>
                                ▼
                            </span>
                        </motion.button>

                        {expandedCategories[category.name] && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 'var(--spacing-xs)',
                                }}
                            >
                                {category.components.map((component) => (
                                    <motion.div
                                        key={component.id}
                                        draggable
                                        onDragStart={(e) => onDragStart(e, component, category)}
                                        whileHover={{ scale: 1.02, x: 4 }}
                                        whileTap={{ scale: 0.98 }}
                                        style={{
                                            padding: 'var(--spacing-sm) var(--spacing-md)',
                                            background: 'rgba(255, 255, 255, 0.03)',
                                            border: '1px solid rgba(255, 255, 255, 0.1)',
                                            borderRadius: 'var(--radius-sm)',
                                            color: 'var(--text-secondary)',
                                            cursor: 'grab',
                                            fontSize: 'var(--font-size-sm)',
                                            transition: 'all var(--transition-base)',
                                            position: 'relative',
                                            overflow: 'hidden',
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                                            e.currentTarget.style.borderColor = category.color;
                                            e.currentTarget.style.boxShadow = `0 0 15px ${category.color}40`;
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                                            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                                            e.currentTarget.style.boxShadow = 'none';
                                        }}
                                    >
                                        {component.label}
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}
                    </motion.div>
                ))}
            </div>

            <div style={{
                padding: 'var(--spacing-md)',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                fontSize: 'var(--font-size-xs)',
                color: 'var(--text-muted)',
                textAlign: 'center',
            }}>
                Drag components to canvas
            </div>
        </motion.div>
    );
};

export default ComponentSidebar;
