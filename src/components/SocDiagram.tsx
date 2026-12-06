/**
 * Hand-authored architecture diagram for the mini SOC lab.
 * VMware host containing a Windows 11 endpoint and an Ubuntu Server running Wazuh.
 */
export default function SocDiagram() {
  const mono = "IBM Plex Mono, ui-monospace, monospace";

  return (
    <div className="diagram">
      <svg
        viewBox="0 0 920 440"
        role="img"
        aria-label="Architecture diagram: a VMware Workstation host contains a Windows 11 endpoint running Sysmon, Windows Event Logs and a Wazuh agent, which forwards telemetry to an Ubuntu Server running the Wazuh manager, indexer and dashboard; an analyst investigates centralised alerts."
      >
        <defs>
          <marker
            id="arrow-cyan"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" fill="#06b6d4" />
          </marker>
          <marker
            id="arrow-indigo"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" fill="#6366f1" />
          </marker>
        </defs>

        {/* lab boundary */}
        <rect
          x="16"
          y="52"
          width="888"
          height="356"
          rx="6"
          fill="none"
          stroke="rgba(148,163,184,0.35)"
          strokeDasharray="6 6"
        />
        <text x="16" y="38" fill="#94a3b8" fontFamily={mono} fontSize="12" letterSpacing="2">
          VMWARE WORKSTATION HOST — ISOLATED LAB
        </text>
        <text x="904" y="38" fill="#64748b" fontFamily={mono} fontSize="12" letterSpacing="2" textAnchor="end">
          FIG. 01
        </text>

        {/* left: windows endpoint */}
        <rect x="56" y="88" width="252" height="248" rx="4" fill="#0f172a" stroke="rgba(99,102,241,0.55)" />
        <text x="76" y="118" fill="#f8fafc" fontFamily={mono} fontSize="14" letterSpacing="1.4">
          WINDOWS 11 ENDPOINT
        </text>
        <line x1="76" y1="130" x2="288" y2="130" stroke="rgba(148,163,184,0.25)" />

        <g>
          <rect x="76" y="146" width="212" height="52" rx="3" fill="rgba(99,102,241,0.1)" stroke="rgba(148,163,184,0.22)" />
          <text x="90" y="168" fill="#e2e8f0" fontFamily={mono} fontSize="12" letterSpacing="1.2">SYSMON</text>
          <text x="90" y="186" fill="#64748b" fontFamily={mono} fontSize="10.5" letterSpacing="0.8">process creation · termination</text>
        </g>
        <g>
          <rect x="76" y="206" width="212" height="52" rx="3" fill="rgba(99,102,241,0.1)" stroke="rgba(148,163,184,0.22)" />
          <text x="90" y="228" fill="#e2e8f0" fontFamily={mono} fontSize="12" letterSpacing="1.2">WINDOWS EVENT LOGS</text>
          <text x="90" y="246" fill="#64748b" fontFamily={mono} fontSize="10.5" letterSpacing="0.8">security · system channels</text>
        </g>
        <g>
          <rect x="76" y="266" width="212" height="52" rx="3" fill="rgba(6,182,212,0.1)" stroke="rgba(6,182,212,0.35)" />
          <text x="90" y="288" fill="#a5f3fc" fontFamily={mono} fontSize="12" letterSpacing="1.2">WAZUH AGENT</text>
          <text x="90" y="306" fill="#64748b" fontFamily={mono} fontSize="10.5" letterSpacing="0.8">collects &amp; forwards telemetry</text>
        </g>
        <text x="76" y="328" fill="#64748b" fontFamily={mono} fontSize="10" letterSpacing="1.4">
          GUEST VM · WINDOWS 11
        </text>

        {/* right: ubuntu server */}
        <rect x="612" y="88" width="252" height="248" rx="4" fill="#0f172a" stroke="rgba(6,182,212,0.55)" />
        <text x="632" y="118" fill="#f8fafc" fontFamily={mono} fontSize="14" letterSpacing="1.4">
          UBUNTU SERVER
        </text>
        <line x1="632" y1="130" x2="844" y2="130" stroke="rgba(148,163,184,0.25)" />

        <g>
          <rect x="632" y="146" width="212" height="52" rx="3" fill="rgba(6,182,212,0.1)" stroke="rgba(148,163,184,0.22)" />
          <text x="646" y="168" fill="#e2e8f0" fontFamily={mono} fontSize="12" letterSpacing="1.2">WAZUH MANAGER</text>
          <text x="646" y="186" fill="#64748b" fontFamily={mono} fontSize="10.5" letterSpacing="0.8">agents · rules · policy</text>
        </g>
        <g>
          <rect x="632" y="206" width="212" height="52" rx="3" fill="rgba(6,182,212,0.1)" stroke="rgba(148,163,184,0.22)" />
          <text x="646" y="228" fill="#e2e8f0" fontFamily={mono} fontSize="12" letterSpacing="1.2">INDEXER</text>
          <text x="646" y="246" fill="#64748b" fontFamily={mono} fontSize="10.5" letterSpacing="0.8">normalised event store</text>
        </g>
        <g>
          <rect x="632" y="266" width="212" height="52" rx="3" fill="rgba(6,182,212,0.1)" stroke="rgba(148,163,184,0.22)" />
          <text x="646" y="288" fill="#e2e8f0" fontFamily={mono} fontSize="12" letterSpacing="1.2">DASHBOARD</text>
          <text x="646" y="306" fill="#64748b" fontFamily={mono} fontSize="10.5" letterSpacing="0.8">search · alerts · investigate</text>
        </g>
        <text x="632" y="328" fill="#64748b" fontFamily={mono} fontSize="10" letterSpacing="1.4">
          GUEST VM · UBUNTU SERVER
        </text>

        {/* flow */}
        <line
          x1="324"
          y1="176"
          x2="596"
          y2="176"
          stroke="#06b6d4"
          strokeWidth="1.6"
          markerEnd="url(#arrow-cyan)"
          className="dash-flow"
        />
        <text x="460" y="164" fill="#67e8f9" fontFamily={mono} fontSize="11" letterSpacing="1.6" textAnchor="middle">
          TELEMETRY · EVENTS →
        </text>

        <line
          x1="596"
          y1="244"
          x2="324"
          y2="244"
          stroke="#6366f1"
          strokeWidth="1.6"
          markerEnd="url(#arrow-indigo)"
        />
        <text x="460" y="266" fill="#a5b4fc" fontFamily={mono} fontSize="11" letterSpacing="1.6" textAnchor="middle">
          ← RULE MATCHES · ALERTS
        </text>

        <text
          x="460"
          y="216"
          fill="#64748b"
          fontFamily={mono}
          fontSize="10"
          letterSpacing="1.4"
          textAnchor="middle"
        >
          NORMALISE · INDEX · CORRELATE
        </text>

        {/* analyst */}
        <line x1="460" y1="336" x2="460" y2="366" stroke="rgba(148,163,184,0.4)" strokeDasharray="4 5" />
        <rect x="56" y="366" width="808" height="30" rx="3" fill="rgba(99,102,241,0.08)" stroke="rgba(99,102,241,0.4)" />
        <text x="460" y="386" fill="#c7d2fe" fontFamily={mono} fontSize="11" letterSpacing="1.4" textAnchor="middle">
          ANALYST — FAILED LOGON REVIEW · PROCESS CREATION &amp; TERMINATION · CENTRALISED ALERT TRIAGE
        </text>
      </svg>

      <div className="diagram-cap">
        <span>Fig. 01 — virtualised SOC lab topology</span>
        <span>Drawn from the configured environment</span>
      </div>
    </div>
  );
}
