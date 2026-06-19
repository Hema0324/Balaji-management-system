const Navbar = () => {
  return (
    <div className="bg-white rounded-3xl shadow-sm px-8 py-5 flex items-center justify-between">

      <div>
        <h2 className="text-2xl font-bold text-[#181818]">
          Dashboard
        </h2>

        <p className="text-gray-500 text-sm mt-1">
          Welcome back, Admin
        </p>
      </div>

      <div className="flex items-center gap-4">

        <div className="text-right">
          <h3 className="font-semibold">
            Admin
          </h3>

          <p className="text-sm text-gray-500">
            Balaji & Co
          </p>
        </div>

        <div className="w-12 h-12 rounded-full bg-yellow-500 flex items-center justify-center font-bold text-black">
          A
        </div>

      </div>

    </div>
  );
};

export default Navbar;