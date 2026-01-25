"use client";

import { api } from "@/lib/eden";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

function generateRandomUsername() {
  const nouns = ["Lion", "Eagle", "Shark", "Tiger", "Wolf"];
  const adjectives = ["Swift", "Clever", "Brave", "Mighty", "Wise"];

  const randomUserName =
    nouns[Math.floor(Math.random() * nouns.length)] +
    adjectives[Math.floor(Math.random() * adjectives.length)] +
    crypto.randomUUID().slice(0, 5);

  return randomUserName;
}

export default function Home() {
  const [username, setUsername] = useState<string>("");

  const router = useRouter();

  useEffect(() => {
    async function fetchUserName() {
      const username = localStorage.getItem("pigon-username");

      if (username) {
        setUsername(localStorage.getItem("pigon-username") || "");
        return;
      }

      const newUsername = generateRandomUsername();
      localStorage.setItem("pigon-username", newUsername);
      setUsername(newUsername);
    }

    fetchUserName();
  }, []);

  const { mutate: createRoom } = useMutation({
    mutationFn: async function () {
      const response = await api.room.create.post();

      if (response.status == 200) {
        router.push(`/room/${response.data?.roomId}`);
      }
    },
  });

  return (
    <>
      <main className="min-h-screen flex flex-col items-center justify-center">
        <div className="min-w-md space-y-8">
          <div className="border border-gray-800 bg-gray-900/60 p-6">
            <div className="space-y-5">
              <div className="space-y-3">
                <label htmlFor="user" className="block">
                  Your username
                </label>
                <input
                  id="user"
                  type="text"
                  value={username}
                  className="bg-gray-800 p-2 w-full outline-none border border-gray-700 text-gray-300/90"
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => createRoom()}
                  className="bg-blue-100 text-black p-2.5 w-full hover:cursor-pointer active:scale-[0.99] transition-all font-bold tracking-tight"
                >
                  CREATE A CHAT ROOM
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
