"use client";

import { useState } from "react";

// Клієнтська компонента: отримує дані від серверної компоненти через props
function Counter({ usersCount }) {
  const [count, setCount] = useState(0);

  return (
    <div className="space-y-4">
      <p className="text-xl">There are {usersCount} users</p>
      <button
        className="bg-accent-500 px-6 py-3 text-primary-800 font-semibold"
        onClick={() => setCount((c) => c + 1)}
      >
        Clicked: {count}
      </button>
    </div>
  );
}

export default Counter;
