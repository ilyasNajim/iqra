import { useEffect, useState } from "react";
import { useAuth } from "./useAuth";
import { supabase } from "../lib/supabase";

export type StudentRow = { id: string; nickname: string };

export function useStudent() {
  const { user, loading } = useAuth();
  const [student, setStudent] = useState<StudentRow | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (!user || !user.is_anonymous) return;
    supabase
      .from("students")
      .select("id, nickname")
      .order("created_at", { ascending: false })
      .limit(1)
      .then(({ data }) => {
        setStudent(data?.[0] ?? null);
        setChecked(true);
      });
  }, [user]);

  return { user, loading, student, checked };
}
