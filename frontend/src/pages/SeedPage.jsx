// Page component to seed the database (for development/admin use)
import React, { useState, useEffect } from "react";
import { seedDatabase, seedQuestionsToFirestore, seedUsersToFirestore } from "../utils/seedDatabase";
import toast from "react-hot-toast";

export default function SeedPage() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [hasSeeded, setHasSeeded] = useState(false);

  const handleSeedAll = async () => {
    setLoading(true);
    setStatus("Seeding database...");
    
    try {
      await seedDatabase();
      setStatus("✅ Database seeded successfully! Refresh the page to see questions.");
      setHasSeeded(true);
      localStorage.setItem('hasSeeded', 'true');
      toast.success("Database seeded successfully! Refresh to see questions.");
    } catch (error) {
      setStatus(`❌ Error: ${error.message}`);
      toast.error("Failed to seed database");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Auto-seed on page load (only once)
  useEffect(() => {
    const shouldAutoSeed = !localStorage.getItem('hasSeeded');
    if (shouldAutoSeed && !loading) {
      handleSeedAll();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSeedQuestions = async () => {
    setLoading(true);
    setStatus("Seeding questions...");
    
    try {
      await seedQuestionsToFirestore();
      setStatus("✅ Questions seeded successfully!");
      toast.success("Questions seeded successfully!");
    } catch (error) {
      setStatus(`❌ Error: ${error.message}`);
      toast.error("Failed to seed questions");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSeedUsers = async () => {
    setLoading(true);
    setStatus("Seeding users...");
    
    try {
      await seedUsersToFirestore();
      setStatus("✅ Users seeded successfully!");
      toast.success("Users seeded successfully!");
    } catch (error) {
      setStatus(`❌ Error: ${error.message}`);
      toast.error("Failed to seed users");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-askit-text mb-6">Database Seeder</h1>
        
        <div className="space-y-4 mb-6">
          <button
            onClick={handleSeedAll}
            disabled={loading}
            className="w-full px-6 py-3 bg-askit-red text-white rounded-lg font-semibold hover:bg-red-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "Seeding..." : "Seed All (Questions + Users)"}
          </button>
          
          <button
            onClick={handleSeedQuestions}
            disabled={loading}
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "Seeding..." : "Seed Questions Only"}
          </button>
          
          <button
            onClick={handleSeedUsers}
            disabled={loading}
            className="w-full px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "Seeding..." : "Seed Users Only"}
          </button>
        </div>

        {status && (
          <div className={`p-4 rounded-lg ${
            status.includes("✅") 
              ? "bg-green-50 text-green-800 border border-green-200" 
              : status.includes("❌")
              ? "bg-red-50 text-red-800 border border-red-200"
              : "bg-blue-50 text-blue-800 border border-blue-200"
          }`}>
            <p className="font-medium">{status}</p>
          </div>
        )}

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            <strong>Note:</strong> This will add sample data to your Firebase database. 
            Make sure you're connected to the correct Firebase project.
          </p>
        </div>
      </div>
    </div>
  );
}

