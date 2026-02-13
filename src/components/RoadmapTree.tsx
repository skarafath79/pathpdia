
import React from 'react';

interface RoadmapNode {
    id: string;
    label: string;
    children?: RoadmapNode[];
}

interface RoadmapTreeProps {
    nodes: RoadmapNode[];
    color: string;
}

const Node = ({ node, color, depth = 0 }: { node: RoadmapNode, color: string, depth: number }) => {
    return (
        <div className="relative pl-8 py-2">
            {/* Vertical Line from previous sibling to this node */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-muted/30 ml-3.5" style={{ backgroundColor: '#333' }}></div>

            {/* Horizontal Connector */}
            <div className="absolute left-0 top-6 w-8 h-px bg-muted/30 ml-3.5" style={{ backgroundColor: '#333' }}></div>

            <div
                className="relative z-10 bg-card border border-muted/20 p-4 rounded-lg hover:border-primary transition-colors cursor-pointer shadow-sm w-full md:w-auto inline-block min-w-[200px]"
                style={{ borderColor: 'rgba(255,255,255,0.1)' }}
            >
                <span className="font-medium text-foreground">{node.label}</span>
            </div>

            {node.children && node.children.length > 0 && (
                <div className="ml-4 mt-2 border-l border-muted/30 pl-4" style={{ borderColor: '#333' }}>
                    {node.children.map((child) => (
                        <Node key={child.id} node={child} color={color} depth={depth + 1} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default function RoadmapTree({ nodes, color }: RoadmapTreeProps) {
    return (
        <div className="flex flex-col items-center">
            <div className="w-full max-w-3xl">
                {nodes.map((node, index) => (
                    <Node key={node.id} node={node} color={color} depth={0} />
                ))}
                {nodes.length === 0 && (
                    <div className="text-center py-12 text-muted">
                        <p>This roadmap is currently being built. Check back soon!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
