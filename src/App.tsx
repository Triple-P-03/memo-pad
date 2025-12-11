import { useState, useEffect } from "react";
import "./App.css";

// Define a Memo type
type Memo = {
  _id: string;
  name: string;
  message: string;
  createdAt: string;
};

function App() {
  const [name, setName] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [memos, setMemos] = useState<Memo[]>([]);

  // Fetch memos from backend
  const fetchMemos = async () => {
    try {
      const res = await fetch("https://memo-back-lul3.onrender.com/memos");
      const data: Memo[] = await res.json();
      setMemos(data);
    } catch (err) {
      console.error("Error fetching memos:", err);
    }
  };

  // Submit memo to backend
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await fetch("https://memo-back-lul3.onrender.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message }),
      });
      setName("");
      setMessage("");
      fetchMemos(); // refresh list after submit
    } catch (err) {
      console.error("Error submitting memo:", err);
    }
  };

  // Load memos on mount
  useEffect(() => {
    fetchMemos();
  }, []);

  return (
    <>
      <div className="flex justify-center text-amber-700 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold border-b-4 pb-10">
        Memo pad
      </div>

      <div className="flex justify-center">
        <div>
          <img src="side.png" alt="side image for fun" width={600} />
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col mt-50 ml-3 gap-6 sm:gap-10 md:gap-16 w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl mx-auto p-6 shadow-lg rounded-lg text-2xl text-white"
        >
          <div>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setName(e.target.value)
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-3 focus:ring-amber-600"
            />
          </div>
          <div>
            <textarea
              name="message"
              id="message"
              placeholder="Enter your message"
              value={message}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                setMessage(e.target.value)
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-600 h-32 resize-none"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-amber-600 text-white font-semibold py-2 rounded-md hover:bg-indigo-600 transition-colors"
          >
            SEND
          </button>
        </form>
      </div>

      {/* Display memos */}
      <div className="max-w-2xl mx-auto mt-10 p-6">
        <h2 className="text-3xl font-bold mb-4 text-amber-700">Saved Memos</h2>
        <ul className="space-y-4">
          {memos.map((memo: Memo) => (
            <li
              key={memo._id}
              className="p-4 border rounded-md shadow-sm bg-amber-200 text-black"
            >
              <p className="font-semibold">{memo.name}</p>
              <p>{memo.message}</p>
              <p className="text-sm text-gray-500">
                {new Date(memo.createdAt).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;