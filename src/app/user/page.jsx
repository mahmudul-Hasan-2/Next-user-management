import React from "react";

const userPage = async () => {
  const res = await fetch("http://localhost:8000/users");
  const data = await res.json();
  console.log(data);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-4 container mx-auto">
      {data.map((user) => (
        <div key={user.id}>
          <div className="p-5 bg-white/80 text-black backdrop-blur-3xl">
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default userPage;
