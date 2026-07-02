import React from "react";
import { Link } from "react-router-dom";

const DeleteAccountPage = () => {
  return (
    <div className="max-w-3xl mx-auto p-6 text-gray-100 mt-20">
      <h1 className="text-2xl font-bold mb-4 text-white">
        Delete Your NowShowing.ng Account
      </h1>

      <p className="mb-4">
        If you would like to permanently delete your NowShowing.ng account and
        all associated personal data, you can submit a deletion request using
        the form below.
      </p>

      <p className="mb-4">
        Once your request has been received and verified, your account and all
        associated personal data will be permanently deleted within{" "}
        <strong>30 days</strong>. This action cannot be undone.
      </p>

      <h2 className="text-xl font-semibold text-white mb-3">
        Information We Delete
      </h2>

      <ul className="list-disc list-inside space-y-2 mb-6">
        <li>Your profile information</li>
        <li>Your account details</li>
        <li>Saved preferences</li>
        <li>Uploaded content associated with your account</li>
      </ul>

      <h2 className="text-xl font-semibold text-white mb-3">Need Help?</h2>

      <p>
        If you have any questions regarding account deletion, please contact us
        at{" "}
        <a
          href="mailto:support@nowshowing.ng"
          className="text-blue-400 underline hover:text-blue-300"
        >
          support@nowshowing.ng
        </a>
        .
      </p>
      <div className="mt-8">
        <Link
          to="/privacy/delete-account-request"
          className="inline-flex items-center bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700 transition-colors"
        >
          Request Account Deletion
        </Link>
      </div>
    </div>
  );
};

export default DeleteAccountPage;
