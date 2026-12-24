import { useState } from 'react';

interface ArchitecturePanelProps {
  type: 'gateway' | 'docuvault';
  panelId: string;
}

type LimiterMode = 'token-bucket' | 'sliding-window';

function GatewayArchitecture() {
  const [mode, setMode] = useState<LimiterMode>('token-bucket');

  const isToken = mode === 'token-bucket';

  return (
    <div className="arch-drawer">
      <div className="arch-header">
        <div>
          <h4 className="arch-title">System Architecture &amp; Request Flow</h4>
          <p className="arch-subtitle">
            Toggle the configurable rate-limiting strategy to inspect Redis state handling.
          </p>
        </div>

        <div className="arch-tabs" role="tablist" aria-label="Rate limiting algorithm">
          <button
            type="button"
            role="tab"
            aria-selected={isToken}
            className={`arch-tab${isToken ? ' is-active' : ''}`}
            onClick={() => setMode('token-bucket')}
          >
            Token Bucket (Lua)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isToken}
            className={`arch-tab${!isToken ? ' is-active' : ''}`}
            onClick={() => setMode('sliding-window')}
          >
            Sliding Window Log
          </button>
        </div>
      </div>

      <div className="arch-diagram-wrap">
        <svg
          className="arch-svg"
          viewBox="0 0 820 265"
          role="img"
          aria-label="Distributed Rate Limiter and API Gateway architecture diagram showing client requests flowing through Django REST API Gateway with JWT auth, Redis rate limiter, round-robin load balancer to three backend services, and a Redis job queue with worker process"
        >
          <defs>
            <marker
              id="arrow-dark"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#52504B" />
            </marker>
            <marker
              id="arrow-accent"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#1E40AF" />
            </marker>
          </defs>

          {/* Subtle column guide */}
          <rect x="200" y="14" width="228" height="148" rx="10" fill="#FAFAF9" stroke="#E5E5DE" strokeDasharray="4 4" />
          <text x="214" y="32" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#68655E">
            DJANGO REST API GATEWAY
          </text>

          {/* Client */}
          <rect x="20" y="58" width="122" height="62" rx="8" fill="#FFFFFF" stroke="#CFCFC5" strokeWidth="1.2" />
          <text x="81" y="84" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12.5" fontWeight="600" fill="#141413">
            Client / Locust
          </text>
          <text x="81" y="103" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#68655E">
            HTTP + Bearer JWT
          </text>

          {/* Arrow Client -> Gateway */}
          <line x1="142" y1="89" x2="213" y2="89" stroke="#52504B" strokeWidth="1.4" markerEnd="url(#arrow-dark)" />
          <text x="177" y="81" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#68655E">
            REQ
          </text>

          {/* JWT Auth box */}
          <rect x="216" y="48" width="196" height="38" rx="6" fill="#FFFFFF" stroke="#CFCFC5" strokeWidth="1.1" />
          <text x="314" y="71" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="500" fill="#141413">
            JWT Verification &amp; Identity
          </text>

          {/* Rate Limiter + LB box */}
          <rect x="216" y="98" width="196" height="50" rx="6" fill="#EFF3FF" stroke="#1E40AF" strokeWidth="1.2" />
          <text x="314" y="119" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="600" fill="#1E40AF">
            {isToken ? 'Token Bucket Limiter' : 'Sliding Window Limiter'}
          </text>
          <text x="314" y="136" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#1E3A8A">
            {isToken ? 'Config: atomic Lua script' : 'Config: Redis sorted set'}
          </text>

          {/* Internal vertical arrow */}
          <line x1="314" y1="86" x2="314" y2="96" stroke="#52504B" strokeWidth="1.2" markerEnd="url(#arrow-dark)" />

          {/* Arrow Gateway -> Redis */}
          <line x1="314" y1="148" x2="314" y2="188" stroke="#1E40AF" strokeWidth="1.4" markerEnd="url(#arrow-accent)" markerStart="url(#arrow-accent)" />
          <text x="324" y="173" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#1E40AF">
            {isToken ? 'EVAL Lua' : 'ZREMRANGE / ZADD'}
          </text>

          {/* Redis shared state */}
          <rect x="200" y="191" width="228" height="58" rx="8" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="1.2" />
          <text x="314" y="214" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" fill="#141413">
            Redis Shared State Store
          </text>
          <text x="314" y="233" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#52504B">
            {isToken ? 'tokens + last_refill | metrics' : 'user timestamp ZSET | metrics'}
          </text>

          {/* Gateway metrics badge */}
          <rect x="20" y="191" width="122" height="58" rx="8" fill="#FFFFFF" stroke="#CFCFC5" strokeWidth="1.1" />
          <text x="81" y="214" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="600" fill="#141413">
            Gateway Metrics
          </text>
          <text x="81" y="233" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#68655E">
            allow / 429 / RPS
          </text>
          <line x1="200" y1="220" x2="145" y2="220" stroke="#52504B" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#arrow-dark)" />

          {/* Round-Robin Balancer */}
          <rect x="468" y="64" width="126" height="62" rx="8" fill="#FFFFFF" stroke="#CFCFC5" strokeWidth="1.2" />
          <text x="531" y="90" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="600" fill="#141413">
            Round-Robin
          </text>
          <text x="531" y="108" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#68655E">
            Load Balancer
          </text>
          <line x1="412" y1="120" x2="465" y2="99" stroke="#52504B" strokeWidth="1.4" markerEnd="url(#arrow-dark)" />

          {/* 3 Backend Services */}
          <rect x="646" y="22" width="152" height="36" rx="6" fill="#FFFFFF" stroke="#CFCFC5" strokeWidth="1.1" />
          <text x="722" y="44" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="500" fill="#141413">
            Backend Service 1
          </text>

          <rect x="646" y="74" width="152" height="36" rx="6" fill="#FFFFFF" stroke="#CFCFC5" strokeWidth="1.1" />
          <text x="722" y="96" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="500" fill="#141413">
            Backend Service 2
          </text>

          <rect x="646" y="126" width="152" height="36" rx="6" fill="#FFFFFF" stroke="#CFCFC5" strokeWidth="1.1" />
          <text x="722" y="148" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="500" fill="#141413">
            Backend Service 3
          </text>

          {/* LB -> Services arrows */}
          <line x1="594" y1="84" x2="643" y2="42" stroke="#52504B" strokeWidth="1.2" markerEnd="url(#arrow-dark)" />
          <line x1="594" y1="95" x2="643" y2="92" stroke="#52504B" strokeWidth="1.2" markerEnd="url(#arrow-dark)" />
          <line x1="594" y1="106" x2="643" y2="142" stroke="#52504B" strokeWidth="1.2" markerEnd="url(#arrow-dark)" />

          {/* Job Queue -> Worker */}
          <rect x="468" y="191" width="126" height="58" rx="8" fill="#FFFFFF" stroke="#CFCFC5" strokeWidth="1.1" />
          <text x="531" y="214" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="600" fill="#141413">
            Redis Job Queue
          </text>
          <text x="531" y="233" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#68655E">
            Async task list
          </text>
          <line x1="428" y1="220" x2="465" y2="220" stroke="#52504B" strokeWidth="1.2" markerEnd="url(#arrow-dark)" />

          <rect x="646" y="191" width="152" height="58" rx="8" fill="#FFFFFF" stroke="#CFCFC5" strokeWidth="1.1" />
          <text x="722" y="214" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="600" fill="#141413">
            Worker Process
          </text>
          <text x="722" y="233" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#68655E">
            Background execution
          </text>
          <line x1="594" y1="220" x2="643" y2="220" stroke="#52504B" strokeWidth="1.2" markerEnd="url(#arrow-dark)" />
        </svg>
      </div>

      <div className="arch-notes-grid">
        {isToken ? (
          <>
            <div className="arch-note">
              <h5 className="arch-note-title">Atomicity via Lua</h5>
              <p className="arch-note-body">
                Token refill, balance check, and decrement execute inside one
                atomic Redis Lua script, preventing race conditions under
                concurrent traffic.
              </p>
            </div>
            <div className="arch-note">
              <h5 className="arch-note-title">Local Latency Profile</h5>
              <p className="arch-note-body">
                Measured <strong>3.4 RPS</strong> and{' '}
                <strong>6 ms P95 latency</strong> with Locust (5 simulated
                users) thanks to compact key state.
              </p>
            </div>
            <div className="arch-note">
              <h5 className="arch-note-title">Traffic Distribution</h5>
              <p className="arch-note-body">
                Authorized requests are balanced round-robin across three
                backend services while background tasks offload to a Redis
                worker queue.
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="arch-note">
              <h5 className="arch-note-title">Sorted Set Enforcement</h5>
              <p className="arch-note-body">
                Stores per-user request timestamps in a Redis ZSET and trims
                expired entries before counting active requests inside the
                rolling window.
              </p>
            </div>
            <div className="arch-note">
              <h5 className="arch-note-title">Local Latency Profile</h5>
              <p className="arch-note-body">
                Measured <strong>3.3 RPS</strong> and{' '}
                <strong>11 ms P95 latency</strong> with Locust (5 simulated
                users), reflecting the extra sorted-set maintenance overhead.
              </p>
            </div>
            <div className="arch-note">
              <h5 className="arch-note-title">Config-Driven Switch</h5>
              <p className="arch-note-body">
                Both algorithms share the gateway interface and are selected via
                configuration without rewriting endpoint views.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function DocuVaultArchitecture() {
  return (
    <div className="arch-drawer">
      <div className="arch-header">
        <div>
          <h4 className="arch-title">Normalized Relational Schema &amp; SQL Flow</h4>
          <p className="arch-subtitle">
            PostgreSQL schema layout separating document metadata, version history, classifications, and analytics logs.
          </p>
        </div>
      </div>

      <div className="arch-diagram-wrap">
        <svg
          className="arch-svg"
          viewBox="0 0 820 250"
          role="img"
          aria-label="DocuVault normalized PostgreSQL schema and SQL analytics flow showing users, documents, categories, tags, document versions, and access logs feeding optimized SQL retrieval and analytics queries"
        >
          <defs>
            <marker
              id="dv-arrow"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#52504B" />
            </marker>
            <marker
              id="dv-accent"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#1E40AF" />
            </marker>
          </defs>

          {/* Users */}
          <rect x="24" y="88" width="142" height="68" rx="8" fill="#FFFFFF" stroke="#CFCFC5" strokeWidth="1.2" />
          <text x="95" y="114" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" fill="#141413">
            users
          </text>
          <text x="95" y="133" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#68655E">
            id (PK) · role · email
          </text>

          {/* Categories */}
          <rect x="234" y="18" width="174" height="52" rx="8" fill="#FFFFFF" stroke="#CFCFC5" strokeWidth="1.1" />
          <text x="321" y="40" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="600" fill="#141413">
            categories
          </text>
          <text x="321" y="56" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#68655E">
            id (PK) · name (unique)
          </text>

          {/* Documents (center) */}
          <rect x="234" y="88" width="174" height="68" rx="8" fill="#EFF3FF" stroke="#1E40AF" strokeWidth="1.3" />
          <text x="321" y="113" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12.5" fontWeight="600" fill="#1E40AF">
            documents
          </text>
          <text x="321" y="131" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#1E3A8A">
            id (PK) · owner_id (FK)
          </text>
          <text x="321" y="145" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#1E3A8A">
            category_id (FK) · title
          </text>

          {/* Tags M:N */}
          <rect x="234" y="176" width="174" height="54" rx="8" fill="#FFFFFF" stroke="#CFCFC5" strokeWidth="1.1" />
          <text x="321" y="199" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="600" fill="#141413">
            tags &amp; document_tags
          </text>
          <text x="321" y="216" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#68655E">
            M:N mapping table
          </text>

          {/* Versions */}
          <rect x="470" y="34" width="154" height="64" rx="8" fill="#FFFFFF" stroke="#CFCFC5" strokeWidth="1.1" />
          <text x="547" y="59" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="600" fill="#141413">
            document_versions
          </text>
          <text x="547" y="77" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#68655E">
            doc_id (FK) · version_no
          </text>

          {/* Access Logs */}
          <rect x="470" y="136" width="154" height="64" rx="8" fill="#FFFFFF" stroke="#CFCFC5" strokeWidth="1.1" />
          <text x="547" y="161" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="600" fill="#141413">
            access_logs
          </text>
          <text x="547" y="179" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#68655E">
            doc_id · user_id · action
          </text>

          {/* SQL Retrieval & Analytics */}
          <rect x="668" y="64" width="132" height="114" rx="8" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="1.2" />
          <text x="734" y="96" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11.5" fontWeight="600" fill="#141413">
            SQL Layer
          </text>
          <line x1="686" y1="108" x2="782" y2="108" stroke="#E5E5DE" />
          <text x="734" y="127" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#52504B">
            Filtered Search
          </text>
          <text x="734" y="144" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#52504B">
            Category Stats
          </text>
          <text x="734" y="161" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#52504B">
            Access Patterns
          </text>

          {/* Connectors */}
          <line x1="166" y1="122" x2="231" y2="122" stroke="#52504B" strokeWidth="1.3" markerEnd="url(#dv-arrow)" />
          <text x="198" y="114" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#68655E">
            1 : N
          </text>

          <line x1="321" y1="70" x2="321" y2="85" stroke="#52504B" strokeWidth="1.2" markerEnd="url(#dv-arrow)" />
          <line x1="321" y1="156" x2="321" y2="173" stroke="#52504B" strokeWidth="1.2" markerEnd="url(#dv-arrow)" />

          <line x1="408" y1="108" x2="467" y2="70" stroke="#52504B" strokeWidth="1.2" markerEnd="url(#dv-arrow)" />
          <line x1="408" y1="136" x2="467" y2="165" stroke="#52504B" strokeWidth="1.2" markerEnd="url(#dv-arrow)" />

          <line x1="624" y1="68" x2="665" y2="96" stroke="#1E40AF" strokeWidth="1.2" markerEnd="url(#dv-accent)" />
          <line x1="624" y1="168" x2="665" y2="144" stroke="#1E40AF" strokeWidth="1.2" markerEnd="url(#dv-accent)" />
        </svg>
      </div>

      <div className="arch-notes-grid">
        <div className="arch-note">
          <h5 className="arch-note-title">Normalized Design</h5>
          <p className="arch-note-body">
            Separates core documents from categories, tags, version records, and
            access logs in PostgreSQL to eliminate redundant data and preserve
            integrity.
          </p>
        </div>
        <div className="arch-note">
          <h5 className="arch-note-title">ORM + Raw SQL</h5>
          <p className="arch-note-body">
            Uses Django ORM for structured application workflows alongside raw
            SQL queries for version management and optimized retrieval.
          </p>
        </div>
        <div className="arch-note">
          <h5 className="arch-note-title">SQL-Driven Analytics</h5>
          <p className="arch-note-body">
            Aggregates document activity, category distribution, and user access
            patterns directly in PostgreSQL.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ArchitecturePanel({ type, panelId }: ArchitecturePanelProps) {
  return (
    <div id={panelId} role="region" aria-label="Technical architecture details">
      {type === 'gateway' ? <GatewayArchitecture /> : <DocuVaultArchitecture />}
    </div>
  );
}
