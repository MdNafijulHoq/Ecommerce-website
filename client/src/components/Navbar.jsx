import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import AuthStore from "../hooks/useAuthStore";
import {
  Ellipsis,
  Heart,
  LogOut,
  Search,
  UserPen,
} from "lucide-react";
import ProductStore from "../hooks/useProductStore";
import CartStore from "../hooks/useCartStore";
import WishStore from "../hooks/useWishStore";

const Navbar = () => {
  const navigate = useNavigate();

  const { SearchKeyword, setSearchKeyword } = ProductStore();
  const { CartItems, CartitemCount, getAddedCartItems } = CartStore();
  const { WishItems, WishitemCount, getAddedWishItems } = WishStore();

  useEffect(() => {
    (async () => {
      await getAddedCartItems();
      await getAddedWishItems();
    })();
  }, [getAddedCartItems, getAddedWishItems]);

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { AuthUser, logOut } = AuthStore();

  const handleLogOut = async () => {
    await logOut();
  };

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
  const closeMenus = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  const navLinks = [
    { url: "/", path: "Home" },
    { url: "/allproducts", path: "Products" },
    { url: "/orders", path: "Orders" },
  ];

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative z-50">
      {/* Logo */}
      <Link
        to="/"
        className="text-2xl font-bold bg-gradient-to-r from-orange-700 via-blue-500 to-green-400 text-transparent bg-clip-text animate-gradient"
      >
        UrbanNest
      </Link>

      {/* Desktop Nav */}
      <div className="hidden sm:flex items-center gap-8">
        {navLinks.map((nav, index) => (
          <NavLink
            key={index}
            to={nav.url}
            className={({ isActive }) =>
              isActive
                ? "text-blue-800 font-semibold text-lg"
                : "text-lg text-gray-700 hover:text-blue-600"
            }
          >
            {nav.path}
          </NavLink>
        ))}

        {/* Search Bar */}
        <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
          <input
            value={SearchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && SearchKeyword.trim().length > 0) {
                navigate(`/by-keyword/${SearchKeyword}`);
              }
            }}
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            type="text"
            placeholder="Search products"
          />
          <Link
            to={SearchKeyword.length > 0 ? `/by-keyword/${SearchKeyword}` : "/"}
          >
            <Search className="animate-bounce" />
          </Link>
        </div>

        {/* Cart Icon */}
        {AuthUser && (
          <Link to="/CartList">
            <div className="relative cursor-pointer">
              <svg
                width="18"
                height="18"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0"
                  stroke="#615fff"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <button className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-[18px] h-[18px] rounded-full">
                {CartItems && CartitemCount > 0 ? CartitemCount : 0}
              </button>
            </div>
          </Link>
        )}

        {/* Wishlist Icon */}
        {AuthUser && (
          <Link to="/wishList">
            <div className="relative cursor-pointer">
              <Heart className="text-indigo-500" size={21} />
              <button className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-[18px] h-[18px] rounded-full">
                {WishItems && WishitemCount > 0 ? WishitemCount : 0}
              </button>
            </div>
          </Link>
        )}

        {/* Auth Dropdown */}
        <div className="relative">
          {AuthUser ? (
            <>
              <Ellipsis
                className="cursor-pointer size-8 text-gray-700 hover:text-indigo-600 transition"
                onClick={toggleDropdown}
              />
              {dropdownOpen && (
                <div className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-xl z-50 text-sm border border-gray-100">
                  <div className="flex items-center gap-3 px-5 py-4">
                    <img
                      className="w-12 h-12 rounded-full object-cover"
                      src={
                        AuthUser?.profilePic ||
                        "https://images.pexels.com/photos/33246844/pexels-photo-33246844.jpeg"
                      }
                      alt="user"
                    />
                    <div className="text-sm">
                      <h3 className="font-semibold text-gray-800">
                        {AuthUser?.name}
                      </h3>
                      <p className="text-gray-500 text-xs truncate">
                        {AuthUser?.email}
                      </p>
                    </div>
                  </div>
                  <hr className="border-t border-gray-200" />
                  <ul className="py-2">
                    <Link to="/profile">
                      <li className="px-5 py-2.5 hover:bg-indigo-800 hover:text-white font-semibold cursor-pointer rounded flex items-center gap-x-2">
                        <UserPen size={20} />
                        <span>Profile</span>
                      </li>
                    </Link>
                    <li
                      onClick={handleLogOut}
                      className="px-5 py-2.5 text-red-500 hover:bg-red-50 hover:text-red-600 cursor-pointer font-semibold rounded flex items-center gap-x-2"
                    >
                      <LogOut size={20} />
                      <span> Logout</span>
                    </li>
                  </ul>
                </div>
              )}
            </>
          ) : (
            <Link to="/signin">
              <button className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full">
                Login
              </button>
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Nav */}
      <div className="flex items-center sm:hidden gap-x-4">
        <div className="relative">
          {AuthUser ? (
            <>
              <Ellipsis
                className="cursor-pointer size-8 text-gray-700 hover:text-indigo-600 transition"
                onClick={toggleDropdown}
              />
              {dropdownOpen && (
                <div className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-xl z-50 text-sm border border-gray-100">
                  <div className="flex items-center gap-3 px-5 py-4">
                    <img
                      className="w-12 h-12 rounded-full object-cover"
                      src={
                        AuthUser?.profilePic ||
                        "https://images.pexels.com/photos/33246844/pexels-photo-33246844.jpeg"
                      }
                      alt="user"
                    />
                    <div className="text-sm">
                      <h3 className="font-semibold text-gray-800">
                        Md Nafijul Hoq
                      </h3>
                      <p className="text-gray-500 text-xs truncate">
                        nafijul@example.com
                      </p>
                    </div>
                  </div>
                  <hr className="border-t border-gray-200" />
                  <ul className="py-2">
                    <li className="px-5 py-2.5 hover:bg-indigo-800 hover:text-white font-semibold cursor-pointer rounded flex items-center gap-x-2">
                      <UserPen size={20} />
                      <span>Profile</span>
                    </li>
                    <li
                      onClick={handleLogOut}
                      className="px-5 py-2.5 text-red-500 hover:bg-red-50 hover:text-red-600 cursor-pointer font-semibold rounded flex items-center gap-x-2"
                    >
                      <LogOut size={20} />
                      <span> Logout</span>
                    </li>
                  </ul>
                </div>
              )}
            </>
          ) : (
            <Link to="/signin">
              <button className="px-5 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full text-sm">
                Login
              </button>
            </Link>
          )}
        </div>
        <button
          onClick={() => {
            setMenuOpen(!menuOpen);
            setDropdownOpen(false);
          }}
          aria-label="Toggle Menu"
        >
          <svg
            width="21"
            height="15"
            viewBox="0 0 21 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="21" height="1.5" rx=".75" fill="#426287" />
            <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
            <rect
              x="6"
              y="13"
              width="15"
              height="1.5"
              rx=".75"
              fill="#426287"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu Content */}
      <div
        className={`${
          menuOpen ? "flex" : "hidden"
        } absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden z-40`}
      >
        {navLinks.map((nav, index) => (
          <NavLink
            key={index}
            to={nav.url}
            onClick={closeMenus}
            className={({ isActive }) =>
              isActive ? "text-blue-800 font-semibold" : "text-gray-700"
            }
          >
            {nav.path}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
