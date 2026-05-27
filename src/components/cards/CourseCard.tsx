"use client";

import { motion } from "framer-motion";
import { icons } from "@/lib/icons";
import { Course } from "@/types/course";
import MotionWrapper from "../ui/MotionWrapper";





export default function CourseCards({
  courses,
}: {
  courses: Course[];
}) {
  return (
    <>
      {courses.map((course) => {
        const Icon = icons[course.icon_name];

        return (
        <MotionWrapper
            key={course.id}
           
            className="glow-hover relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0F1117] p-6"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-cyan-500/5" />

            <section className="relative z-10">
              <Icon className="text-indigo-400" />

              <h3 className="mt-5 text-lg font-semibold md:text-xl">
                {course.title}
              </h3>

              <div className="mt-6">
                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{
                      width: 0,
                    }}
                    animate={{
                      width: `${course.progress}%`,
                    }}
                    transition={{
                      duration: 1,
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                  />
                </div>

                <p className="mt-2 text-sm text-zinc-400">
                  {course.progress}% completed
                </p>
              </div>
            </section>
          </MotionWrapper>
        );
      })}
    </>
  );
}