import { memo, useState } from 'react';
import { Handle, Position, NodeResizer } from 'reactflow';
import { motion } from 'framer-motion';

const CustomNode = ({ data, id, selected }) => {
    const [name, setName] = useState(data.name || data.label);
    const [description, setDescription] = useState(data.description || '');
    const [customProps, setCustomProps] = useState(data.customProps || []);

    const handleNameChange = (e) => {
        setName(e.target.value);
        if (data.onUpdate) {
            data.onUpdate(id, { ...data, name: e.target.value });
        }
    };

    const handleDescriptionChange = (e) => {
        setDescription(e.target.value);
        if (data.onUpdate) {
            data.onUpdate(id, { ...data, description: e.target.value });
        }
    };

    const handlePropChange = (index, field, value) => {
        const newProps = [...customProps];
        newProps[index] = { ...newProps[index], [field]: value };
        setCustomProps(newProps);
        if (data.onUpdate) {
            data.onUpdate(id, { ...data, customProps: newProps });
        }
    };

    const addProperty = () => {
        const newProps = [...customProps, { key: '', value: '' }];
        setCustomProps(newProps);
        if (data.onUpdate) {
            data.onUpdate(id, { ...data, customProps: newProps });
        }
    };

    const removeProperty = (index) => {
        const newProps = customProps.filter((_, i) => i !== index);
        setCustomProps(newProps);
        if (data.onUpdate) {
            data.onUpdate(id, { ...data, customProps: newProps });
        }
    };

    return (
        <motion.div
            className={`custom-node node-${data.category}`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
            <NodeResizer
                color="rgba(102, 126, 234, 0.5)"
                isVisible={selected}
                minWidth={200}
                minHeight={150}
            />

            <Handle type="target" position={Position.Top} />
            <Handle type="target" position={Position.Left} />

            <div className="custom-node-header">
                <span className="custom-node-type">{data.type || data.category}</span>
            </div>

            <div className="custom-node-label">
                <input
                    type="text"
                    value={name}
                    onChange={handleNameChange}
                    placeholder="Component name"
                />
            </div>

            <div className="custom-node-description">
                <textarea
                    value={description}
                    onChange={handleDescriptionChange}
                    placeholder="Describe the purpose of this component..."
                    rows={2}
                />
            </div>

            <div className="custom-node-details">
                {customProps.map((prop, index) => (
                    <motion.div
                        key={index}
                        className="custom-node-detail custom-node-prop"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.2 }}
                    >
                        <input
                            type="text"
                            value={prop.key}
                            onChange={(e) => handlePropChange(index, 'key', e.target.value)}
                            placeholder="Key"
                            className="custom-node-prop-key"
                        />
                        <span className="custom-node-prop-separator">:</span>
                        <input
                            type="text"
                            value={prop.value}
                            onChange={(e) => handlePropChange(index, 'value', e.target.value)}
                            placeholder="Value"
                            className="custom-node-prop-value"
                        />
                        <button
                            onClick={() => removeProperty(index)}
                            className="custom-node-prop-remove"
                            title="Remove property"
                        >
                            ×
                        </button>
                    </motion.div>
                ))}

                <motion.button
                    onClick={addProperty}
                    className="custom-node-add-prop"
                    title="Add property"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    + Add Property
                </motion.button>
            </div>

            <Handle type="source" position={Position.Bottom} />
            <Handle type="source" position={Position.Right} />
        </motion.div>
    );
};

export default memo(CustomNode);
