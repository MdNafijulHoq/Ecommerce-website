import React, { useEffect } from "react";
import { useParams } from "react-router";
import CartStore from "../../hooks/useCartStore";

const InvoiceDetails = () => {
  const { id } = useParams();
  let { InvoiceDetails, InvoiceDetailsRequest } = CartStore();

  useEffect(() => {
    (async () => {
      await InvoiceDetailsRequest(id);
    })();
  }, [id, InvoiceDetailsRequest]);
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Items</h2>

          <div className="space-y-4">
            {InvoiceDetails?.map((item, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors duration-200"
              >
                {/* Product Image */}
                <div className="flex-shrink-0">
                  <img
                    className="rounded-lg w-20 h-20 object-cover border border-gray-200"
                    src={item.product.image}
                    alt={item.product.title}
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-gray-800 truncate">
                    {item.product.title}
                  </h3>

                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <span className="font-medium">Price:</span>
                      <span>${item.price}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <span className="font-medium">Total:</span>
                      <span className="text-indigo-600 font-semibold">
                        ${(item.price * parseInt(item.qty)).toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <span className="font-medium">Qty:</span>
                      <span>{item.qty}</span>
                    </div>

                    {item.size && (
                      <div className="flex items-center gap-1">
                        <span className="font-medium">Size:</span>
                        <span className="px-2 py-0.5 bg-gray-100 rounded-full text-xs">
                          {item.size}
                        </span>
                      </div>
                    )}

                    {item.color && (
                      <div className="flex items-center gap-1">
                        <span className="font-medium">Color:</span>
                        <span
                          className="w-4 h-4 rounded-full border border-gray-200"
                          style={{ backgroundColor: item.color }}
                          title={item.color}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceDetails;
