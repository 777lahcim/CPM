import React, { useMemo } from 'react';
import ReactFlow, { Background, Controls, MarkerType } from 'reactflow';
import 'reactflow/dist/style.css';
import CpmNode from './CpmNode';

const nodeTypes = {
  cpm: CpmNode,
};

const NetworkGraph = ({ results }) => {
  // graf
  const { nodes, edges } = useMemo(() => {
    const generatedNodes = [];
    const generatedEdges = [];

    // pozycje
    let yOffset = 50;

    results.forEach((task, index) => {
      // węzeł
      generatedNodes.push({
        id: task.name,
        type: 'cpm',
        position: { x: (task.es * 60) + 50, y: yOffset + (index % 3 * 100) },
        data: { 
          name: task.name,
          es: task.es,
          ef: task.ef,
          ls: task.ls,
          lf: task.lf,
          r: task.r,
          isCritical: task.isCritical
        },
      });

      // krawędź
      if (task.dependencies) {
        const preds = task.dependencies.split(',').map(d => d.trim()).filter(d => d);
        preds.forEach(pred => {
          const predTask = results.find(t => t.name === pred);
          const isEdgeCritical = task.isCritical && predTask?.isCritical;

          generatedEdges.push({
            id: `e-${pred}-${task.name}`,
            source: pred,
            target: task.name,
            animated: isEdgeCritical, // animacja
            style: { 
              stroke: isEdgeCritical ? 'red' : 'gray', 
              strokeWidth: isEdgeCritical ? 3 : 1 
            },
            markerEnd: {
              type: MarkerType.ArrowClosed,
              color: isEdgeCritical ? 'red' : 'gray',
            },
          });
        });
      }
    });

    return { nodes: generatedNodes, edges: generatedEdges };
  }, [results]);

  return (
    <div style={{ width: '100%', height: '500px', border: '1px solid #ccc', marginTop: '20px' }}>
      <ReactFlow 
        nodes={nodes} 
        edges={edges} 
        nodeTypes={nodeTypes}
        fitView
      >
        <Background />
        <Controls /> {/* kontrolki */}
      </ReactFlow>
    </div>
  );
};

export default NetworkGraph;