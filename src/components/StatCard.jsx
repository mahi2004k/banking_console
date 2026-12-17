
function StatCard({ title, value, color, icon }) {
  return (
    <div className="card border-0 shadow-sm h-100">

      <div className="card-body">

        <div className="d-flex justify-content-between align-items-center">

          <div>
            <p className="text-secondary mb-2">
              {title}
            </p>

            <h3 className="fw-bold mb-0">
              {value}
            </h3>
          </div>

          <div
            className={`bg-${color} bg-opacity-10 text-${color} rounded p-3`}
          >
            <span>{icon}</span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default StatCard;
