import { toPng } from 'html-to-image';
import { saveAs } from 'file-saver';
import { motion } from 'framer-motion';

const Toolbar = ({ onClear, onExportPNG, onExportJSON, onImportJSON, reactFlowInstance, onUndo, onRedo, canUndo, canRedo }) => {
    const handleExportPNG = async () => {
        if (!reactFlowInstance) return;

        const viewport = document.querySelector('.react-flow__viewport');
        if (!viewport) return;

        try {
            const dataUrl = await toPng(viewport, {
                backgroundColor: '#0f0f23',
                width: viewport.offsetWidth,
                height: viewport.offsetHeight,
            });

            saveAs(dataUrl, 'ketone-foundry-diagram.png');
        } catch (error) {
            console.error('Error exporting PNG:', error);
        }
    };

    const handleExportJSON = () => {
        if (!reactFlowInstance) return;

        const flow = reactFlowInstance.toObject();
        const dataStr = JSON.stringify(flow, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });

        saveAs(dataBlob, 'ketone-foundry-diagram.json');
    };

    const handleImportJSON = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';

        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const flow = JSON.parse(event.target.result);
                    onImportJSON(flow);
                } catch (error) {
                    console.error('Error importing JSON:', error);
                    alert('Invalid JSON file');
                }
            };
            reader.readAsText(file);
        };

        input.click();
    };

    return (
        <motion.div
            className="glass"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 100 }}
            style={{
                height: '72px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 2rem',
                position: 'relative',
                zIndex: 10,
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <motion.h1
                    style={{
                        fontSize: '1.75rem',
                        fontWeight: 700,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        margin: 0,
                        letterSpacing: '-0.02em',
                    }}
                    whileHover={{ scale: 1.05 }}
                >
                    ⚗️ The Ketone Foundry
                </motion.h1>
                <span style={{
                    fontSize: '0.75rem',
                    color: 'rgba(255, 255, 255, 0.5)',
                    fontWeight: 500,
                }}>
                    Craft Your Architecture
                </span>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <motion.button
                    onClick={onUndo}
                    className="btn btn-secondary"
                    disabled={!canUndo}
                    title="Undo (Cmd/Ctrl + Z)"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ opacity: canUndo ? 1 : 0.5 }}
                >
                    ↶ Undo
                </motion.button>

                <motion.button
                    onClick={onRedo}
                    className="btn btn-secondary"
                    disabled={!canRedo}
                    title="Redo (Cmd/Ctrl + Shift + Z)"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ opacity: canRedo ? 1 : 0.5 }}
                >
                    ↷ Redo
                </motion.button>

                <div style={{ width: '1px', height: '24px', background: 'rgba(255, 255, 255, 0.1)' }} />

                <motion.button
                    onClick={handleImportJSON}
                    className="btn btn-secondary"
                    title="Import diagram from JSON"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    📥 Import
                </motion.button>

                <motion.button
                    onClick={handleExportJSON}
                    className="btn btn-secondary"
                    title="Export diagram as JSON"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    💾 Save JSON
                </motion.button>

                <motion.button
                    onClick={handleExportPNG}
                    className="btn btn-primary"
                    title="Export diagram as PNG"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    🖼️ Export PNG
                </motion.button>

                <div style={{ width: '1px', height: '24px', background: 'rgba(255, 255, 255, 0.1)' }} />

                <motion.button
                    onClick={onClear}
                    className="btn btn-secondary"
                    title="Clear canvas"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    🗑️ Clear
                </motion.button>
            </div>
        </motion.div>
    );
};

export default Toolbar;
