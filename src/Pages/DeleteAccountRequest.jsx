import axios from "axios";
import React, { useState } from "react";
import { baseUrl } from "../baseUrl";

const DeleteAccountRequest = () => {
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("Default reason");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${baseUrl}user/account/delete-request`, { email, reason });
      console.log("Delete account request submitted:", res);
      alert("Your account deletion request has been submitted, Your account will be deleted soon");
      setEmail("");
        
    } catch (error) {
      console.error("Error submitting delete account request:", error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 text-gray-100 mt-20">
      <h1 className="text-2xl font-bold mb-4 text-white">
        Request Account Deletion
      </h1>

      <p className="mb-8 text-gray-300">
        Enter the email address associated with your NowShowing.ng account. Once
        we receive your request, we will verify it and permanently delete your
        account and associated data within 30 days.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block mb-2 font-medium text-white">
            Email Address
          </label>

          <input
            id="email"
            type="email"
            placeholder="Enter your account email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-700 bg-transparent px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-red-500"
          />
        </div>

        <button
          type="submit"
          className="bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
        >
          Submit Request
        </button>
      </form>
    </div>
  );
};

export default DeleteAccountRequest;
