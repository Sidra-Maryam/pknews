import ArticlePage from "../../../../components/pages/ArticlePage";
import { articleMetadata } from "../../../../lib/seo";

export async function generateMetadata({ params }: any) {
  const { slug } = await params;
  return articleMetadata(slug, "ur");
}

export default async function Page({ params }: any) {
  const { slug } = await params;
  return <ArticlePage slug={slug} lang="ur" />;
}