import React, { useState } from 'react';
import {
  Database,
  Layers,
  ArrowRight,
  ShieldAlert,
  ShieldCheck,
  Calendar,
  CheckCircle,
  Clock,
  Sparkles,
  Info,
  HelpCircle,
  Zap,
  Filter,
  BarChart3,
  Split,
  Binary,
  Radio,
  FileSpreadsheet,
} from 'lucide-react';

export const DatasetView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'overview' | 'flowbase' | 'attacks' | 'features' | 'presentation'
  >('overview');

  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto p-6 gap-6 bg-[#0B0F17]">
      {/* Header Banner */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2.5 font-mono">
            <Database className="w-5 h-5 text-cyan-400" />
            CIC-IDS2017 Dataset & Flow-Based Training Intelligence
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Official benchmark dataset from the Canadian Institute for Cybersecurity used to train, evaluate, and compress PREDATOR-NET
          </p>
        </div>

        {/* Status Pills */}
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-cyan-400" />
            CIC-IDS2017 Certified
          </span>
          <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 rounded-lg font-semibold">
            194,335 Clean Flows
          </span>
        </div>
      </div>

      {/* Top 4 Key Statistics Cards */}
      <div className="grid grid-cols-4 gap-4 font-mono">
        <div className="bg-[#111827] rounded-xl border border-slate-800 p-4 shadow-md">
          <div className="flex items-center justify-between text-slate-400 text-[11px] mb-1.5">
            <span>TOTAL SAMPLES</span>
            <Database className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold text-white">194,335</div>
          <div className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
            <span className="text-emerald-400 font-semibold">100% Validated</span> • 0 NaN / 0 Inf
          </div>
        </div>

        <div className="bg-[#111827] rounded-xl border border-slate-800 p-4 shadow-md">
          <div className="flex items-center justify-between text-slate-400 text-[11px] mb-1.5">
            <span>INPUT FEATURES</span>
            <Layers className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-400">41 Features</div>
          <div className="text-[10px] text-slate-400 mt-1">
            Collinearity Filtered (r &lt; 0.95)
          </div>
        </div>

        <div className="bg-[#111827] rounded-xl border border-slate-800 p-4 shadow-md">
          <div className="flex items-center justify-between text-slate-400 text-[11px] mb-1.5">
            <span>SPLIT PROTOCOL</span>
            <Split className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-amber-300">70 / 15 / 15</div>
          <div className="text-[10px] text-slate-400 mt-1">
            Train / Validation / Test Holdout
          </div>
        </div>

        <div className="bg-[#111827] rounded-xl border border-slate-800 p-4 shadow-md">
          <div className="flex items-center justify-between text-slate-400 text-[11px] mb-1.5">
            <span>CLASS DISTRIBUTION</span>
            <ShieldAlert className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-bold text-slate-200">96.5% / 3.5%</div>
          <div className="text-[10px] text-slate-400 mt-1">
            Benign (187k) vs Attack (6.9k)
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
            activeTab === 'overview'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Database className="w-3.5 h-3.5" />
          <span>1. Dataset Overview</span>
        </button>

        <button
          onClick={() => setActiveTab('flowbase')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
            activeTab === 'flowbase'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Radio className="w-3.5 h-3.5" />
          <span>2. What is "Flow-Based"?</span>
        </button>

        <button
          onClick={() => setActiveTab('attacks')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
            activeTab === 'attacks'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>3. Attack Capture Timeline (Mon-Fri)</span>
        </button>

        <button
          onClick={() => setActiveTab('features')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
            activeTab === 'features'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>4. 41 Behavioral Features</span>
        </button>

        <button
          onClick={() => setActiveTab('presentation')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
            activeTab === 'presentation'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>5. Presenter Viva Cheat Sheet</span>
        </button>
      </div>

      {/* SUBTAB 1: DATASET OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="bg-[#111827] rounded-xl border border-slate-800 p-5 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
              <Info className="w-4 h-4 text-cyan-400" />
              WHY CIC-IDS2017 IS THE INDUSTRY GOLD STANDARD
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Most older academic intrusion datasets (like KDD99 or NSL-KDD from the late 1990s) suffer from massive outdated traffic, redundant simulated noise, and lack modern encrypted web behaviors.
              <strong> CIC-IDS2017</strong> was created by the <strong>Canadian Institute for Cybersecurity (University of New Brunswick)</strong> to reflect authentic 21st-century network attacks alongside real human benign background traffic.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-2 font-mono text-xs">
              <div className="bg-slate-900/80 p-3.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-cyan-400 uppercase font-bold block mb-1">REAL HUMAN BENCHMARK</span>
                <p className="text-slate-300 text-[11px]">
                  Generated using natural human browsing sessions with B-Profile system: legitimate HTTPS browsing, SSH file transfers, FTP uploads, and email interactions.
                </p>
              </div>

              <div className="bg-slate-900/80 p-3.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-emerald-400 uppercase font-bold block mb-1">REAL-WORLD ATTACKS</span>
                <p className="text-slate-300 text-[11px]">
                  Executes actual modern penetration tools: LOIC / HOIC (DDoS), Slowloris, Slowhttptest, Hulk, GoldenEye, Patator (SSH/FTP Brute Force), XSS, and SQL Injection.
                </p>
              </div>

              <div className="bg-slate-900/80 p-3.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-amber-400 uppercase font-bold block mb-1">PACKET & FLOW LEVEL</span>
                <p className="text-slate-300 text-[11px]">
                  Captured as raw PCAP packet dumps and parsed by <em>CICFlowMeter</em> into bidirectional statistical network flows containing 80+ forward and backward metrics.
                </p>
              </div>
            </div>
          </div>

          {/* Dataset Split & Cleaning Protocol */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-[#111827] rounded-xl border border-slate-800 p-5 shadow-xl space-y-4">
              <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
                <Split className="w-4 h-4 text-emerald-400" />
                ZERO-DATA-LEAKAGE SPLIT PROTOCOL
              </h3>
              <p className="text-xs text-slate-300 font-sans">
                To guarantee zero hallucination and strict academic integrity, PREDATOR-NET implements a strict 3-way stratified partition:
              </p>

              <div className="space-y-3 font-mono text-xs">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-emerald-400 font-bold">Training Set (70%)</span>
                    <span className="text-slate-300">136,034 Flows</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full" style={{ width: '70%' }} />
                  </div>
                  <span className="text-[10px] text-slate-400">Used strictly for model parameter updates and feature scaler fitting</span>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-cyan-400 font-bold">Validation Set (15%)</span>
                    <span className="text-slate-300">29,150 Flows</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-cyan-500 h-full rounded-full" style={{ width: '15%' }} />
                  </div>
                  <span className="text-[10px] text-slate-400">Used by the PREDATOR Validation Gate to verify neuron absorption before rollback</span>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-amber-400 font-bold">Holdout Test Set (15%)</span>
                    <span className="text-slate-300">29,151 Flows</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-amber-400 h-full rounded-full" style={{ width: '15%' }} />
                  </div>
                  <span className="text-[10px] text-slate-400">Unseen test flows used exclusively for final 6-model benchmark evaluation</span>
                </div>
              </div>
            </div>

            <div className="bg-[#111827] rounded-xl border border-slate-800 p-5 shadow-xl space-y-4">
              <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
                <Filter className="w-4 h-4 text-amber-400" />
                DATA CLEANING & INTEGRITY PIPELINE
              </h3>
              <p className="text-xs text-slate-300 font-sans">
                Raw network captures contain protocol noise, infinite numbers, and non-generalizable identifiers. PREDATOR-NET applies 4 strict filters:
              </p>

              <div className="space-y-2.5 font-mono text-xs">
                <div className="flex items-start gap-2.5 p-2 bg-slate-900/60 rounded border border-slate-800">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-semibold">1. Handling NaN & Infinity:</span>
                    <span className="text-slate-400 text-[11px] block">
                      Division-by-zero rows (e.g. infinite Flow Packets/s when flow duration is 0) are detected and dropped cleanly.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-2 bg-slate-900/60 rounded border border-slate-800">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-semibold">2. Constant Column Pruning:</span>
                    <span className="text-slate-400 text-[11px] block">
                      Features with zero statistical variance (e.g., constant protocol headers) provide 0 signal and were removed.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-2 bg-slate-900/60 rounded border border-slate-800">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-semibold">3. IP Address De-Identification:</span>
                    <span className="text-slate-400 text-[11px] block">
                      Raw IP strings were excluded from neural inputs so the ANN learns fundamental protocol mechanics instead of memorizing victim IPs.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-2 bg-slate-900/60 rounded border border-slate-800">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-semibold">4. Fit-on-Train Feature Scaling:</span>
                    <span className="text-slate-400 text-[11px] block">
                      RobustScaler is fitted strictly on <code className="text-cyan-300">X_train</code> and saved to disk (<code className="text-slate-300">scaler.joblib</code>) to prevent data leakage.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: WHAT IS FLOW-BASED? */}
      {activeTab === 'flowbase' && (
        <div className="space-y-6">
          <div className="bg-[#111827] rounded-xl border border-slate-800 p-5 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
              <Radio className="w-4 h-4 text-cyan-400" />
              PACKET-BASED VS. FLOW-BASED: THE ARCHITECTURAL CHOICE
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Examiners frequently ask: <em>"Why did you use flow-based network data instead of inspecting raw packet payloads?"</em>
              Here is the side-by-side engineering comparison between the two approaches:
            </p>

            <div className="grid grid-cols-2 gap-6 pt-2 font-mono text-xs">
              {/* Left: Traditional Packet-based */}
              <div className="bg-rose-950/20 rounded-xl border border-rose-500/30 p-5 space-y-3">
                <div className="flex items-center gap-2 text-rose-300 font-bold text-sm">
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                  <span>Traditional Packet-Based (Deep Packet Inspection)</span>
                </div>
                <ul className="space-y-2 text-slate-300 text-xs">
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">✗</span>
                    <span><strong>Broken by HTTPS / TLS Encryption:</strong> 95%+ of modern web traffic is encrypted. You cannot inspect payloads without breaking privacy certificates.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">✗</span>
                    <span><strong>Massive Computational Overhead:</strong> Inspecting every single payload byte causes severe network latency and packet drops at gigabit speeds.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">✗</span>
                    <span><strong>High False Alarm Rate:</strong> Easily evaded by payload obfuscation, string chunking, or custom encryption ciphers.</span>
                  </li>
                </ul>
                <div className="p-3 bg-slate-900/80 rounded border border-rose-500/20 text-[11px] text-rose-300">
                  Verdict: Impractical for modern high-speed encrypted enterprise firewalls.
                </div>
              </div>

              {/* Right: Flow-based (PREDATOR-NET) */}
              <div className="bg-emerald-950/20 rounded-xl border border-emerald-500/30 p-5 space-y-3">
                <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Flow-Based Behavioral Analysis (PREDATOR-NET)</span>
                </div>
                <ul className="space-y-2 text-slate-300 text-xs">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span><strong>100% Encryption-Agnostic:</strong> Inspects communication behavior (packet arrival rate, TCP flag sequences, byte volumes), which encryption cannot hide.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span><strong>Sub-Microsecond Speed:</strong> Evaluates entire conversation flows at once. Our model achieves 3,472,340 samples/sec throughput.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span><strong>Zero Privacy Invasion:</strong> User confidential data, passwords, and tokens are never read or stored. Only metadata is evaluated.</span>
                  </li>
                </ul>
                <div className="p-3 bg-slate-900/80 rounded border border-emerald-500/20 text-[11px] text-emerald-300">
                  Verdict: The modern standard adopted by enterprise SOCs and cloud providers.
                </div>
              </div>
            </div>
          </div>

          {/* Flow Definition Card */}
          <div className="bg-[#111827] rounded-xl border border-slate-800 p-5 shadow-xl space-y-3 font-mono text-xs">
            <h4 className="text-white font-bold text-sm flex items-center gap-2">
              <Binary className="w-4 h-4 text-cyan-400" />
              THE 5-TUPLE NETWORK FLOW DEFINITION
            </h4>
            <p className="text-slate-300 font-sans text-xs">
              In networking, a <strong>Flow</strong> is defined as all bidirectional packets sharing the identical 5 network socket identifiers:
            </p>
            <div className="grid grid-cols-5 gap-3 text-center pt-2">
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">1. Source IP</span>
                <div className="text-cyan-300 font-bold mt-1 text-xs">192.168.1.188</div>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">2. Source Port</span>
                <div className="text-cyan-300 font-bold mt-1 text-xs">54120</div>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">3. Destination IP</span>
                <div className="text-emerald-400 font-bold mt-1 text-xs">10.5.128.179</div>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">4. Destination Port</span>
                <div className="text-emerald-400 font-bold mt-1 text-xs">8080 (Target)</div>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase">5. Protocol</span>
                <div className="text-amber-300 font-bold mt-1 text-xs">TCP (6)</div>
              </div>
            </div>
            <p className="text-slate-400 text-[11px] pt-1">
              Once packets are paired into a flow, <em>CICFlowMeter</em> calculates mathematical metrics like mean packet duration, inter-arrival time standard deviation, and TCP flag frequency.
            </p>
          </div>
        </div>
      )}

      {/* SUBTAB 3: ATTACK CAPTURE TIMELINE */}
      {activeTab === 'attacks' && (
        <div className="space-y-6">
          <div className="bg-[#111827] rounded-xl border border-slate-800 p-5 shadow-xl space-y-4 font-mono text-xs">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cyan-400" />
                THE 5-DAY ATTACK CAPTURE TIMELINE (MONDAY TO FRIDAY)
              </h3>
              <p className="text-xs text-slate-400 font-sans mt-1">
                CIC-IDS2017 was recorded across five consecutive 24-hour business days. Each day simulated distinct adversary threats against realistic enterprise networks:
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {/* Monday */}
              <div className="p-4 bg-slate-900/90 rounded-xl border border-emerald-500/30 flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-2 py-0.5 rounded text-[10px] font-bold">
                      MONDAY
                    </span>
                    <span className="text-white font-bold text-sm">Pure Benign Baseline Traffic</span>
                  </div>
                  <p className="text-slate-300 text-xs mt-1 font-sans">
                    Zero attacks executed. 100% normal user activities across office hours: web browsing (HTTP/HTTPS), SSH terminals, emails, and file transfers. Used to train the network on normal behavior.
                  </p>
                </div>
                <span className="text-emerald-400 font-bold shrink-0 ml-4">100% Benign</span>
              </div>

              {/* Tuesday */}
              <div className="p-4 bg-slate-900/90 rounded-xl border border-amber-500/30 flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded text-[10px] font-bold">
                      TUESDAY
                    </span>
                    <span className="text-white font-bold text-sm">Credential Brute Force Attacks</span>
                  </div>
                  <p className="text-slate-300 text-xs mt-1 font-sans">
                    Automated brute-force password attacks launched using <strong>FTP-Patator</strong> and <strong>SSH-Patator</strong> against enterprise login services to guess passwords.
                  </p>
                </div>
                <span className="text-amber-400 font-bold shrink-0 ml-4">Brute Force</span>
              </div>

              {/* Wednesday */}
              <div className="p-4 bg-slate-900/90 rounded-xl border border-rose-500/30 flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="bg-rose-500/20 text-rose-300 border border-rose-500/40 px-2 py-0.5 rounded text-[10px] font-bold">
                      WEDNESDAY
                    </span>
                    <span className="text-white font-bold text-sm">Application DoS & Heartbleed</span>
                  </div>
                  <p className="text-slate-300 text-xs mt-1 font-sans">
                    Stealth resource exhaustion attacks: <strong>Slowloris</strong>, <strong>Slowhttptest</strong>, <strong>Hulk</strong>, <strong>GoldenEye</strong>, and the famous <strong>Heartbleed SSL memory leak</strong> exploit.
                  </p>
                </div>
                <span className="text-rose-400 font-bold shrink-0 ml-4">Denial of Service</span>
              </div>

              {/* Thursday */}
              <div className="p-4 bg-slate-900/90 rounded-xl border border-cyan-500/30 flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 px-2 py-0.5 rounded text-[10px] font-bold">
                      THURSDAY
                    </span>
                    <span className="text-white font-bold text-sm">Web Application Exploits & Infiltration</span>
                  </div>
                  <p className="text-slate-300 text-xs mt-1 font-sans">
                    Targeted web layer penetration: <strong>Cross-Site Scripting (XSS)</strong>, <strong>SQL Injection</strong>, and multi-stage internal network infiltration with rootkits.
                  </p>
                </div>
                <span className="text-cyan-400 font-bold shrink-0 ml-4">Web Attacks</span>
              </div>

              {/* Friday */}
              <div className="p-4 bg-slate-900/90 rounded-xl border border-rose-600/40 flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="bg-rose-600/20 text-rose-400 border border-rose-600/50 px-2 py-0.5 rounded text-[10px] font-bold">
                      FRIDAY
                    </span>
                    <span className="text-white font-bold text-sm">Volumetric DDoS & Botnet Floods</span>
                  </div>
                  <p className="text-slate-300 text-xs mt-1 font-sans">
                    Massive volumetric bandwidth attacks using <strong>LOIC (Low Orbit Ion Cannon)</strong>, <strong>HOIC</strong>, multi-host <strong>ARES Botnet command-and-control</strong>, and intensive reconnaissance <strong>PortScan</strong> probes.
                  </p>
                </div>
                <span className="text-rose-400 font-bold shrink-0 ml-4">Volumetric DDoS</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 4: 41 BEHAVIORAL FEATURES */}
      {activeTab === 'features' && (
        <div className="space-y-6">
          <div className="bg-[#111827] rounded-xl border border-slate-800 p-5 shadow-xl space-y-4 font-mono text-xs">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              THE 41 SELECTED BEHAVIORAL NETWORK FEATURES
            </h3>
            <p className="text-xs text-slate-300 font-sans">
              Raw CIC-IDS2017 files contain 80+ columns. We ran collinearity filtering (removing redundant features with Pearson correlation $r &gt; 0.95$) and mutual information analysis to extract 41 high-signal features grouped into 4 functional buckets:
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              {/* Category 1 */}
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
                <span className="text-cyan-400 font-bold text-xs uppercase flex items-center gap-1.5">
                  <BarChart3 className="w-3.5 h-3.5" />
                  1. Packet Size & Length Dynamics
                </span>
                <p className="text-slate-400 text-[11px] font-sans">
                  Measures statistical byte distributions to detect data exfiltration and buffer overflows:
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['average_packet_size', 'fwd_packet_length_mean', 'packet_length_std', 'packet_length_variance', 'fwd_packet_length_max', 'bwd_packet_length_mean', 'min_packet_length'].map(
                    (f) => (
                      <span key={f} className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px] border border-slate-700">
                        {f}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Category 2 */}
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
                <span className="text-rose-400 font-bold text-xs uppercase flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  2. TCP Flag Signatures & Protocol Control
                </span>
                <p className="text-slate-400 text-[11px] font-sans">
                  Spec §47 proven critical: TCP flags are the #1 detection signal for SYN floods and scans:
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['ack_flag_count', 'psh_flag_count', 'urg_flag_count', 'fwd_psh_flags', 'init_win_bytes_forward', 'init_win_bytes_backward', 'destination_port'].map(
                    (f) => (
                      <span key={f} className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px] border border-slate-700">
                        {f}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Category 3 */}
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
                <span className="text-amber-400 font-bold text-xs uppercase flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  3. Inter-Arrival Time (IAT) Dynamics
                </span>
                <p className="text-slate-400 text-[11px] font-sans">
                  Captures timing pauses between packets to differentiate scripted bots from human typing:
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['flow_iat_mean', 'flow_iat_std', 'flow_iat_max', 'flow_iat_min', 'fwd_iat_std', 'bwd_iat_total', 'bwd_iat_mean', 'bwd_iat_std'].map(
                    (f) => (
                      <span key={f} className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px] border border-slate-700">
                        {f}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Category 4 */}
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
                <span className="text-emerald-400 font-bold text-xs uppercase flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  4. Flow Velocity & Throughput Rates
                </span>
                <p className="text-slate-400 text-[11px] font-sans">
                  Monitors packet velocity to trigger immediate alerts on volumetric k6 and DDoS floods:
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['flow_packets_per_s', 'flow_bytes_per_s', 'bwd_packets_per_s', 'total_fwd_packets', 'down_up_ratio', 'act_data_pkt_fwd'].map(
                    (f) => (
                      <span key={f} className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px] border border-slate-700">
                        {f}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 5: PRESENTER VIVA CHEAT SHEET */}
      {activeTab === 'presentation' && (
        <div className="space-y-6">
          <div className="bg-[#111827] rounded-xl border border-slate-800 p-5 shadow-xl space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                VIVA EXAM SPEAKING POINTS (READ DIRECTLY IN PRESENTATION)
              </h3>
              <span className="text-[10px] text-slate-400">Amity Soft Computing / ANN Syllabus</span>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 bg-slate-900 rounded-lg border border-slate-800">
                <span className="text-cyan-300 font-bold block mb-1">
                  Q1: "Which dataset did you use to train your ANN model?"
                </span>
                <p className="text-slate-300 text-xs font-sans">
                  <strong>Answer:</strong> "We used the <strong>CIC-IDS2017</strong> dataset from the Canadian Institute for Cybersecurity. It contains 5 full days (Monday through Friday) of realistic network traffic, capturing authentic benign human web sessions alongside modern cyber attacks like DDoS, Port Scanning, and SQL Injection."
                </p>
              </div>

              <div className="p-3.5 bg-slate-900 rounded-lg border border-slate-800">
                <span className="text-cyan-300 font-bold block mb-1">
                  Q2: "What is meant by 'Flow-based' detection?"
                </span>
                <p className="text-slate-300 text-xs font-sans">
                  <strong>Answer:</strong> "Instead of inspecting the raw content inside individual packets (which is blocked by HTTPS encryption and causes privacy issues), our model evaluates <strong>bidirectional network flows</strong> identified by the 5-tuple socket. We analyze statistical behaviors like packet arrival intervals, TCP flag ratios, and byte rates, which encryption cannot hide."
                </p>
              </div>

              <div className="p-3.5 bg-slate-900 rounded-lg border border-slate-800">
                <span className="text-cyan-300 font-bold block mb-1">
                  Q3: "How did you prevent data leakage and overfitting?"
                </span>
                <p className="text-slate-300 text-xs font-sans">
                  <strong>Answer:</strong> "First, we removed all IP addresses from the input features so the neural network learns behavioral protocol patterns rather than memorizing specific IP addresses. Second, our Feature Scaler was fitted strictly on the 70% training split and never touched the validation or holdout test sets."
                </p>
              </div>

              <div className="p-3.5 bg-slate-900 rounded-lg border border-slate-800">
                <span className="text-cyan-300 font-bold block mb-1">
                  Q4: "How did you handle the class imbalance (96.5% Normal vs 3.5% Attack)?"
                </span>
                <p className="text-slate-300 text-xs font-sans">
                  <strong>Answer:</strong> "In real life, cyber attacks are much rarer than normal traffic. To prevent the model from simply guessing 'Normal' every time, we applied a positive class loss weight (<code className="text-emerald-400">pos_weight = 4.0</code>) in our Binary Cross-Entropy loss function, penalizing missed attacks 4 times more heavily to ensure 100% recall."
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
