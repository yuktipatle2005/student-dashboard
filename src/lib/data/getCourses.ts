import { supabase } from "../supabase/server";

export async function getCourses() {
  const { data, error } = await supabase
    .from("courses")
    .select("*");

  console.log(data);
  console.log(error);

  if (error) {
    throw new Error(error.message);
  }

  return data || [];
}