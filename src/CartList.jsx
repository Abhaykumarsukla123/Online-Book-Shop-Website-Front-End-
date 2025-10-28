
import { useState } from "react";
import { Link } from "react-router-dom";
import { MdDelete } from "react-icons/md";

export default function CartList({ cart }) {
  const [items, setItems] = useState(
    cart.map((item) => ({ ...item, qty: item.qty || 1 }))
  );

  // Remove item
  const removeItem = (index) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  // Update quantity (+ / -)
  const updateQty = (index, delta) => {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  // Calculate totals
  const incomeValue = items.reduce((total, item) => total + item.rs * item.qty, 0);

  return (
    <div className="mx-auto max-w-7xl px-2 lg:px-0">
      <div className="mx-auto max-w-2xl py-8 lg:max-w-7xl">
        <h1 className="text-3xl font-bold tracking-tight text-blue-900 sm:text-4xl text-center underline decoration-black uppercase">
          Shopping Cart
        </h1>

        <form className="mt-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12 xl:gap-x-16">
          {/* Cart Items */}
          <section className="rounded-lg bg-white lg:col-span-8">
            <ul role="list" className="divide-y divide-gray-200">
              {items.map((data, index) => (
                <li className="flex py-6 sm:py-6" key={index}>
                  <div className="flex-shrink-0">
                    <img
                      src={data.imgsrc}
                      alt={data.bname}
                      className="sm:h-38 sm:w-38 h-24 w-24 rounded-md object-contain object-center"
                    />
                  </div>
                  <div className="ml-4 flex flex-1 flex-col justify-between sm:ml-6">
                    <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                      <div>
                        <div className="flex justify-between">
                          <h3 className="text-lg font-bold">{data.bname}</h3>
                          <MdDelete
                            className="h-6 w-6 cursor-pointer text-red-600 hover:text-red-800"
                            onClick={() => removeItem(index)}
                          />
                        </div>

                        <div className="mt-2 px-2 flex items-end">
                          <p className="text-xs pr-2 font-medium text-gray-500 line-through">
                            ₹1500
                          </p>
                          <p className="text-sm font-medium pr-2 text-gray-900">
                            ₹{data.rs}
                          </p>
                          <p className="text-sm font-medium pr-2 text-green-500">
                            5% Off
                          </p>
                        </div>

                        {/* Quantity Controls */}
                        <div className="mt-2 flex items-center space-x-2">
                          <button
                            type="button"
                            className="bg-blue-500 hover:bg-blue-900 text-white font-bold py-1 px-2 rounded"
                            onClick={() => updateQty(index, -1)}
                          >
                            -
                          </button>
                          <p>{data.qty}</p>
                          <button
                            type="button"
                            className="bg-blue-500 hover:bg-blue-900 text-white font-bold py-1 px-2 rounded"
                            onClick={() => updateQty(index, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Price Summary */}
          <section className="mt-16 rounded-md bg-white lg:col-span-4 lg:mt-0 lg:p-0">
            <h2 className="border-b border-gray-200 px-4 py-3 text-lg font-medium text-gray-900 sm:p-4">
              Price Details
            </h2>
            <div>
              <dl className="space-y-1 px-2 py-4">
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-gray-800">
                    Price ({items.length} items)
                  </dt>
                  <dd className="text-sm font-medium text-gray-900">
                    ₹{incomeValue}
                  </dd>
                </div>
                <div className="flex items-center justify-between pt-4">
                  <dt className="text-sm text-gray-800">Discount</dt>
                  <dd className="text-sm font-medium text-green-700">
                    - ₹{(incomeValue * 5) / 100}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-4">
                  <dt className="text-sm text-gray-800">Delivery Charges</dt>
                  <dd className="text-sm font-medium text-green-700">Free</dd>
                </div>
                <div className="flex items-center justify-between border-y border-dashed py-4 ">
                  <dt className="text-base font-medium text-gray-900">
                    Total Amount
                  </dt>
                  <dd className="text-base font-medium text-gray-900">
                    ₹{(incomeValue * 95) / 100}
                  </dd>
                </div>
              </dl>
              <div className="px-2 pb-4 font-medium text-green-700">
                You will save ₹{(incomeValue * 5) / 100} on this order
              </div>

              {/* Buttons */}
              <Link
                to="/Home"
                className="block text-center w-full px-5 py-3 mb-3 font-bold rounded-full border border-black hover:bg-gray-100"
              >
                Back To Home
              </Link>
              <Link
                to="/Pay"
                className="block text-center w-full px-5 py-3 font-bold rounded-full border border-black hover:bg-gray-100"
              >
                Continue
              </Link>
            </div>
          </section>
        </form>
      </div>
    </div>
  );
}
