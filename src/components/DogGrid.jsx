import React, { useEffect, useState } from "react";

const DogGrid = ({ showLogout }) => {
  const [dogs, setDogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDogs = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch("http://localhost:8080/api/pets/getAll", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      setDogs(data);
    } catch (err) {
      setDogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDogs();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-blue-600 text-xl font-semibold animate-pulse">
          Loading dogs...
        </div>
      </div>
    );
  }

  return (
    <div
      className={`p-4 mt-16 ${
        showLogout ? "filter blur-sm pointer-events-none select-none" : ""
      }`}
    >
      <h2 className="text-3xl font-extrabold mb-6 text-center text-gray-800 bg-gradient-to-r from-sky-50 via-sky-200 to-sky-100 px-6 py-2 rounded-full shadow-md">
        🐶✨ Find Your <span className="text-pink-600">Perfect</span> Dog! 🐾🐕
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 bg-sky-50 p-2 rounded-xl">
        {dogs.map((dog) => (
          <div
            key={dog.id}
            className="bg-gray-100 rounded-xl shadow-lg overflow-hidden flex flex-col"
          >
            <img
              src={dog.photoUrl}
              alt={dog.name}
              className="w-full h-48 object-cover"
              loading="lazy"
            />
            <div className="p-4 flex-1 flex flex-col">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {dog.name}
              </h3>
              <p className="text-gray-600 mb-1">
                <span className="font-medium">Breed:</span> {dog.breed}
              </p>
              <p className="text-gray-600 mb-1">
                <span className="font-medium">Age:</span> {dog.age}
              </p>
              <p className="text-gray-600 mb-1">
                <span className="font-medium">Gender:</span> {dog.gender}
              </p>
              <p className="text-gray-600 mb-1">
                <span className="font-medium">Adopted:</span>{" "}
                {dog.isAdopted ? "Yes" : "No"}
              </p>
              <p className="text-gray-500 mt-2">{dog.description}</p>
              <div className="mt-auto pt-4">
                <span className="text-xs text-gray-400">ID: {dog.id}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DogGrid;
