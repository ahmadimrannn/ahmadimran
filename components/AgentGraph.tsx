import { useId } from "react";

export type GraphNode = {
  id: string;
  label: string;
  fullLabel?: string;
  x: number;
  y: number;
  gate?: "human" | "rule";
  gateNote?: string;
};

export type GraphEdge = {
  from: string;
  to: string;
  loop?: boolean;
};

export type AgentGraphData = {
  nodes: GraphNode[];
  edges: GraphEdge[];
};

interface AgentGraphProps {
  title: string;
  graph: AgentGraphData;
  className?: string;
}

// Reusable plain-SVG agent architecture graph.
// Sized so short labels render at >= 11px even on 375px mobile screens.
export function AgentGraph({ title, graph, className = "" }: AgentGraphProps) {
  const uid = useId().replace(/:/g, "");
  const markerId = `arrow-${uid}`;
  const loopMarkerId = `arrow-loop-${uid}`;

  const maxX = Math.max(...graph.nodes.map((n) => n.x), 0);
  const maxY = Math.max(...graph.nodes.map((n) => n.y), 0);
  const cols = maxX + 1;
  const rows = maxY + 1;

  const nodeW = 104;
  const nodeH = 38;
  const gapX = 16;
  const gapY = 46;
  const padX = 10;
  const padY = 16;
  const notePadBottom = 22;

  const svgWidth = padX * 2 + cols * nodeW + Math.max(0, cols - 1) * gapX;
  const svgHeight =
    padY * 2 + rows * nodeH + Math.max(0, rows - 1) * gapY + notePadBottom;

  const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));

  const getRect = (node: GraphNode) => ({
    x: padX + node.x * (nodeW + gapX),
    y: padY + node.y * (nodeH + gapY),
  });

  const screenReaderSummary = graph.nodes
    .map((n) => {
      const name = n.fullLabel ?? n.label;
      return n.gate ? `${name} (${n.gate} gate: ${n.gateNote ?? "stops here"})` : name;
    })
    .join(", ");

  return (
    <svg
      viewBox={`0 0 ${svgWidth} ${svgHeight}`}
      role="img"
      aria-labelledby={`${uid}-title ${uid}-desc`}
      className={`h-auto w-full select-none ${className}`}
    >
      <title id={`${uid}-title`}>{title} architecture graph</title>
      <desc id={`${uid}-desc`}>Nodes in order: {screenReaderSummary}.</desc>

      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1 L 9 5 L 1 9 z" fill="rgba(255, 255, 255, 0.35)" />
        </marker>
        <marker
          id={loopMarkerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1 L 9 5 L 1 9 z" fill="rgba(245, 165, 36, 0.7)" />
        </marker>
      </defs>

      {/* Edges */}
      {graph.edges.map((edge, idx) => {
        const fromNode = nodeMap.get(edge.from);
        const toNode = nodeMap.get(edge.to);
        if (!fromNode || !toNode) return null;

        const a = getRect(fromNode);
        const b = getRect(toNode);

        let x1 = a.x + nodeW / 2;
        let y1 = a.y + nodeH / 2;
        let x2 = b.x + nodeW / 2;
        let y2 = b.y + nodeH / 2;

        if (fromNode.y === toNode.y) {
          if (fromNode.x < toNode.x) {
            x1 = a.x + nodeW;
            x2 = b.x - 2;
          } else {
            x1 = a.x;
            x2 = b.x + nodeW + 2;
          }
        } else if (fromNode.y < toNode.y) {
          y1 = a.y + nodeH;
          y2 = b.y - 2;
        } else {
          y1 = a.y;
          y2 = b.y + nodeH + 2;
        }

        if (edge.loop) {
          const midX = (x1 + x2) / 2;
          const midY = (y1 + y2) / 2;
          const ctrlX = fromNode.y === toNode.y ? midX : midX + 20;
          const ctrlY = fromNode.y === toNode.y ? midY - 22 : midY;

          return (
            <path
              key={`${edge.from}-${edge.to}-${idx}`}
              d={`M ${x1} ${y1} Q ${ctrlX} ${ctrlY} ${x2} ${y2}`}
              fill="none"
              stroke="rgba(245, 165, 36, 0.45)"
              strokeWidth="1"
              strokeDasharray="4 4"
              markerEnd={`url(#${loopMarkerId})`}
            />
          );
        }

        return (
          <line
            key={`${edge.from}-${edge.to}-${idx}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="rgba(255, 255, 255, 0.22)"
            strokeWidth="1"
            markerEnd={`url(#${markerId})`}
          />
        );
      })}

      {/* Nodes */}
      {graph.nodes.map((node) => {
        const pos = getRect(node);
        const isGate = Boolean(node.gate);

        return (
          <g key={node.id}>
            {node.fullLabel && <title>{node.fullLabel}</title>}
            <rect
              x={pos.x}
              y={pos.y}
              width={nodeW}
              height={nodeH}
              rx={8}
              fill={isGate ? "rgba(245, 165, 36, 0.12)" : "rgba(255, 255, 255, 0.03)"}
              stroke={isGate ? "#F5A524" : "rgba(255, 255, 255, 0.12)"}
              strokeWidth="1"
            />
            <text
              x={pos.x + nodeW / 2}
              y={pos.y + nodeH / 2 + 4.5}
              textAnchor="middle"
              fill={isGate ? "#F5A524" : "rgba(255, 255, 255, 0.82)"}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13.5px",
              }}
            >
              {node.label}
            </text>
            {isGate && node.gateNote && (
              <text
                x={pos.x + nodeW / 2}
                y={pos.y + nodeH + 15}
                textAnchor="middle"
                fill="rgba(245, 165, 36, 0.88)"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                }}
              >
                {node.gateNote}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
