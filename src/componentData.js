export const componentCategories = [
    {
        name: 'Compute',
        color: '#2563eb',
        components: [
            { id: 'server', label: 'Server', type: 'Compute' },
            { id: 'app-server', label: 'Application Server', type: 'Compute' },
            { id: 'web-server', label: 'Web Server', type: 'Compute' },
            { id: 'microservice', label: 'Microservice', type: 'Compute' },
            { id: 'serverless', label: 'Serverless Function', type: 'Compute' },
            { id: 'container', label: 'Container', type: 'Compute' },
            { id: 'vm', label: 'Virtual Machine', type: 'Compute' },
        ]
    },
    {
        name: 'Storage',
        color: '#059669',
        components: [
            { id: 'sql-db', label: 'SQL Database', type: 'Storage' },
            { id: 'nosql-db', label: 'NoSQL Database', type: 'Storage' },
            { id: 'object-storage', label: 'Object Storage', type: 'Storage' },
            { id: 'block-storage', label: 'Block Storage', type: 'Storage' },
            { id: 'file-storage', label: 'File Storage', type: 'Storage' },
            { id: 'data-warehouse', label: 'Data Warehouse', type: 'Storage' },
            { id: 'data-lake', label: 'Data Lake', type: 'Storage' },
        ]
    },
    {
        name: 'Caching',
        color: '#db2777',
        components: [
            { id: 'redis', label: 'Redis Cache', type: 'Caching' },
            { id: 'memcached', label: 'Memcached', type: 'Caching' },
            { id: 'cdn-cache', label: 'CDN Cache', type: 'Caching' },
            { id: 'app-cache', label: 'Application Cache', type: 'Caching' },
        ]
    },
    {
        name: 'Messaging',
        color: '#7c3aed',
        components: [
            { id: 'message-queue', label: 'Message Queue', type: 'Messaging' },
            { id: 'pubsub', label: 'Pub/Sub', type: 'Messaging' },
            { id: 'event-bus', label: 'Event Bus', type: 'Messaging' },
            { id: 'kafka', label: 'Apache Kafka', type: 'Messaging' },
            { id: 'rabbitmq', label: 'RabbitMQ', type: 'Messaging' },
        ]
    },
    {
        name: 'Networking',
        color: '#d97706',
        components: [
            { id: 'load-balancer', label: 'Load Balancer', type: 'Networking' },
            { id: 'api-gateway', label: 'API Gateway', type: 'Networking' },
            { id: 'dns', label: 'DNS Server', type: 'Networking' },
            { id: 'firewall', label: 'Firewall', type: 'Networking' },
            { id: 'vpn', label: 'VPN Gateway', type: 'Networking' },
            { id: 'reverse-proxy', label: 'Reverse Proxy', type: 'Networking' },
            { id: 'nat', label: 'NAT Gateway', type: 'Networking' },
        ]
    },
    {
        name: 'Security',
        color: '#dc2626',
        components: [
            { id: 'auth-service', label: 'Authentication Service', type: 'Security' },
            { id: 'authz-service', label: 'Authorization Service', type: 'Security' },
            { id: 'waf', label: 'Web Application Firewall', type: 'Security' },
            { id: 'ssl-tls', label: 'SSL/TLS Termination', type: 'Security' },
            { id: 'secrets-manager', label: 'Secrets Manager', type: 'Security' },
        ]
    },
    {
        name: 'Monitoring',
        color: '#0891b2',
        components: [
            { id: 'logging', label: 'Logging Service', type: 'Monitoring' },
            { id: 'metrics', label: 'Metrics Collection', type: 'Monitoring' },
            { id: 'alerting', label: 'Alerting System', type: 'Monitoring' },
            { id: 'apm', label: 'APM Tool', type: 'Monitoring' },
            { id: 'tracing', label: 'Distributed Tracing', type: 'Monitoring' },
        ]
    },
    {
        name: 'External',
        color: '#64748b',
        components: [
            { id: 'user', label: 'User/Client', type: 'External' },
            { id: 'mobile-app', label: 'Mobile Application', type: 'External' },
            { id: 'web-browser', label: 'Web Browser', type: 'External' },
            { id: 'third-party-api', label: 'Third-party API', type: 'External' },
            { id: 'iot-device', label: 'IoT Device', type: 'External' },
        ]
    },
    {
        name: 'Other',
        color: '#2563eb',
        components: [
            { id: 'search-engine', label: 'Search Engine', type: 'Other' },
            { id: 'analytics', label: 'Analytics Service', type: 'Other' },
            { id: 'ml-model', label: 'ML Model Service', type: 'Other' },
            { id: 'notification', label: 'Notification Service', type: 'Other' },
            { id: 'scheduler', label: 'Job Scheduler', type: 'Other' },
            { id: 'workflow', label: 'Workflow Engine', type: 'Other' },
            { id: 'batch-processing', label: 'Batch Processing', type: 'Other' },
            { id: 'stream-processing', label: 'Stream Processing', type: 'Other' },
        ]
    }
];
