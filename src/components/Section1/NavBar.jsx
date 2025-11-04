import React from "react";

const NavBar = ({ logout }) => {
  return (
    <div className="flex items-center justify-between py-6 px-15">
      <h3 className="bg-black text-white px-6 py-2 rounded-full">
        TARGET AUDIENCE
      </h3>
      <div className="flex gap-20">
        <button
          className="px-10 py-2 rounded-full bg-gray-900 cursor-pointer text-white font-bold"
          type="submit"
          // onClick={() => logout((prev) => !prev)}
          onClick={() => logout(false)}
        >
          LOGOUT
        </button>
        <h3 className="bg-gray-200 px-6 py-2 rounded-full tracking-wider text-sm">
          DIFITAL BANKING PALTFORM
        </h3>
      </div>
    </div>
  );
};

export default NavBar;
