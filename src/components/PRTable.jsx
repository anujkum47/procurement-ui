function PRTable({ prs }) {

  if (!prs || prs.length === 0) {
    return (
      <div style={{ padding: "20px", textAlign: "center", color: "#6b7280" }}>
        No Purchase Requests found.
      </div>
    );
  }

  return (
    <table className="pr-table">
      <thead>
        <tr>
          <th>PR Number</th>
          <th>Department</th>
          <th>Requested By</th>
          <th>Date</th>
          <th>Status</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        {prs.map((pr) => (
          <tr key={pr.id}>
            <td>{pr.prNumber}</td>
            <td>{pr.department}</td>
            <td>{pr.requestedBy}</td>
            <td>{pr.prDate}</td>
            <td>
              <span className={`status ${pr.status.toLowerCase()}`}>
                {pr.status}
              </span>
            </td>
            <td>₹ {pr.amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PRTable;
