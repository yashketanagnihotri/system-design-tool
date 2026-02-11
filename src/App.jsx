import { useState, useCallback, useRef, useEffect } from 'react';
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  MiniMap,
} from 'reactflow';
import { useHotkeys } from 'react-hotkeys-hook';
import 'reactflow/dist/style.css';

import CustomNode from './components/CustomNode';
import CustomEdge from './components/CustomEdge';
import ComponentSidebar from './components/ComponentSidebar';
import Toolbar from './components/Toolbar';
import AnimatedBackground from './components/AnimatedBackground';
import { useUndoRedo } from './hooks/useUndoRedo';

const nodeTypes = {
  custom: CustomNode,
};

const edgeTypes = {
  custom: CustomEdge,
};

let id = 0;
const getId = () => `node_${id++}`;

function App() {
  const reactFlowWrapper = useRef(null);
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
  useHotkeys('mod+z', (e) => {
    e.preventDefault();
    handleUndo();
  }, [handleUndo]);

  useHotkeys('mod+shift+z', (e) => {
    e.preventDefault();
    handleRedo();
  }, [handleRedo]);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({ ...params, type: 'custom' }, eds)),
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

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <AnimatedBackground />

      <Toolbar
        onClear={onClear}
        reactFlowInstance={reactFlowInstance}
        onImportJSON={onImportJSON}
        onUndo={handleUndo}
        onRedo={handleRedo}
        canUndo={canUndo}
        canRedo={canRedo}
      />

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', position: 'relative', zIndex: 1 }}>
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
            edgeTypes={edgeTypes}
            snapToGrid={true}
            snapGrid={[20, 20]}
            defaultEdgeOptions={{
              type: 'custom',
              animated: false,
            }}
            fitView
            attributionPosition="bottom-left"
            nodesDraggable={true}
            nodesConnectable={true}
            elementsSelectable={true}
          >
            <Controls
              style={{
                button: {
                  background: 'var(--glass-bg-primary)',
                  borderColor: 'var(--glass-border)',
                }
              }}
            />
            <MiniMap
              nodeColor={(node) => {
                const categoryColors = {
                  compute: '#667eea',
                  storage: '#43e97b',
                  networking: '#f093fb',
                  messaging: '#4facfe',
                  caching: '#f5576c',
                  security: '#764ba2',
                  monitoring: '#00f2fe',
                  external: '#667eea',
                  other: '#667eea',
                };
                return categoryColors[node.data?.category] || '#667eea';
              }}
              maskColor="rgba(15, 15, 35, 0.8)"
              style={{
                background: 'var(--glass-bg-primary)',
                border: '1px solid var(--glass-border)',
              }}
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
