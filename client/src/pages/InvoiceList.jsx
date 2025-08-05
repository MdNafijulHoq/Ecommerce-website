import { useEffect } from "react";
import CartStore from "../hooks/useCartStore";
import { Link } from "react-router";

const InvoiceList = () => {
  const { InvoiceList, InvoiceListRequest } = CartStore();

  useEffect(() => {
    (async () => {
      await InvoiceListRequest();
    })();
  }, [InvoiceListRequest]);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Your Invoices</h1>
        <p className="mt-2 text-gray-600">View and manage your order history</p>
      </div>

      {/* Invoice Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
        {InvoiceList?.map((item, i) => (
          <div
            key={i}
            className="relative bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 overflow-hidden"
          >
            {/* Glossy accent bar */}
            <div className="absolute top-0 left-0 h-full w-1.5 bg-gradient-to-b from-indigo-400 to-purple-500"></div>

            <div className="p-6 flex flex-col sm:flex-row justify-between gap-6">
              {/* Invoice Details (Left Side) */}
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-lg font-semibold text-gray-900">
                    #{item["tran_id"]}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      item["payment_status"] === "Paid"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {item["payment_status"]}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Customer</p>
                    <p className="font-medium text-gray-800">
                      {item["cus_details"]}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Shipping</p>
                    <p className="font-medium text-gray-800">
                      {item["ship_details"]}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <div className="flex items-center gap-1.5">
                    <div
                      className={`w-2.5 h-2.5 rounded-full ${
                        item["delivery_status"] === "Delivered"
                          ? "bg-emerald-500"
                          : item["delivery_status"] === "Processing"
                          ? "bg-blue-500"
                          : "bg-amber-500"
                      }`}
                    ></div>
                    <span className="text-sm text-gray-600">
                      {item["delivery_status"]}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button (Right Side) */}
              <div className="flex sm:flex-col justify-between sm:justify-center gap-3">
                <Link
                  to={`/invoice/${item["_id"]}`}
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    ></path>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    ></path>
                  </svg>
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {InvoiceList?.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <svg
              className="w-10 h-10 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              ></path>
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900">No invoices yet</h3>
          <p className="mt-1 text-gray-500">
            Your order history will appear here once you make purchases
          </p>
          <div className="mt-6">
            <Link
              to="/allproducts"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoiceList;
