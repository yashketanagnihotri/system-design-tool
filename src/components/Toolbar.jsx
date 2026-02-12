import { toPng } from 'html-to-image';
import { saveAs } from 'file-saver';

const Toolbar = ({ onClear, onExportPNG, onExportJSON, onImportJSON, reactFlowInstance, onUndo, onRedo, canUndo, canRedo }) => {
    const handleExportPNG = async () => {
        if (!reactFlowInstance) return;

        const viewport = document.querySelector('.react-flow__viewport');
        if (!viewport) return;

        try {
            const dataUrl = await toPng(viewport, {
                backgroundColor: '#f8f9fa',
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
        <div
            style={{
                height: '64px',
                background: 'white',
                borderBottom: '1px solid var(--color-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 1.5rem',
                boxShadow: 'var(--shadow-sm)',
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <h1
                    style={{
                        fontSize: '1.5rem',
                        fontWeight: 700,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        margin: 0,
                    }}
                >
                    ⚗️ The Ketone Foundry
                </h1>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <button
                    onClick={onUndo}
                    className="btn btn-secondary"
                    disabled={!canUndo}
                    title="Undo (Cmd/Ctrl + Z)"
                >
                    ↶ Undo
                </button>

                <button
                    onClick={onRedo}
                    className="btn btn-secondary"
                    disabled={!canRedo}
                    title="Redo (Cmd/Ctrl + Shift + Z)"
                >
                    ↷ Redo
                </button>

                <div style={{ width: '1px', height: '24px', background: 'var(--color-border)' }} />

                <button
                    onClick={handleImportJSON}
                    className="btn btn-secondary"
                    title="Import diagram from JSON"
                >
                    📥 Import
                </button>

                <button
                    onClick={handleExportJSON}
                    className="btn btn-secondary"
                    title="Export diagram as JSON"
                >
                    💾 Save JSON
                </button>

                <button
                    onClick={handleExportPNG}
                    className="btn btn-primary"
                    title="Export diagram as PNG"
                >
                    🖼️ Export PNG
                </button>

                <div style={{ width: '1px', height: '24px', background: 'var(--color-border)' }} />

                <button
                    onClick={onClear}
                    className="btn btn-secondary"
                    title="Clear canvas"
                >
                    🗑️ Clear
                </button>
            </div>
        </div>
    );
};

export default Toolbar;
