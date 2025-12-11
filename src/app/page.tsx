"use client";

import { useState, useEffect } from "react";
import { apiFetch } from "@/lib/api";

export default function Home() {
  const [audioUrl, setAudioUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [list, setList] = useState<any[]>([]);

  async function submitDummy() {
    setLoading(true);
    try {
      const res = await apiFetch("/transcription", {
        method: "POST",
        body: JSON.stringify({ audioUrl })
      });
      setResult(res);
      fetchList();
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  async function submitAzure() {
    setLoading(true);
    try {
      const res = await apiFetch("/azure-transcription", {
        method: "POST",
        body: JSON.stringify({ audioUrl, language: "en-US" })
      });
      setResult(res);
      fetchList();
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  async function fetchList() {
    const res = await apiFetch("/transcriptions");
    setList(res);
  }

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="p-10 max-w-2xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold">VoiceOwl Transcription UI</h1>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Enter audio URL"
          value={audioUrl}
          onChange={(e) => setAudioUrl(e.target.value)}
          className="w-full p-3 border rounded"
        />

        <div className="flex gap-4">
          <button
            onClick={submitDummy}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Dummy Transcription
          </button>

          <button
            onClick={submitAzure}
            disabled={loading}
            className="px-4 py-2 bg-purple-600 text-white rounded"
          >
            Azure Transcription
          </button>
        </div>
      </div>

      {result && (
        <div className="p-4 border rounded">
          <h2 className="font-bold">Latest Result</h2>
          <pre className="whitespace-pre-wrap text-sm">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}

      <div>
        <h2 className="text-xl font-bold mb-2">Recent Transcriptions (Last 30 days)</h2>
        <div className="space-y-2">
          {list.map((item) => (
            <div key={item._id} className="p-3 border rounded">
              <p><strong>{item.audioUrl}</strong></p>
              <p>Source: {item.source}</p>
              <p className="text-sm">{item.transcription}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
