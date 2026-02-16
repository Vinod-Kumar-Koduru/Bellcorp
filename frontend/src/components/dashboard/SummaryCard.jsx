import formatCurrency from "../../utils/formatCurrency";

const SummaryCard = ({ title, value, color = "indigo" }) => {
  return (
    <div
      className="card summary-card"
      style={{ position: "relative", overflow: "hidden", minWidth: 220 }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 6,
          height: "100%",
          background: "#bfa77a",
          opacity: 0.7,
          borderRadius: 4,
        }}
      ></div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <h3
            style={{
              fontSize: 13,
              fontWeight: 600,
              textTransform: "uppercase",
              color: "#7c6f57",
              marginBottom: 8,
            }}
          >
            {title}
          </h3>
          <p
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "#2b2b2b",
              margin: 0,
            }}
          >
            {formatCurrency(value)}
          </p>
        </div>
        <div
          style={{
            padding: 8,
            background: "#f7f5f3",
            color: "#bfa77a",
            borderRadius: 8,
            opacity: 0.8,
          }}
        >
          <svg
            style={{ width: 28, height: 28 }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
