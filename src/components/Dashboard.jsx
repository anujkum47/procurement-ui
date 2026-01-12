import { useEffect, useState, useCallback } from "react";
import { getSummary, getByStatus, getAllPRs, searchPOs } from "../api/prApi";
import PRTable from "./PRTable";
import "./Dashboard.css";

function Dashboard() {
  const [summary, setSummary] = useState({
    total: 0,
    statusSummary: {},
  });

  const [prs, setPRs] = useState([]);
  const [activeFilter, setActiveFilter] = useState("ALL");

  // 🔍 Search state
  const [search, setSearch] = useState({
    vendor: "",
    minCost: "",
    maxCost: "",
    startDate: "",
    endDate: ""
  });

  // Load summary
  const loadSummary = useCallback(async () => {
    try {
      const res = await getSummary();
      setSummary(res.data);
    } catch (error) {
      console.error("Error loading summary", error);
    }
  }, []);

  // Load all PRs
  const loadPRs = useCallback(async () => {
    try {
      const res = await getAllPRs();
      setPRs(res.data);
    } catch (error) {
      console.error("Error loading PRs", error);
    }
  }, []);

  useEffect(() => {
    loadSummary();
    loadPRs();
  }, [loadSummary, loadPRs]);

  // Filter PRs by status
  const filterByStatus = async (status) => {
    setActiveFilter(status);
    try {
      if (status === "ALL") {
        loadPRs();
      } else {
        const res = await getByStatus(status);
        setPRs(res.data);
      }
    } catch (error) {
      console.error("Error filtering PRs", error);
    }
  };

  // Card click
  const handleCardClick = (status) => {
    filterByStatus(status);
  };

  // 🔍 Search handler
  const handleSearch = async () => {
    try {
      const res = await searchPOs(search);
      setPRs(res.data);
      setActiveFilter("SEARCH");
    } catch (error) {
      console.error("Search failed", error);
    }
  };

  return (
    <section className="dashboard-wrapper">
      {/* Header */}
      <div className="dashboard-header">
        <h2>PR Dashboard</h2>
        <p>Monitor and manage purchase requests in real time</p>
      </div>

      {/* Summary Cards */}
      <div className="dashboard-cards">
        <div className="dash-card blue clickable" onClick={() => handleCardClick("ALL")}>
          <span>Total PRs</span>
          <h3>{summary.total || 0}</h3>
        </div>

        <div className="dash-card orange clickable" onClick={() => handleCardClick("PENDING")}>
          <span>Pending PRs</span>
          <h3>{summary.statusSummary?.PENDING || 0}</h3>
        </div>

        <div className="dash-card green clickable" onClick={() => handleCardClick("COMPLETED")}>
          <span>Completed PRs</span>
          <h3>{summary.statusSummary?.COMPLETED || 0}</h3>
        </div>
      </div>

      {/* Status Filters */}
      <div className="dashboard-filters">
        {["ALL", "PENDING", "COMPLETED"].map((status) => (
          <button
            key={status}
            className={activeFilter === status ? "active" : ""}
            onClick={() => filterByStatus(status)}
          >
            {status.charAt(0) + status.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {/* 🔍 Advanced Search */}
      <div className="po-search">
        <input placeholder="Vendor"
          onChange={(e)=>setSearch({...search, vendor:e.target.value})} />

        <input placeholder="Min Cost" type="number"
          onChange={(e)=>setSearch({...search, minCost:e.target.value})} />

        <input placeholder="Max Cost" type="number"
          onChange={(e)=>setSearch({...search, maxCost:e.target.value})} />

        <input type="date"
          onChange={(e)=>setSearch({...search, startDate:e.target.value})} />

        <input type="date"
          onChange={(e)=>setSearch({...search, endDate:e.target.value})} />

        <button onClick={handleSearch}>Search</button>
      </div>

      {/* Table */}
      <div className="dashboard-table">
        <PRTable prs={prs} />
      </div>
    </section>
  );
}

export default Dashboard;
