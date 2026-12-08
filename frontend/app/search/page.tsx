import SearchPage from "../../components/pages/SearchPage";

export const metadata = { title: "Search", robots: { index: false } };

export default async function Page({ searchParams }: any) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q) || "";
  return <SearchPage query={query} lang="en" />;
}