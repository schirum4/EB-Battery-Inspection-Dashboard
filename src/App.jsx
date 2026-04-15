import React, { useMemo, useState } from "react";
import "./App.css";
import { motion } from "framer-motion";
import {
  BatteryCharging,
  AlertTriangle,
  Activity,
  Search,
  Thermometer,
  Zap,
  ShieldCheck,
  ChevronRight,
  Download,
  Play,
  UserPlus,
  LayoutDashboard,
  ClipboardList,
  FileBarChart2,
  Bell,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const trendData = [
  { day: "Mon", health: 93 },
  { day: "Tue", health: 91 },
  { day: "Wed", health: 89 },
  { day: "Thu", health: 94 },
  { day: "Fri", health: 90 },
  { day: "Sat", health: 92 },
  { day: "Sun", health: 95 },
];

const stationData = [
  { station: "S1", queued: 4 },
  { station: "S2", queued: 7 },
  { station: "S3", queued: 3 },
  { station: "S4", queued: 6 },
  { station: "S5", queued: 2 },
];

const inspections = [
  {
    id: "BT-1042",
    vehicle: "Ford E-Transit",
    bay: "Bay 2",
    inspector: "A. Patel",
    health: 94,
    temp: "31°C",
    voltage: "402V",
    status: "Passed",
    priority: "Normal",
  },
  {
    id: "BT-1038",
    vehicle: "Rivian R1T",
    bay: "Bay 4",
    inspector: "J. Kim",
    health: 76,
    temp: "39°C",
    voltage: "389V",
    status: "Review",
    priority: "High",
  },
  {
    id: "BT-1032",
    vehicle: "Tesla Model Y",
    bay: "Bay 1",
    inspector: "L. Garcia",
    health: 88,
    temp: "34°C",
    voltage: "397V",
    status: "In Progress",
    priority: "Normal",
  },
  {
    id: "BT-1029",
    vehicle: "Nissan Leaf",
    bay: "Bay 3",
    inspector: "M. Chen",
    health: 68,
    temp: "42°C",
    voltage: "381V",
    status: "Alert",
    priority: "Critical",
  },
  {
    id: "BT-1023",
    vehicle: "Chevy Bolt",
    bay: "Bay 5",
    inspector: "R. Singh",
    health: 91,
    temp: "30°C",
    voltage: "404V",
    status: "Passed",
    priority: "Normal",
  },
  {
    id: "BT-1017",
    vehicle: "Hyundai Ioniq 5",
    bay: "Bay 6",
    inspector: "S. Davis",
    health: 73,
    temp: "38°C",
    voltage: "386V",
    status: "Review",
    priority: "High",
  },
];

const activityFeed = [
  {
    time: "2 min ago",
    title: "Inspection completed",
    detail: "BT-1042 passed final validation in Bay 2.",
  },
  {
    time: "7 min ago",
    title: "Thermal alert raised",
    detail: "BT-1029 exceeded safe threshold in Bay 3.",
  },
  {
    time: "14 min ago",
    title: "Engineer assigned",
    detail: "J. Kim assigned to review BT-1038.",
  },
  {
    time: "28 min ago",
    title: "Queue updated",
    detail: "Station S2 received 2 new inspection jobs.",
  },
];

function getStatusClass(status) {
  switch (status) {
    case "Passed":
      return "pill status-passed";
    case "Review":
      return "pill status-review";
    case "Alert":
      return "pill status-alert";
    case "In Progress":
      return "pill status-progress";
    default:
      return "pill";
  }
}

function getPriorityClass(priority) {
  switch (priority) {
    case "Normal":
      return "pill priority-normal";
    case "High":
      return "pill priority-high";
    case "Critical":
      return "pill priority-critical";
    default:
      return "pill";
  }
}

function StatCard({ icon: Icon, title, value, subtitle }) {
  return (
    <motion.div
      className="card stat-card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="stat-card-top">
        <div>
          <p className="stat-title">{title}</p>
          <h3 className="stat-value">{value}</h3>
          <p className="stat-subtitle">{subtitle}</p>
        </div>
        <div className="icon-box">
          <Icon size={20} />
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(inspections[1]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [activeSection, setActiveSection] = useState("Dashboard");

  const filteredInspections = useMemo(() => {
    const q = search.toLowerCase().trim();

    return inspections.filter((item) => {
      const matchesSearch =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.vehicle.toLowerCase().includes(q) ||
        item.bay.toLowerCase().includes(q) ||
        item.inspector.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === "All" ? true : item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const avgHealth = Math.round(
    inspections.reduce((sum, item) => sum + item.health, 0) / inspections.length
  );

  const alertCount = inspections.filter((i) => i.status === "Alert").length;
  const reviewCount = inspections.filter((i) => i.status === "Review").length;

  const sections = [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "Inspection Queue", icon: ClipboardList },
    { label: "Reports", icon: FileBarChart2 },
  ];

  const filters = ["All", "Passed", "Review", "Alert"];

  return (
    <div className="page">
      <div className="container">
        <motion.header
          className="hero"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="hero-top-row">
            <div>
              <div className="hero-badge">
                <ShieldCheck size={14} />
                <span>EVident Battery Inspection Platform</span>
              </div>
              <h1>EV Battery Inspection Dashboard</h1>
              <p>
                Monitor battery health, inspection status, alerts, and queue
                activity across test stations with a clean browser-based
                interface.
              </p>
            </div>

            <div className="action-buttons">
              <button className="btn btn-primary">
                <Play size={16} />
                Start Inspection
              </button>
              <button className="btn btn-secondary">
                <Download size={16} />
                Export Report
              </button>
              <button className="btn btn-secondary">
                <UserPlus size={16} />
                Assign Engineer
              </button>
            </div>
          </div>

          <div className="section-tabs">
            {sections.map(({ label, icon: Icon }) => (
              <button
                key={label}
                className={`section-tab ${
                  activeSection === label ? "section-tab-active" : ""
                }`}
                onClick={() => setActiveSection(label)}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        </motion.header>

        <section className="stats-grid">
          <StatCard
            icon={BatteryCharging}
            title="Avg Battery Health"
            value={`${avgHealth}%`}
            subtitle="Across active inspections"
          />
          <StatCard
            icon={AlertTriangle}
            title="Open Alerts"
            value={alertCount}
            subtitle="Needs immediate review"
          />
          <StatCard
            icon={Activity}
            title="Pending Review"
            value={reviewCount}
            subtitle="Awaiting engineering validation"
          />
        </section>

        <section className="top-grid">
          <div className="card card-large">
            <div className="section-row">
              <h2>Battery Health Trend</h2>
              <span className="soft-badge">Last 7 days</span>
            </div>
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" />
                  <YAxis domain={[60, 100]} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="health"
                    stroke="#2563eb"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <div className="section-row">
              <h2>Recent Activity</h2>
              <span className="soft-badge neutral-badge">
                <Bell size={12} />
                Live
              </span>
            </div>

            <div className="activity-list">
              {activityFeed.map((item) => (
                <div key={`${item.time}-${item.title}`} className="activity-item">
                  <div className="activity-dot" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                    <span>{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bottom-grid">
          <div className="card card-large">
            <div className="section-row section-row-stack">
              <div className="queue-top">
                <h2>Inspection Queue</h2>

                <div className="search-wrap">
                  <Search size={16} />
                  <input
                    type="text"
                    placeholder="Search battery, vehicle, bay..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="filter-tabs">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    className={`filter-tab ${
                      statusFilter === filter ? "filter-tab-active" : ""
                    }`}
                    onClick={() => setStatusFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="table-wrap desktop-table">
              <div className="table-header">
                <div>Battery ID</div>
                <div>Vehicle</div>
                <div>Bay</div>
                <div>Status</div>
                <div>Health</div>
                <div>Inspector</div>
                <div></div>
              </div>

              {filteredInspections.map((item) => (
                <button
                  key={item.id}
                  className={`table-row ${
                    selected.id === item.id ? "table-row-selected" : ""
                  }`}
                  onClick={() => setSelected(item)}
                >
                  <div className="strong-cell">{item.id}</div>
                  <div>{item.vehicle}</div>
                  <div>{item.bay}</div>
                  <div>
                    <span className={getStatusClass(item.status)}>{item.status}</span>
                  </div>
                  <div className="strong-cell">{item.health}%</div>
                  <div>{item.inspector}</div>
                  <div>
                    <ChevronRight size={16} color="#94a3b8" />
                  </div>
                </button>
              ))}

              {filteredInspections.length === 0 && (
                <div className="no-results">No inspections match your search.</div>
              )}
            </div>

            <div className="mobile-cards">
              {filteredInspections.map((item) => (
                <button
                  key={item.id}
                  className={`mobile-inspection-card ${
                    selected.id === item.id ? "mobile-inspection-card-selected" : ""
                  }`}
                  onClick={() => setSelected(item)}
                >
                  <div className="mobile-card-top">
                    <div>
                      <p className="mobile-id">{item.id}</p>
                      <p className="mobile-vehicle">{item.vehicle}</p>
                    </div>
                    <ChevronRight size={18} color="#94a3b8" />
                  </div>

                  <div className="mobile-pill-row">
                    <span className={getStatusClass(item.status)}>{item.status}</span>
                    <span className={getPriorityClass(item.priority)}>
                      {item.priority}
                    </span>
                  </div>

                  <div className="mobile-meta-grid">
                    <div>
                      <span className="meta-label">Bay</span>
                      <span className="meta-value">{item.bay}</span>
                    </div>
                    <div>
                      <span className="meta-label">Health</span>
                      <span className="meta-value">{item.health}%</span>
                    </div>
                    <div>
                      <span className="meta-label">Inspector</span>
                      <span className="meta-value">{item.inspector}</span>
                    </div>
                  </div>
                </button>
              ))}

              {filteredInspections.length === 0 && (
                <div className="no-results">No inspections match your search.</div>
              )}
            </div>
          </div>

          <div className="card">
            <div className="section-row">
              <h2>Battery Detail</h2>
              <span className={getStatusClass(selected.status)}>{selected.status}</span>
            </div>

            <div className="detail-panel">
              <div>
                <p className="label">Battery ID</p>
                <h3 className="detail-id">{selected.id}</h3>
              </div>
              <div>
                <p className="label">Vehicle</p>
                <p className="detail-text">{selected.vehicle}</p>
              </div>
            </div>

            <div className="mini-grid">
              <div className="mini-card">
                <p className="label">
                  <BatteryCharging size={14} />
                  Health
                </p>
                <h3>{selected.health}%</h3>
              </div>
              <div className="mini-card">
                <p className="label">
                  <Thermometer size={14} />
                  Temp
                </p>
                <h3>{selected.temp}</h3>
              </div>
              <div className="mini-card">
                <p className="label">
                  <Zap size={14} />
                  Voltage
                </p>
                <h3>{selected.voltage}</h3>
              </div>
            </div>

            <div className="detail-chart-section">
              <h3>Station Queue</h3>
              <div className="bar-chart-wrap">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stationData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="station" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="queued" fill="#2563eb" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="notes-box">
              <h3>Engineer Notes</h3>
              <p>
                Pack shows moderate imbalance under thermal load. Recommend cell
                group review and retest after cooling cycle.
              </p>
              <div className="notes-pill-row">
                <span className={getPriorityClass(selected.priority)}>
                  {selected.priority} Priority
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}