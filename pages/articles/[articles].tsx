import Head from "next/head";
import { GetStaticPaths, GetStaticProps } from "next";
import contentfulModule, { IArticle } from "@/contentful";
import { createClient } from "contentful";
import { IArticleFields } from "../../contentful.d";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

const client = contentfulModule as ReturnType<typeof createClient>;

export default function Article({article}: { article: IArticle }) {
  const articleFields = article.fields as IArticleFields;
  
  return (
    <>
      <Head>
        <title>{articleFields.title}</title>
      </Head>
      <div className="container mx-auto px-4">
        <h1 className="py-3">
          {articleFields.title}
        </h1>
        <div className="py-2">
          {documentToReactComponents(articleFields.content!)}
        </div>
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const articleEntries = await client.getEntries({
    content_type: 'article',
    select: ['fields.slug'],
  });

  return {
    paths: articleEntries.items
      .map((item) => {
        const articleFields = (item as IArticle).fields as IArticleFields;
        return articleFields.slug ? {
          params: {
            articles: articleFields.slug,
          },
        } : null;
      })
      .filter((path): path is { params: { articles: string } } => path !== null),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({params}) => {
  const slug = params!.articles!;
  const articleEntries = await client.getEntries({
    content_type: 'article',
    limit: 1,
    'fields.slug': slug,
  });

  const [article] = articleEntries.items as IArticle[];

  return {
    props: {
      article,
    },
  };
};

