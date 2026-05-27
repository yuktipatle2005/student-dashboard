import { Suspense } from "react";

import DashboardLayout from "@/components/layout/DashboardLayout";
import HeroCard from "@/components/cards/HeroCard";
import CourseCards from "@/components/cards/CourseCard";
import ActivityCard from "@/components/cards/ActivityCard";

import { getCourses } from "@/lib/data/getCourses";

async function DashboardContent() {
  const courses = await getCourses();

  return (
    <section className="grid auto-rows-[220px] gap-6 md:grid-cols-2 xl:grid-cols-3">
      <HeroCard />

      <ActivityCard />

      <CourseCards courses={courses} />
    </section>
  );
}

export default function HomePage() {
  return (
    <DashboardLayout>
      <Suspense
        fallback={
          <main className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[...Array(6)].map((_, index) => (
              <article
                key={index}
                className="h-56 animate-pulse rounded-[28px] border border-white/10 bg-[#0F1117]"
              />
            ))}
          </main>
        }
      >
        <DashboardContent />
      </Suspense>
    </DashboardLayout>
  );
}