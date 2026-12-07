import {
  EventsSkeleton,
  FeaturedEventsSkeleton,
  ProductsSkeleton,
  ProfilesSkeleton,
} from "@/components/HomePage/LoadingSkeletons";

export default function Loading() {
  return (
    <>
      <FeaturedEventsSkeleton />
      <EventsSkeleton />
      <ProductsSkeleton />
      <ProfilesSkeleton />
    </>
  );
}
