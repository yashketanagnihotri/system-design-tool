import { memo, useState } from 'react';
import { Handle, Position, NodeResizer } from 'reactflow';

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
        <div className={`custom-node node-${data.category}`}>
            <NodeResizer
                color="#2563eb"
                isVisible={selected}
                minWidth={200}
                minHeight={150}
            />

            {/* All 4 connection handles */}
            <Handle
                type="target"
                position={Position.Top}
                id="top"
                style={{ top: 0 }}
            />
            <Handle
                type="target"
                position={Position.Left}
                id="left"
                style={{ left: 0 }}
            />
            <Handle
                type="source"
                position={Position.Bottom}
                id="bottom"
                style={{ bottom: 0 }}
            />
            <Handle
                type="source"
                position={Position.Right}
                id="right"
                style={{ right: 0 }}
            />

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
                    <div key={index} className="custom-node-detail custom-node-prop">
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
                    </div>
                ))}

                <button
                    onClick={addProperty}
                    className="custom-node-add-prop"
                    title="Add property"
                >
                    + Add Property
                </button>
            </div>
        </div>
    );
};

export default memo(CustomNode);
