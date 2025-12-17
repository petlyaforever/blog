import { Geist, Geist_Mono } from "next/font/google";
import { GetStaticProps } from "next";
import contentfulModule from "@/contentful";
import { createClient } from "contentful";
const client = contentfulModule as ReturnType<typeof createClient>;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home({main}: {main: any}) {
  console.log(main);
  return (
    <div
      className={`${geistSans.className} ${geistMono.className} flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black`}
    >      
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-4xl font-bold">{main.fields.title}</h1>
      </main>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const main = await client.getEntries({
    content_type: "main",
    limit: 1,
  });

  const [homePage] = main.items;

  return {
    props: {
      title: "My Blog",
      main: homePage,
    },
  };
};