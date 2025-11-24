import React, { useEffect, useState } from "react";
import { getAllLinks, deleteLink } from "../api";

interface LinkData {
  _id: string;
  url: string;
  code: string;
  clicks: number;
  createdAt: string;
}

const LinksList: React.FC = () => {
  const [links, setLinks] = useState<LinkData[]>([]);

  const fetchLinks = async () => {
    const data = await getAllLinks();
    setLinks(data);
    console.log("Fetched Links:", data);
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  const handleDelete = async (code: string) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this link?");
    if (!confirmDelete) return;

    try {
      await deleteLink(code);
      setLinks((prev) => prev.filter((l) => l.code !== code));
      alert("Link deleted successfully!");
    } catch (error) {
      alert("Error deleting link");
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">All Links</h1>

      <div className="bg-white p-6 rounded-lg shadow">
        <table className="w-full text-left border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Short URL</th>
              <th className="p-2">Long URL</th>
              <th className="p-2">Clicks</th>
              <th className="p-2">Date</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {links.map((link) => (
              <tr key={link._id} className="border-t">
                <td className="p-2 text-blue-600 underline">
                  <a
                    href={`http://localhost:5000/${link.code}`}
                    target="_blank"
                  >
                    {window.location.origin}/{link.code}
                  </a>
                </td>

                <td className="p-2 break-all">{link.url}</td>

                <td className="p-2">{link.clicks}</td>

                <td className="p-2">
                  {new Date(link.createdAt).toLocaleDateString()}
                </td>

                <td className="p-2">
                  <button
                    onClick={() => handleDelete(link.code)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {links.length === 0 && (
          <p className="text-gray-500 text-center mt-4">No links found.</p>
        )}
      </div>
    </div>
  );
};

export default LinksList;
