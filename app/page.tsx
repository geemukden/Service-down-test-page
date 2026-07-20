import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Service unavailable",
  description: "Service unavailable. Please come back later.",
};

export default function Home() {
  return (
    <p>
      Service unavailable.
      <br />
      Please come back later.
    </p>
  );
}
