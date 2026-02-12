import { useState } from 'react';

const LandingPage = ({ onNewProject, onImportProject }) => {
    const [isExiting, setIsExiting] = useState(false);

    const handleNewProject = () => {
        setIsExiting(true);
        setTimeout(() => {
            onNewProject();
        }, 500);
    };

    const handleImport = () => {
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
                    setIsExiting(true);
                    setTimeout(() => {
                        onImportProject(flow);
                    }, 500);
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
        <div className={`landing-page ${isExiting ? 'page-transition-exit' : ''}`}>
            <div className="landing-content">
                <h1 className="landing-title">⚗️ The Ketone Foundry</h1>
                <p className="landing-subtitle">Craft Your System Architecture</p>

                <div className="landing-buttons">
                    <button
                        className="landing-btn landing-btn-primary"
                        onClick={handleNewProject}
                    >
                        ✨ New Project
                    </button>
                    <button
                        className="landing-btn landing-btn-secondary"
                        onClick={handleImport}
                    >
                        📥 Import Project
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
