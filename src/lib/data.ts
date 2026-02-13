
export interface RoadmapNode {
    id: string;
    label: string;
    children?: RoadmapNode[];
    status?: 'done' | 'wip' | 'pending';
    topicId?: string; // For linking to content
}

export interface Roadmap {
    id: string;
    title: string;
    description: string;
    color: string;
    isNew?: boolean;
    type: 'role' | 'skill';
    nodes: RoadmapNode[];
}

export const roadmaps: Roadmap[] = [
    {
        id: 'frontend',
        title: 'Frontend Developer',
        description: 'Step by step guide to becoming a modern frontend developer in 2025',
        color: '#bf94e4',
        type: 'role',
        nodes: [
            {
                id: 'internet', label: 'Internet', children: [
                    { id: 'how-internet-works', label: 'How does the internet work?' },
                    { id: 'dns', label: 'DNS and how it works?' },
                    { id: 'hosting', label: 'What is Domain Name & Hosting?' }
                ]
            },
            {
                id: 'html', label: 'HTML', children: [
                    { id: 'basics', label: 'Learn the basics' },
                    { id: 'forms', label: 'Forms and Validations' },
                    { id: 'seo', label: 'Conventions and Best Practices' }
                ]
            },
            {
                id: 'css', label: 'CSS', children: [
                    { id: 'basics-css', label: 'Learn the basics' },
                    { id: 'layouts', label: 'Making Layouts' },
                    { id: 'responsive', label: 'Responsive Design' }
                ]
            },
            {
                id: 'javascript', label: 'JavaScript', children: [
                    { id: 'syntax', label: 'Syntax and Basic Constructs' },
                    { id: 'dom', label: 'DOM Manipulation' },
                    { id: 'es6', label: 'ES6+ and modular JavaScript' }
                ]
            }
        ]
    },
    {
        id: 'backend',
        title: 'Backend Developer',
        description: 'Step by step guide to becoming a modern backend developer in 2025',
        color: '#66b3ff',
        type: 'role',
        nodes: [
            { id: 'internet', label: 'Internet' },
            { id: 'os', label: 'OS and General Knowledge' },
            {
                id: 'language', label: 'Pick a Language', children: [
                    { id: 'python', label: 'Python' },
                    { id: 'node', label: 'Node.js' },
                    { id: 'go', label: 'Go' },
                    { id: 'java', label: 'Java' }
                ]
            }
        ]
    },
    {
        id: 'devops',
        title: 'DevOps',
        description: 'Step by step guide for DevOps',
        color: '#22c55e',
        type: 'role',
        nodes: []
    },
    {
        id: 'fullstack',
        title: 'Full Stack',
        description: 'Guide to becoming a Full Stack Developer',
        color: '#ffd700',
        type: 'role',
        nodes: []
    },
    {
        id: 'android',
        title: 'Android',
        description: 'Android Development Roadmap',
        color: '#ef4444',
        type: 'role',
        nodes: []
    },
    {
        id: 'postgresql',
        title: 'PostgreSQL',
        description: 'Roadmap to learn PostgreSQL',
        color: '#3b82f6',
        type: 'skill',
        nodes: []
    },
    {
        id: 'docker',
        title: 'Docker',
        description: 'Roadmap to learn Docker',
        color: '#3b82f6',
        type: 'skill',
        nodes: []
    },
    {
        id: 'kubernetes',
        title: 'Kubernetes',
        description: 'Roadmap to learn Kubernetes',
        color: '#3b82f6',
        type: 'skill',
        nodes: []
    },
    {
        id: 'react',
        title: 'React',
        description: 'Roadmap to learn React',
        color: '#61dafb',
        type: 'skill',
        nodes: []
    }
];
