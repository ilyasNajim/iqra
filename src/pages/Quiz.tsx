import { useState } from "react";
import { Navigate } from "react-router-dom";
import QuizRunner from "../components/quiz/QuizRunner";
import { initialTest } from "../data/questions";
import { useStudent } from "../hooks/useStudent";
import { useI18n } from "../i18n";

export default function Quiz() {
  const { t } = useI18n();
  const { user, loading, student, checked } = useStudent();
  const [round, setRound] = useState(0);

  if (loading) return <p className="p-10 text-center">{t("loading")}</p>;
  if (!user) return <Navigate to="/rejoindre" replace />;
  if (!user.is_anonymous) return <Navigate to="/enseignant" replace />;
  if (!checked) return <p className="p-10 text-center">{t("loading")}</p>;
  if (!student) return <Navigate to="/rejoindre" replace />;

  return (
    <QuizRunner
      key={round}
      mode="test"
      questions={initialTest}
      studentId={student.id}
      onRestart={() => setRound((r) => r + 1)}
    />
  );
}
