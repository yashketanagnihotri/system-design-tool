import { useState, useCallback, useRef, useEffect } from 'react';
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  MiniMap,
} from 'reactflow';
import 'reactflow/dist/style.css';

import CustomNode from './components/CustomNode';
import ComponentSidebar from './components/ComponentSidebar';
import Toolbar from './components/Toolbar';
import LandingPage from './components/LandingPage';
import { useUndoRedo } from './hooks/useUndoRedo';

const nodeTypes = {
  custom: CustomNode,
};

let id = 0;
const getId = () => `node_${id++}`;

function App() {
  const reactFlowWrapper = useRef(null);
  const [showLanding, setShowLanding] = useState(true);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const { addToHistory, undo, redo, canUndo, canRedo } = useUndoRedo();

  // Add to history when nodes or edges change
  useEffect(() => {
    if (nodes.length > 0 || edges.length > 0) {
      addToHistory({ nodes, edges });
    }
  }, [nodes, edges]);

  // Undo/Redo handlers
  const handleUndo = useCallback(() => {
    const previousState = undo();
    if (previousState) {
      setNodes(previousState.nodes);
      setEdges(previousState.edges);
    }
  }, [undo, setNodes, setEdges]);

  const handleRedo = useCallback(() => {
    const nextState = redo();
    if (nextState) {
      setNodes(nextState.nodes);
      setEdges(nextState.edges);
    }
  }, [redo, setNodes, setEdges]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleUndo, handleRedo]);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const handleNodeUpdate = useCallback((nodeId, newData) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId ? { ...node, data: newData } : node
      )
    );
  }, [setNodes]);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const componentData = JSON.parse(
        event.dataTransfer.getData('application/reactflow')
      );

      if (!componentData) {
        return;
      }

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      // Snap to grid
      const snappedPosition = {
        x: Math.round(position.x / 20) * 20,
        y: Math.round(position.y / 20) * 20,
      };

      const newNode = {
        id: getId(),
        type: 'custom',
        position: snappedPosition,
        data: {
          label: componentData.label,
          type: componentData.type,
          category: componentData.category,
          name: componentData.label,
          description: '',
          customProps: [],
          onUpdate: handleNodeUpdate,
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes, handleNodeUpdate]
  );

  const onClear = useCallback(() => {
    if (window.confirm('Are you sure you want to clear the canvas?')) {
      setNodes([]);
      setEdges([]);
      id = 0;
    }
  }, [setNodes, setEdges]);

  const onImportJSON = useCallback((flow) => {
    if (flow.nodes && flow.edges) {
      const nodesWithCallbacks = flow.nodes.map(node => ({
        ...node,
        data: {
          ...node.data,
          onUpdate: handleNodeUpdate
        }
      }));

      setNodes(nodesWithCallbacks);
      setEdges(flow.edges || []);

      const maxId = flow.nodes.reduce((max, node) => {
        const nodeId = parseInt(node.id.replace('node_', ''));
        return nodeId > max ? nodeId : max;
      }, 0);
      id = maxId + 1;
    }
  }, [setNodes, setEdges, handleNodeUpdate]);

  const handleNewProject = () => {
    setShowLanding(false);
  };

  const handleImportProject = (flow) => {
    onImportJSON(flow);
    setShowLanding(false);
  };

  if (showLanding) {
    return <LandingPage onNewProject={handleNewProject} onImportProject={handleImportProject} />;
  }

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Toolbar
        onClear={onClear}
        reactFlowInstance={reactFlowInstance}
        onImportJSON={onImportJSON}
        onUndo={handleUndo}
        onRedo={handleRedo}
        canUndo={canUndo}
        canRedo={canRedo}
      />

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <ComponentSidebar />

        <div style={{ flex: 1 }} ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={setReactFlowInstance}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            snapToGrid={true}
            snapGrid={[20, 20]}
            fitView
            attributionPosition="bottom-left"
            nodesDraggable={true}
            nodesConnectable={true}
            elementsSelectable={true}
          >
            <Controls />
            <MiniMap
              nodeColor={(node) => {
                const categoryColors = {
                  compute: '#2563eb',
                  storage: '#059669',
                  networking: '#d97706',
                  messaging: '#7c3aed',
                  caching: '#db2777',
                  security: '#dc2626',
                  monitoring: '#0891b2',
                  external: '#64748b',
                  other: '#64748b',
                };
                return categoryColors[node.data?.category] || '#64748b';
              }}
              maskColor="rgba(248, 249, 250, 0.8)"
            />
          </ReactFlow>
        </div>
      </div>
    </div>
  );
}

function AppWrapper() {
  return (
    <ReactFlowProvider>
      <App />
    </ReactFlowProvider>
  );
}

export default AppWrapper;
