import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Nunito_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Emo: Your Emotional AI Companion',
  description: 'Meet Emo, the futuristic AI companion that moves, reacts, and interacts with you in real-time. Experience a living virtual friend with emotional intelligence.',
  keywords: ["AI companion, emotional AI, virtual friend, interactive AI, chatbot, futuristic AI, Emo, real-time interaction, animated AI"],
  openGraph: {
    "title": "Emo: Your Emotional AI Companion",
    "description": "Meet Emo, the futuristic AI companion that moves, reacts, and interacts with you in real-time. Experience a living virtual friend with emotional intelligence.",
    "url": "https://www.emo.ai",
    "siteName": "Emo",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/3d-cartoon-character-practicing-yoga-meditation_23-2151437240.jpg",
        "alt": "Emo AI companion character"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Emo: Your Emotional AI Companion",
    "description": "Meet Emo, the futuristic AI companion that moves, reacts, and interacts with you in real-time. Experience a living virtual friend with emotional intelligence.",
    "images": [
      "http://img.b2bpic.net/free-photo/3d-cartoon-character-practicing-yoga-meditation_23-2151437240.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${nunitoSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
