import React, { useState } from "react";
import { createShortLink } from "../api";

interface ApiResponse {
  shortCode: string;
  longUrl: string;
  shortUrl: string;
}

const CreateLink: React.FC = () => {
  const [longUrl, setLongUrl] = useState<string>("");
  const [customCode, setCustomCode] = useState<string>("");
  const [result, setResult] = useState<ApiResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [sucessMsg,setSucessMsg]=useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await createShortLink(longUrl, customCode);
      setResult(response);
      setSucessMsg(response.message);
    } catch (error: any) {
      setErrorMsg(error.response?.data?.message || "Something went wrong");
    }
  };

 return (
  <div className="flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-100 p-4">

    <div className="w-full bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-gray-200">

      <h1 className="text-3xl font-extrabold text-center text-blue-700 mb-6">
        Create Short Link
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        
        <div>
          <label className="block mb-1 text-sm font-semibold text-gray-700">
            Long URL
          </label>
          <input
            type="text"
            placeholder="Enter long URL"
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition"
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-semibold text-gray-700">
            Custom Code (optional)
          </label>
          <input
            type="text"
            placeholder="Enter custom code"
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-purple-400 outline-none transition"
            value={customCode}
            onChange={(e) => setCustomCode(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2.5 rounded-lg font-semibold text-lg shadow-md hover:opacity-90 transition"
        >
          Generate Short Link
        </button>
      </form>

      {errorMsg && (
        <p className="text-red-500 mt-3 text-center text-sm">{errorMsg}</p>
      )}

      {result && (
        <div className="mt-5 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm font-semibold text-gray-700 mb-1"> {sucessMsg}</p>
        </div>
      )}
      
    </div>
  </div>
);
};
export default CreateLink;
