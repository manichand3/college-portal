function Profile() {
  return (
    <div className="bg-amber-100 p-6 m-5 rounded-xl">
      {/* Header */}
      <div className="mb-5">
        <h1 className="text-2xl font-semibold mb-1">Profile</h1>
        <p className="text-sm text-slate-700">
          Manage your personal and academic information.
        </p>
      </div>

      {/* Main content: 2 columns on desktop, 1 on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: Student info */}
        <div className="bg-white p-4 rounded-xl shadow flex flex-col items-start gap-2">
          <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold mb-2">
            M
          </div>

          <p className="text-lg font-semibold">Manichand Ravula</p>
          <p className="text-sm text-slate-700">Reg No: 21CSE045</p>
          <p className="text-sm text-slate-700">Branch: CSE</p>
          <p className="text-sm text-slate-700">Year: 3rd Year</p>
          <p className="text-sm text-slate-700">Section: B</p>
        </div>

        {/* Right: Contact details */}
        <div className="bg-white p-4 rounded-xl shadow flex flex-col gap-2">
          <h2 className="text-lg font-semibold mb-2">Contact Details</h2>

          <p className="text-sm text-slate-700">
            Email: <span className="font-medium">manichand@example.com</span>
          </p>
          <p className="text-sm text-slate-700">
            Phone: <span className="font-medium">9876543210</span>
          </p>
          <p className="text-sm text-slate-700">
            Address: <span className="font-medium">Warangal, Telangana</span>
          </p>

          <button className="mt-4 inline-flex items-center px-4 py-2 rounded-full bg-blue-600 text-white text-sm font-medium">
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
