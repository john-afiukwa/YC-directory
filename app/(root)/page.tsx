import AllStartups from "@/components/AllStartups";
import HeroSection from "../../components/HeroSection";
import { auth } from "@/auth";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ query?: string }>;
}) {
  const query = (await searchParams).query;
  const params = { search: query || null }
  
  const session = await auth()
  console.log(session?.id)

  return (
    <>
      <HeroSection query={query} />
      <AllStartups query={query} params={params} />
    </>
  );
}
