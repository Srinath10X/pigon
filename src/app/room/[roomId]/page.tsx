"use client";

import { useParams } from "next/navigation";

export default function RoomPage() {
  const params = useParams();
  const roomId = params.roomId as string;

  return (
    <>
      <h1>{roomId}</h1>
    </>
  );
}
