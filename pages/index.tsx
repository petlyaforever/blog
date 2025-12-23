import { Geist, Geist_Mono } from "next/font/google";
import { GetStaticProps } from "next";
import Link from "next/link";
import contentfulModule, { IArticle } from "@/contentful";
import { createClient } from "contentful";
import { IMain, IMainFields, IArticleFields } from "../contentful.d";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
const client = contentfulModule as ReturnType<typeof createClient>;


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home({main, articles}: {main: IMain, articles: IArticle[]}) {
  const fields = main.fields as IMainFields;
  
  // Get background image URL and ensure it has https protocol
  const backgroundUrl = fields?.background?.fields?.file?.url;
  /*const imageUrl = backgroundUrl && typeof backgroundUrl === 'string'
    ? (backgroundUrl.startsWith('//') ? `https:${backgroundUrl}` : backgroundUrl)
    : null;*/

    const imageUrl = backgroundUrl ? `https:${backgroundUrl}` : null;

    console.log(articles);
    return (
      <div className={`${geistSans.className} ${geistMono.className} min-h-screen font-sans`}>
        {/* Background */}
        <div
          className="relative min-h-screen bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: imageUrl ? `url(${imageUrl})` : undefined,
          }}
        >
          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-black/50" />
    
          {/* Content */}
          <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-6 py-24 text-white">
            <h1 className="text-4xl font-bold">{fields?.title}</h1>
    
            <div className="mt-6 text-white/90">
              {fields?.description ? documentToReactComponents(fields.description) : null}
            </div>
          </main>
        </div>

        {/* Articles Section */}
        <div className="pt-5 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => {
                const articleFields = article.fields as IArticleFields;
                return (
                  <div key={articleFields.slug || article.sys.id} className="flex">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 flex flex-col w-full border border-gray-200 dark:border-gray-700">
                      <h5 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                        {articleFields.title}
                      </h5>
                      {articleFields.description && (
                        <p className="text-gray-600 dark:text-gray-300 mb-4 flex-grow">
                          {articleFields.description}
                        </p>
                      )}
                      {articleFields.slug && (
                        <Link href={`/articles/${articleFields.slug}`}>
                          <button className="mt-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors duration-200">
                            {articleFields.action || "Read More"}
                          </button>
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );    
}

export const getStaticProps: GetStaticProps<{ main: IMain; articles: IArticle[] }> = async () => {
  const main = await client.getEntries({
    content_type: "main",
    limit: 1,
    include: 10, // Include linked assets (up to 10 levels deep)
  });

  const articles = await client.getEntries({
    content_type: "article",
    select: ['fields.title', 'fields.slug', 'fields.description', 'fields.content', 'fields.action'],
    limit: 10,
    include: 10, 
    // Include linked assets (up to 10 levels deep)
  });

  const [homePage] = main.items as IMain[];

  return {
    props: {
      main: homePage,
      articles: articles.items as IArticle[],
    },
  };
};