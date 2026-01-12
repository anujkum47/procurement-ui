import VendorList from "./components/VendorList";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      
      {/* Header */}
      <header className="app-header">
        <h1>Smart Procurement & Vendor Management System</h1>
        <p>
          React frontend integrated with Spring Boot backend
        </p>
      </header>

      {/* Main Content */}
      <main className="app-content">
        
        {/* PR Dashboard */}
        <section>
          <Dashboard />
        </section>

        <hr />

        {/* Vendor Management */}
        <section>
          <h2>Vendor Management</h2>
          <VendorList />
        </section>

      </main>

      {/* Footer */}
      <footer className="app-footer">
        © 2026 Smart Procurement System | Powered by React & Spring Boot
      </footer>

    </div>
  );
}

export default App;
