import React from 'react';
import { Handle, Position } from 'reactflow';

const CpmNode = ({ data }) => {
  // krytyczny węzeł
  const borderStyle = data.isCritical ? '2px solid red' : '2px solid black';
  const fontWeight = data.isCritical ? 'bold' : 'normal';

  return (
    <div style={{ border: borderStyle, borderRadius: '5px', background: 'white', padding: '10px', minWidth: '120px', textAlign: 'center' }}>
      <Handle type="target" position={Position.Left} />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ccc', paddingBottom: '5px', marginBottom: '5px' }}>
        <span>{data.es}</span>
        <span style={{ fontWeight: fontWeight, fontSize: '18px' }}>{data.name}</span>
        <span>{data.ef}</span>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span>{data.ls}</span>
        <span>{data.r}</span>
        <span>{data.lf}</span>
      </div>

      <Handle type="source" position={Position.Right} />
    </div>
  );
};

export default CpmNode;