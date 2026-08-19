import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Counter Application
      </h1>

      <div className="bg-gray-100 rounded-xl py-6 mb-6">
        <h2 className="text-4xl font-bold text-blue-600">
          Count: {count}
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={increment}
          className="bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2 rounded-lg transition duration-300 shadow-md"
        >
          Increment
        </button>

        <button
          onClick={decrement}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-2 rounded-lg transition duration-300 shadow-md"
        >
          Decrement
        </button>

        <button
          onClick={reset}
          className="bg-gray-600 hover:bg-gray-700 text-white font-semibold px-5 py-2 rounded-lg transition duration-300 shadow-md"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;
