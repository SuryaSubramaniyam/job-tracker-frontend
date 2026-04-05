import ApplicationForm from "../components/ApplicationForm";
import ApplicationList from "../components/ApplicationList";
import Stats from "../components/Stats";
import Charts from "../components/Charts";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* NAVBAR */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 shadow-lg text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* LEFT: LOGO */}
          <h1 className="text-5xl font-bold tracking-wide">Job Tracker</h1>

          {/* RIGHT: SEARCH + PROFILE */}
          <div className="flex items-center gap-4">
            {/* 🔍 SEARCH BOX */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 rounded-lg bg-white/20 placeholder-white text-white outline-none focus:ring-2 focus:ring-white backdrop-blur-md"
              />

              {/* ICON */}
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white">
                🔍
              </span>
            </div>

            {/* 👤 PROFILE IMAGE */}
            <img
              src="https://plus.unsplash.com/premium_photo-1674389991673-fe25584fb7a4?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8cHJvZmVzc2lvbmFsJTIwbWFufGVufDB8fDB8fHww"
              alt="profile"
              className="w-10 h-10 rounded-full border-2 border-white hover:scale-105 transition cursor-pointer"
            />
          </div>
        </div>

        {/* NAV BUTTONS */}
        <div className="flex flex-wrap gap-3 mt-4">
          <button className="px-4 py-2 rounded-lg bg-white/20 hover:bg-white hover:text-purple-600 transition duration-300">
            Home
          </button>

          <button className="px-4 py-2 rounded-lg bg-white/20 hover:bg-white hover:text-purple-600 transition duration-300">
            Applications
          </button>

          <button className="px-4 py-2 rounded-lg bg-white/20 hover:bg-white hover:text-purple-600 transition duration-300">
            Analytics
          </button>
        </div>
      </div>
      {/* CONTENT */}
      <div className="p-4 md:p-8 -mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* LEFT */}
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-purple-200 transition">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              Dashboard
            </h2>

            <Stats />
            <Charts />
            <ApplicationForm fetchApplications={() => {}} />
          </div>

          {/* RIGHT */}
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-purple-200 transition">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">
              Applications
            </h2>

            <ApplicationList />
          </div>
        </div>
      </div>
      {/* FOOTER */}
      <footer className="mt-10 bg-white/70 backdrop-blur-md border-t border-gray-200 py-4 text-center">
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} Job Tracker. All rights reserved.
        </p>

        <p className="text-gray-500 text-xs mt-1">Built with ❤️ by Surya S</p>
      </footer>
    </div>
  );
}

export default App;
