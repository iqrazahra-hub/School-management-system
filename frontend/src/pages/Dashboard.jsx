
import Sidebar from "../components/Sidebar"

function Dashboard() {

  const cards = [
    {
      title: "Total Users",
      count: 120,
      color: "primary",
      icon: "👥"
    },
    {
      title: "Total Classes",
      count: 15,
      color: "success",
      icon: "📚"
    },
    {
      title: "Total Subjects",
      count: 25,
      color: "warning",
      icon: "📖"
    },
    {
      title: "Total Campuses",
      count: 3,
      color: "danger",
      icon: "🏫"
    }
  ]

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1 bg-light min-vh-100">

        {/* Top Navbar */}
        <nav className="navbar bg-white shadow-sm px-4">
          <h4 className="mb-0">Dashboard</h4>
          <span>Welcome, Admin 👋</span>
        </nav>

        <div className="container-fluid p-4">

          <h3>Overview</h3>
          <p className="text-muted">
            Welcome to your school management dashboard.
          </p>

          {/* Dashboard Cards */}
          <div className="row g-4">

            {cards.map((card, index) => (

              <div className="col-md-6 col-lg-3" key={index}>

                <div className="card shadow-sm border-0">
                  <div className="card-body">

                    <h2>{card.icon}</h2>

                    <h6 className="text-muted">
                      {card.title}
                    </h6>

                    <h3 className={`text-${card.color}`}>
                      {card.count}
                    </h3>

                  </div>
                </div>

              </div>

            ))}

          </div>

          {/* Recent Activity */}
          <div className="card shadow-sm border-0 mt-4">

            <div className="card-body">

              <h5>Recent Activity</h5>

              <p className="text-muted mb-0">
                No recent activities available.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Dashboard
