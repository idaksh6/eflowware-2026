import React, { useState } from "react";
import ReactFlow, { MiniMap, Controls, Background } from "react-flow-renderer";

const initialNodes = [
  // Tally Clerk flow (aligned vertically in the left column)
  {
    id: "start",
    type: "input",
    data: { label: "START" },
    position: { x: 70, y: 100 },
    style: {
      background: "#4CAF50",
      color: "#fff",
      fontSize: "18px",
      borderRadius: "50px",
      padding: "20px",
    },
  },

  {
    id: "collect-docs",
    data: { label: "Collect shipping document from operations office " },
    position: { x: 20, y: 225 },
    style: {
      background: "#FF9800",
      color: "#fff",
      width: "250px",
      fontSize: "16px",
      borderRadius: "20px",
      padding: "20px",
    },
  },

  {
    id: "preload-check",
    data: { label: "Conduct preload checks" },
    position: { x: 45, y: 380 },
    style: {
      background: "#F44336",
      color: "#fff",
      width: "200px",
      fontSize: "16px",
      borderRadius: "20px",
      padding: "20px",
    },
  },

  {
    id: "input-receipt",
    data: { label: "Input receipt into RF terminal" },
    position: { x: 45, y: 530 },
    style: {
      background: "#E91E63",
      color: "#fff",
      width: "200px",
      fontSize: "16px",
      borderRadius: "20px",
      padding: "20px",
    },
  },

  {
    id: "postload-task",
    data: { label: "Conduct postunload task" },
    position: { x: 45, y: 660 },
    style: {
      background: "#9C27B0",
      color: "#fff",
      width: "200px",
      fontSize: "16px",
      borderRadius: "20px",
      padding: "20px",
    },
  },

  {
    id: "end",
    type: "output",
    data: { label: "END" },
    position: { x: 70, y: 790 },
    style: {
      background: "#f44336",
      color: "#fff",
      fontSize: "16px",
      borderRadius: "50px",
      padding: "20px",
    },
  },

  // MHE Operator flow (aligned vertically in the right column)
  {
    id: "unload-cargo",
    data: { label: "Unload cargo from container" },
    position: { x: 400, y: 380 },
    style: {
      background: "#2196F3",
      color: "#fff",
      borderRadius: "20px",
      fontSize: "16px",
      width: "250px",
      padding: "20px",
    },
  },

  {
    id: "move-pallet",
    data: { label: "Move pallet to inbound staging" },
    position: { x: 400, y: 530 },
    style: {
      background: "#673AB7",
      color: "#fff",
      fontSize: "16px",
      borderRadius: "20px",
      width: "250px",
      padding: "20px",
    },
  },

  // Labels for roles (placed above each column)
  {
    id: "label-tally",
    data: { label: "Tally Clerk" },
    position: { x: 45, y: 0 },
    style: {
      background: "#E0E0E0",
      fontSize: "18px",
      color: "#000",
      width: "200px",
      border: "1px dashed #000",
      padding: "20px",
    },
  },

  {
    id: "label-mhe",
    data: { label: "MHE Operator" },
    position: { x: 415, y: 0 },
    style: {
      background: "#E0E0E0",
      fontSize: "18px",
      color: "#000",
      width: "200px",
      border: "1px dashed #000",
      padding: "20px",
    },
  },
];

const initialEdges = [
  // Tally Clerk flow edges (ensured straight lines)
  {
    id: "e1-2",
    source: "start",
    target: "collect-docs",
    animated: true,
    markerEnd: { type: "arrowclosed" },
    style: { stroke: "#000", strokeWidth: 2 },
  },
  {
    id: "e2-3",
    source: "collect-docs",
    target: "preload-check",
    animated: true,
    markerEnd: { type: "arrowclosed" },
    style: { stroke: "#000", strokeWidth: 2 },
  },
  {
    id: "e3-4",
    source: "preload-check",
    target: "input-receipt",
    animated: true,
    markerEnd: { type: "arrowclosed" },
    style: { stroke: "#000", strokeWidth: 2 },
  },
  {
    id: "e4-5",
    source: "input-receipt",
    target: "postload-task",
    animated: true,
    markerEnd: { type: "arrowclosed" },
    style: { stroke: "#000", strokeWidth: 2 },
  },
  {
    id: "e5-6",
    source: "postload-task",
    target: "end",
    animated: true,
    markerEnd: { type: "arrowclosed" },
    style: { stroke: "#000", strokeWidth: 2 },
  },

  // MHE Operator flow edges (ensured straight lines)
  {
    id: "e2-7",
    source: "preload-check",
    target: "unload-cargo",
    animated: true,
    markerEnd: { type: "arrowclosed" },
    style: { stroke: "#000", strokeWidth: 2 },
  },
  {
    id: "e7-8",
    source: "unload-cargo",
    target: "move-pallet",
    animated: true,
    markerEnd: { type: "arrowclosed" },
    style: { stroke: "#000", strokeWidth: 2 },
  },
  {
    id: "e8-4",
    source: "move-pallet",
    target: "input-receipt",
    animated: true,
    markerEnd: { type: "arrowclosed" },
    style: { stroke: "#000", strokeWidth: 2 },
  },
];

function FlowChart() {
  const [nodes] = useState(initialNodes);
  const [edges] = useState(initialEdges);

  return (
    <div style={{ height: "680px", width: "100%" }}>
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <MiniMap />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}

export default FlowChart;
