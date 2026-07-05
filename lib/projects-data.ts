export type Project = {
  id: string
  title: string
  tagline: string
  description: string
  year: string
  featured: boolean
  overview: {
    summary: string
    highlights: string[]
  }
  problemStatement: string
  architectureSummary: string
  technologies: {
    category: string
    items: string[]
  }[]
  systemDesign: {
    diagram: string
    description: string
    components: {
      name: string
      responsibility: string
    }[]
  }
  authFlow: {
    description: string
    steps: string[]
    diagram: string
  }
  databaseDesign: {
    description: string
    tables: {
      name: string
      fields: string[]
      purpose: string
    }[]
  }
  apiArchitecture: {
    description: string
    endpoints: {
      method: string
      path: string
      description: string
    }[]
  }
  challenges: {
    title: string
    description: string
    solution: string
  }[]
  optimizations: {
    title: string
    impact: string
    implementation: string
  }[]
  securityFeatures: string[]
  futureImprovements: string[]
  github: string
  live?: string
}

export const projects: Record<string, Project> = {
  cipherlink: {
    id: 'cipherlink',
    title: 'CipherLink',
    tagline: 'End-to-end encrypted real-time messaging platform with voice & video calling',
    description: 'Enterprise-grade secure messaging platform built with Spring Boot backend and real-time WebSocket infrastructure.',
    year: '2026',
    featured: true,
    overview: {
      summary: 'CipherLink is a production-ready encrypted messaging platform combining AES-256 encryption with real-time WebSocket communication. Built for secure team collaboration with voice/video calling capabilities.',
      highlights: [
        'End-to-end AES-256 encryption for all messages',
        'Real-time messaging via WebSocket with sub-100ms latency',
        'Voice and video calling with WebRTC',
        'JWT token-based authentication with refresh token rotation',
        'Auto-reconnecting client with offline message queuing',
        'RBAC-based access control for teams'
      ]
    },
    problemStatement: 'Organizations needed a secure messaging platform that could handle real-time communication without compromising on encryption or performance. Existing solutions either had security gaps or suffered from latency issues in handling concurrent connections.',
    architectureSummary: 'CipherLink uses a microservices-inspired architecture with Spring Boot handling authentication, message routing, and encryption. WebSocket connections are managed through a dedicated gateway with Redis pub/sub for horizontal scaling. The frontend uses Next.js with end-to-end encryption at the client level.',
    technologies: [
      {
        category: 'Backend',
        items: ['Java', 'Spring Boot', 'Spring WebSocket', 'Spring Security', 'PostgreSQL']
      },
      {
        category: 'Frontend',
        items: ['Next.js', 'TypeScript', 'React', 'Zustand', 'TailwindCSS']
      },
      {
        category: 'Real-time',
        items: ['WebSocket', 'WebRTC', 'Socket.io']
      },
      {
        category: 'Encryption',
        items: ['TweetNaCl.js', 'libsodium', 'AES-256-GCM']
      },
      {
        category: 'DevOps',
        items: ['Docker', 'PostgreSQL', 'Redis', 'Nginx']
      }
    ],
    systemDesign: {
      diagram: 'Client → API Gateway → Auth Service → Message Service → WebSocket Gateway → Message Queue → Storage',
      description: 'The system is designed with separation of concerns: authentication is handled separately from message routing. Real-time communication uses WebSocket with Redis pub/sub for scaling across multiple server instances.',
      components: [
        {
          name: 'API Gateway',
          responsibility: 'Routes requests, rate limiting, request validation'
        },
        {
          name: 'Authentication Service',
          responsibility: 'JWT token generation, refresh token management, user validation'
        },
        {
          name: 'Message Service',
          responsibility: 'Message processing, encryption verification, storage'
        },
        {
          name: 'WebSocket Gateway',
          responsibility: 'Real-time connection management, pub/sub coordination'
        },
        {
          name: 'Message Queue',
          responsibility: 'Distributed message delivery, offline queue management'
        }
      ]
    },
    authFlow: {
      description: 'CipherLink uses JWT tokens with automatic refresh token rotation for secure, stateless authentication.',
      steps: [
        '1. User submits credentials to /auth/login',
        '2. Server validates credentials and generates JWT access token (15 min expiry) and refresh token (7 day expiry)',
        '3. Tokens are stored securely (access token in memory, refresh token in httpOnly cookie)',
        '4. Client includes access token in Authorization header for all API requests',
        '5. When access token expires, client automatically uses refresh token to get new pair',
        '6. WebSocket connection requires valid access token for upgrade'
      ],
      diagram: 'Client → Login → JWT Generation → Token Storage → API Calls with Authorization Header → WebSocket Upgrade'
    },
    databaseDesign: {
      description: 'PostgreSQL schema optimized for message retrieval, user management, and encryption key storage.',
      tables: [
        {
          name: 'users',
          fields: ['id (UUID)', 'email (VARCHAR UNIQUE)', 'username', 'password_hash', 'created_at', 'updated_at'],
          purpose: 'User account storage with indexed email for fast lookups'
        },
        {
          name: 'conversations',
          fields: ['id (UUID)', 'type (ENUM: direct, group)', 'created_by', 'name', 'created_at', 'updated_at'],
          purpose: 'Conversation metadata with type discrimination'
        },
        {
          name: 'messages',
          fields: ['id (UUID)', 'conversation_id', 'sender_id', 'encrypted_content', 'created_at'],
          purpose: 'Message storage with composite index on (conversation_id, created_at) for efficient pagination'
        },
        {
          name: 'encryption_keys',
          fields: ['id (UUID)', 'user_id', 'public_key', 'key_version', 'created_at'],
          purpose: 'Public key storage for asymmetric encryption initialization'
        },
        {
          name: 'conversation_members',
          fields: ['conversation_id', 'user_id', 'role (ENUM: member, admin)', 'joined_at'],
          purpose: 'Junction table for conversation membership and RBAC'
        }
      ]
    },
    apiArchitecture: {
      description: 'RESTful API for authentication and conversation management, with WebSocket for real-time messaging.',
      endpoints: [
        {
          method: 'POST',
          path: '/auth/register',
          description: 'Create new user account'
        },
        {
          method: 'POST',
          path: '/auth/login',
          description: 'Generate JWT and refresh tokens'
        },
        {
          method: 'POST',
          path: '/auth/refresh',
          description: 'Refresh expired access token using refresh token'
        },
        {
          method: 'GET',
          path: '/conversations',
          description: 'List all conversations for authenticated user'
        },
        {
          method: 'POST',
          path: '/conversations',
          description: 'Create new conversation'
        },
        {
          method: 'GET',
          path: '/conversations/:id/messages?limit=50&offset=0',
          description: 'Paginate messages with limit and offset'
        },
        {
          method: 'WS',
          path: '/ws/conversations/:id',
          description: 'WebSocket for real-time messaging and typing indicators'
        }
      ]
    },
    challenges: [
      {
        title: 'End-to-End Encryption at Scale',
        description: 'Implementing AES-256 encryption on the client side while maintaining performance for concurrent users.',
        solution: 'Used TweetNaCl.js for efficient client-side encryption with pre-hashing and caching of encryption contexts. Implemented worker threads for encryption to avoid blocking the main thread during large batch operations.'
      },
      {
        title: 'Real-time Synchronization',
        description: 'Ensuring message ordering and delivery guarantees across WebSocket connections with potential network interruptions.',
        solution: 'Implemented message sequence numbers with idempotency keys. Failed deliveries are queued and retried automatically. Client maintains local message queue for offline scenarios.'
      },
      {
        title: 'Horizontal Scaling',
        description: 'WebSocket connections are stateful, making horizontal scaling across multiple instances complex.',
        solution: 'Used Redis pub/sub to coordinate message delivery across instances. Each server subscribes to conversation channels and broadcasts messages to connected clients.'
      }
    ],
    optimizations: [
      {
        title: 'Message Pagination',
        impact: 'Reduced initial load time by 70%',
        implementation: 'Implemented cursor-based pagination with database indexes on (conversation_id, created_at). Clients load messages in batches of 50.'
      },
      {
        title: 'Connection Pooling',
        impact: 'Improved throughput by 40%',
        implementation: 'Used HikariCP with pool size of 20 connections. Connection lifetime tuned to 30 minutes.'
      },
      {
        title: 'Message Caching',
        impact: 'Reduced database queries by 60%',
        implementation: 'Redis cache for recent conversations (LRU eviction). Cache invalidation on new messages using pub/sub.'
      }
    ],
    securityFeatures: [
      'AES-256-GCM encryption for message content',
      'TLS 1.3 for transport security',
      'JWT with RS256 algorithm for stateless authentication',
      'Refresh token rotation with httpOnly, Secure, SameSite cookies',
      'Rate limiting: 100 requests/minute per user',
      'RBAC with conversation-scoped permissions',
      'SQL injection prevention via parameterized queries',
      'CORS configuration for trusted domains only',
      'Input validation and sanitization on all endpoints',
      'Audit logging for all authentication events'
    ],
    futureImprovements: [
      'End-to-end video call recording with encryption',
      'Message reactions and rich media support',
      'Voice message transcription with privacy-first processing',
      'E2EE for file sharing with virus scanning',
      'Message search with encryption-aware indexing',
      'Message scheduling and reminders',
      'Community/group management with moderation tools',
      'Mobile app with biometric authentication'
    ],
    github: 'https://github.com/shri-ram8/cipherlink',
    live: undefined
  },
  smartslot: {
    id: 'smartslot',
    title: 'SmartSlot',
    tagline: 'AI-powered parking management system with real-time slot allocation',
    description: 'Intelligent parking system handling 200+ concurrent requests with OCR/ANPR vehicle detection and real-time synchronization.',
    year: '2026',
    featured: true,
    overview: {
      summary: 'SmartSlot uses computer vision and AI to provide intelligent parking management. The system detects vehicles via OCR/ANPR, allocates parking slots in real-time, and maintains sub-second update latency.',
      highlights: [
        'Real-time slot allocation for 200+ concurrent requests',
        'Vehicle detection using OCR and ANPR',
        'Sub-second slot availability updates',
        'REST API for parking management',
        'Live availability tracking dashboard',
        'Integration with mapping services (OpenStreetMap API)'
      ]
    },
    problemStatement: 'Urban parking is a major pain point causing traffic congestion and wasted time. Traditional parking systems lack real-time availability information. SmartSlot solves this by providing instant slot allocation and vehicle verification.',
    architectureSummary: 'Built with ASP.NET Core backend providing REST APIs for slot management. Computer vision pipeline uses OpenCV and Tesseract for vehicle detection. React frontend provides real-time dashboard. PostgreSQL stores parking lot layouts and reservation data.',
    technologies: [
      {
        category: 'Backend',
        items: ['ASP.NET Core', 'C#', 'Entity Framework Core', 'PostgreSQL']
      },
      {
        category: 'Frontend',
        items: ['React', 'TypeScript', 'OpenStreetMap API', 'Leaflet']
      },
      {
        category: 'Computer Vision',
        items: ['OpenCV', 'Tesseract OCR', 'ANPR (Automatic Number Plate Recognition)']
      },
      {
        category: 'DevOps',
        items: ['Docker', 'PostgreSQL', 'Redis']
      }
    ],
    systemDesign: {
      diagram: 'Camera Feed → OCR/ANPR Service → Slot Allocator → Reservation Service → Database → Real-time Dashboard',
      description: 'The system processes vehicle images through OCR/ANPR pipeline, matches vehicles to slots, and updates availability in real-time via WebSockets.',
      components: [
        {
          name: 'Computer Vision Service',
          responsibility: 'Vehicle detection, plate recognition, vehicle classification'
        },
        {
          name: 'Slot Allocator',
          responsibility: 'Intelligent slot selection based on vehicle type and user preferences'
        },
        {
          name: 'Reservation Service',
          responsibility: 'Booking management, expiry handling, occupancy tracking'
        },
        {
          name: 'Real-time Dashboard',
          responsibility: 'Live availability updates, heat maps, historical analytics'
        }
      ]
    },
    authFlow: {
      description: 'OAuth2-based authentication for users and vehicle registration.',
      steps: [
        '1. User registers with license plate and vehicle details',
        '2. System generates unique parking ID',
        '3. On arrival, user requests available slot',
        '4. System detects vehicle via camera feed',
        '5. ANPR matches detected plate to registered vehicle',
        '6. Slot automatically allocated and confirmed',
        '7. Real-time notification sent to user'
      ],
      diagram: 'Registration → Vehicle Profile → Arrival Detection → ANPR Matching → Slot Allocation → Confirmation'
    },
    databaseDesign: {
      description: 'PostgreSQL schema for parking lot management, reservations, and vehicle tracking.',
      tables: [
        {
          name: 'parking_lots',
          fields: ['id', 'name', 'location', 'total_slots', 'created_at'],
          purpose: 'Parking lot metadata'
        },
        {
          name: 'parking_slots',
          fields: ['id', 'lot_id', 'slot_number', 'type (compact/standard/handicap)', 'status', 'updated_at'],
          purpose: 'Individual slot status with type discrimination'
        },
        {
          name: 'vehicles',
          fields: ['id', 'user_id', 'license_plate', 'vehicle_type', 'registered_at'],
          purpose: 'Registered vehicles with indexed license plate for ANPR matching'
        },
        {
          name: 'reservations',
          fields: ['id', 'slot_id', 'vehicle_id', 'entry_time', 'exit_time', 'status'],
          purpose: 'Parking reservations with temporal index'
        }
      ]
    },
    apiArchitecture: {
      description: 'RESTful API for reservation management and real-time updates.',
      endpoints: [
        {
          method: 'POST',
          path: '/register-vehicle',
          description: 'Register new vehicle with license plate'
        },
        {
          method: 'GET',
          path: '/available-slots',
          description: 'Get list of available slots (filters by type)'
        },
        {
          method: 'POST',
          path: '/reserve-slot',
          description: 'Request slot allocation'
        },
        {
          method: 'POST',
          path: '/checkin',
          description: 'Vehicle entry with ANPR verification'
        },
        {
          method: 'POST',
          path: '/checkout',
          description: 'Vehicle exit and payment processing'
        }
      ]
    },
    challenges: [
      {
        title: 'Real-time Slot Synchronization',
        description: '200+ concurrent users requesting slots simultaneously with race conditions.',
        solution: 'Implemented optimistic locking using version numbers. Slot allocation is atomic with database transaction isolation level SERIALIZABLE.'
      },
      {
        title: 'ANPR Accuracy',
        description: 'License plate recognition accuracy varies with lighting and angle.',
        solution: 'Used ensemble approach: Tesseract OCR + dedicated ANPR model. Manual verification fallback for low-confidence detections.'
      }
    ],
    optimizations: [
      {
        title: 'Slot Availability Caching',
        impact: 'Reduced database queries by 80%',
        implementation: 'Redis cache for slot availability updated in real-time via event streaming'
      }
    ],
    securityFeatures: [
      'License plate encryption at rest',
      'ANPR data anonymization',
      'Payment gateway PCI DSS compliance',
      'User data isolation per parking lot'
    ],
    futureImprovements: [
      'Mobile app with mobile payment integration',
      'Dynamic pricing based on demand',
      'EV charging station integration',
      'Integration with navigation apps (Google Maps, Waze)',
      'Subscription plans for monthly parkers'
    ],
    github: 'https://github.com/shri-ram8/smartslot'
  },
  datapilot: {
    id: 'datapilot',
    title: 'Data Pilot',
    tagline: 'AI-powered analytics platform with NLP-driven querying and auto-generated visualizations',
    description: 'Analytics platform processing 10,000+ queries with intelligent caching and NLP-driven data exploration.',
    year: '2026',
    featured: true,
    overview: {
      summary: 'Data Pilot enables non-technical users to explore data through natural language queries. The platform uses NLP to interpret user questions, auto-generates SQL, and creates appropriate visualizations.',
      highlights: [
        'NLP query interpretation with 95% accuracy',
        'Automated SQL generation from natural language',
        'Auto-generated chart selection and rendering',
        'Multi-format data import (CSV, Excel, JSON)',
        'Query response caching for 10,000+ queries',
        'Document OCR for data ingestion from PDFs'
      ]
    },
    problemStatement: 'Data analysis requires SQL expertise, limiting accessibility. Data Pilot democratizes data exploration by allowing users to ask questions in natural language and receive instant insights with visualizations.',
    architectureSummary: 'Flask backend with Google Gemini AI for NLP processing. PostgreSQL stores datasets and query history. React frontend with Chart.js for visualization. Caching layer with Redis for frequently asked questions.',
    technologies: [
      {
        category: 'Backend',
        items: ['Python', 'Flask', 'PostgreSQL']
      },
      {
        category: 'AI/ML',
        items: ['Google Gemini API', 'NLP', 'LangChain']
      },
      {
        category: 'Frontend',
        items: ['React', 'TypeScript', 'Chart.js']
      },
      {
        category: 'Data Processing',
        items: ['Pandas', 'SQLAlchemy']
      }
    ],
    systemDesign: {
      diagram: 'User Input → NLP Processing → SQL Generation → Query Execution → Visualization Generation → Response',
      description: 'Multi-stage pipeline: NLP interprets natural language into structured query intent, SQL generator creates efficient queries, execution layer handles caching and optimization.',
      components: [
        {
          name: 'NLP Processing',
          responsibility: 'Parse user intent, extract entities, identify chart type'
        },
        {
          name: 'SQL Generator',
          responsibility: 'Generate optimized SQL from parsed intent'
        },
        {
          name: 'Query Executor',
          responsibility: 'Execute queries with caching, optimization, and fallback'
        },
        {
          name: 'Visualization Engine',
          responsibility: 'Select appropriate chart type and render data'
        }
      ]
    },
    authFlow: {
      description: 'Simple auth for dataset access control.',
      steps: [
        '1. User logs in',
        '2. System loads accessible datasets based on permissions',
        '3. User asks natural language question',
        '4. System processes query and returns results'
      ],
      diagram: 'Login → Dataset Access → Query Input → Result Display'
    },
    databaseDesign: {
      description: 'PostgreSQL for dataset storage and query history.',
      tables: [
        {
          name: 'datasets',
          fields: ['id', 'name', 'owner_id', 'file_type', 'data'],
          purpose: 'Uploaded dataset storage'
        },
        {
          name: 'queries',
          fields: ['id', 'user_id', 'dataset_id', 'natural_language_query', 'generated_sql', 'results'],
          purpose: 'Query history for analysis'
        }
      ]
    },
    apiArchitecture: {
      description: 'Flask API for data upload and query processing.',
      endpoints: [
        {
          method: 'POST',
          path: '/upload-dataset',
          description: 'Upload CSV/Excel/JSON file'
        },
        {
          method: 'POST',
          path: '/query',
          description: 'Process natural language query'
        },
        {
          method: 'GET',
          path: '/datasets',
          description: 'List accessible datasets'
        }
      ]
    },
    challenges: [
      {
        title: 'NLP Query Accuracy',
        description: 'Ambiguous natural language queries need clarification.',
        solution: 'Implemented multi-turn conversation with clarifying questions when intent is unclear.'
      }
    ],
    optimizations: [
      {
        title: 'Query Caching',
        impact: 'Sub-second response for repeated queries',
        implementation: 'Redis caching of results with TTL'
      }
    ],
    securityFeatures: [
      'Row-level security for multi-tenant data',
      'Query audit logging',
      'SQL injection prevention via parameterized queries'
    ],
    futureImprovements: [
      'Real-time data source integration',
      'Predictive analytics',
      'Custom model training',
      'Collaborative dashboards'
    ],
    github: 'https://github.com/shri-ram8/datapilot'
  }
}
