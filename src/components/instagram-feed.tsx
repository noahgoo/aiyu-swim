"use client";

import { useEffect, useState } from "react";

interface InstagramPost {
  id: string;
  permalink: string;
  caption?: string;
}

// For demo purposes, these are example Instagram post URLs
// In a real implementation, you'd fetch these from Instagram's API or update them manually
const DEMO_POSTS = [
  "https://www.instagram.com/p/C0ABC123DEF/", // Replace with actual @aiyuswim post URLs
  "https://www.instagram.com/p/C0GHI456JKL/",
  "https://www.instagram.com/p/C0MNO789PQR/",
  "https://www.instagram.com/p/C0STU012VWX/",
];

export default function InstagramFeed() {
  const [posts, setPosts] = useState<string[]>([]);

  useEffect(() => {
    // For now, use demo posts. In production, you'd fetch from Instagram API
    setPosts(DEMO_POSTS);
  }, []);

  const getEmbedUrl = (postUrl: string) => {
    // Convert Instagram post URL to embed URL
    return `${postUrl}embed/`;
  };

  if (posts.length === 0) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="aspect-square bg-gradient-to-br from-pink-200 to-pink-300 rounded-lg overflow-hidden animate-pulse"
          >
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-pink-600 text-center">
                <div className="w-12 h-12 bg-pink-400 rounded-full mx-auto mb-2 animate-pulse" />
                <div className="h-4 w-16 bg-pink-400 rounded mx-auto animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {posts.slice(0, 4).map((postUrl, index) => (
        <div
          key={index}
          className="aspect-square bg-white rounded-lg overflow-hidden shadow-lg"
        >
          <iframe
            src={getEmbedUrl(postUrl)}
            width="100%"
            height="100%"
            frameBorder="0"
            scrolling="no"
            allowTransparency={true}
            className="border-0"
            title={`Instagram post ${index + 1}`}
          />
        </div>
      ))}
    </div>
  );
}
