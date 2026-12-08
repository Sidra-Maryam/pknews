import CategoryPage from "../../../../components/pages/CategoryPage";
import { categoryMetadata } from "../../../../lib/seo";

export async function generateMetadata({ params }: any) {
  const { name } = await params;
  return categoryMetadata(name, "ur");
}

export default async function Page({ params }: any) {
  const { name } = await params;
  return <CategoryPage slug={name} lang="ur" />;
}