"use client";

import { ArrowLeft, X, Check, Microscope } from "lucide-react";
import { Text } from "@/components/ui/Text";
import { Card } from "@/components/ui";
import { useAppCopy } from "@/content/useAppCopy";

interface Option {
  id: string;
  text: string;
}

interface Question {
  id: string;
  question_text: string;
  options: Option[];
  correct_answer: string;
  explanation: string;
  points?: number;
}

interface AssessmentReviewProps {
  questions: Question[];
  responses: Record<string, string>;
  onBack: () => void;
  onReturnDashboard: () => void;
}

export default function AssessmentReview({
  questions,
  responses,
  onBack,
  onReturnDashboard,
}: AssessmentReviewProps) {
  const {common, reviewCopy} = useAppCopy();

  return (
    <div className="space-y-6 animate-fade-in w-full max-w-8xl mx-auto py-4">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-800 dark:hover:text-gray-100 transition-colors mb-6 text-sm font-medium cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <Text as="span" size="inherit" weight="inherit" color="primary">
          {reviewCopy.backToResults}
        </Text>
      </button>

      <Text as="h2" size="4xl" weight="bold" className="mb-2">
        {reviewCopy.title}
      </Text>
      <Text className="mb-8">
        {reviewCopy.subtitle}
      </Text>

      <div className="space-y-8">
        {questions.map((question, index) => {
          const userAnswerId = responses[question.id];
          const isCorrect = userAnswerId === question.correct_answer;
          const userOption = question.options.find(
            (o) => o.id === userAnswerId,
          );
          const correctOption = question.options.find(
            (o) => o.id === question.correct_answer,
          );

          return (
            <Card key={question.id} className="p-6 md:p-8 ">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${isCorrect ? "bg-primary text-success dark:bg-primary dark:text-success" : "bg-primary text-danger dark:bg-primary dark:text-danger"}`}
                  >
                    {isCorrect ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <X className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <Text as="h3" size="lg" weight="bold">
                      {reviewCopy.question} {index + 1}
                    </Text>
                    <Text
                      size="xs"
                      weight="medium"
                      variant={isCorrect ? "green" : "red"}
                      className={`uppercase tracking-widest mt-0.5`}
                    >
                      {isCorrect ? question.points || 10 : 0} {reviewCopy.points} •{" "}
                      {reviewCopy.pharmacology}
                    </Text>
                  </div>
                </div>
                <div
                  className={`px-4 py-1.5 rounded-full border flex items-center gap-2 shadow-sm ${isCorrect ? "border-success/30" : "border-danger/30"}`}
                >
                  <Text
                    as="span"
                    size="xs"
                    weight="bold"
                    variant={isCorrect ? "green" : "red"}
                  >
                    {isCorrect ? reviewCopy.correct : reviewCopy.incorrect}
                  </Text>
                  <Text as="span" size="xs" weight="medium" variant="secondary">
                    {isCorrect ? question.points || +10 : 0} {reviewCopy.points}
                  </Text>
                </div>
              </div>

              {/* Question Text */}
              <Text
                as="p"
                size="lg"
                weight="semibold"
                variant="primary"
                className="mb-8 leading-relaxed"
              >
                {question.question_text}
              </Text>

              {/* Answers Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {/* User Answer (if incorrect) */}
                {!isCorrect && (
                  <div className="border border-danger bg-primary/5 dark:bg-primary rounded-xl p-4">
                    <Text
                      size="xs"
                      weight="bold"
                      variant="red"
                      className="uppercase tracking-widest "
                    >
                      {reviewCopy.yourAnswer}
                    </Text>
                    <Text size="md" weight="medium" variant="primary">
                      {userOption?.text || common.noAnswerSelected}
                    </Text>
                  </div>
                )}

                {/* Correct Answer */}
                <div
                  className={`border rounded-xl p-4 ${isCorrect ? "border-success bg-emerald-50 dark:bg-primary w-full md:col-span-2" : "border-success bg-emerald-50 dark:bg-primary"}`}
                >
                  <Text
                    size="xs"
                    weight="bold"
                    variant="green"
                    className="uppercase tracking-widest mb-1.5"
                  >
                    {reviewCopy.correctAnswer}
                  </Text>
                  <Text size="md" weight="medium" variant="primary">
                    {correctOption?.text || common.noAnswerSelected}
                  </Text>
                </div>
              </div>

              {/* Separator */}
              <div className="h-px w-full bg-muted/60 mb-6" />

              {/* Clinical Explanation */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Microscope className="w-5 h-5 text-muted-foreground" />
                  <Text
                    size="sm"
                    weight="bold"
                    variant="primary"
                    className="uppercase tracking-widest"
                  >
                    {reviewCopy.clinicalExplanation}
                  </Text>
                </div>
                <Text
                  size="sm"
                  variant="secondary"
                  className="leading-relaxed mb-6"
                >
                  {question.explanation}
                </Text>

                {/* Footer Badges */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="bg-muted/60 px-3 py-1.5 rounded-lg border border-border">
                    <Text
                      size="xs"
                      weight="semibold"
                      variant="secondary"
                      className="text-[11px]"
                    >
                      {reviewCopy.journalRef}: NEJM-2023-44
                    </Text>
                  </div>
                  <div className="bg-muted/60 px-3 py-1.5 rounded-lg border border-border">
                    <Text
                      size="xs"
                      weight="semibold"
                      variant="secondary"
                      className="text-[11px]"
                    >
                      {reviewCopy.evidenceLevel}: 1A
                    </Text>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Footer Actions */}
      <div className="w-full bg-white dark:bg-card py-6 mt-12 rounded-xl flex items-center justify-center shadow-md">
        <button
          onClick={onReturnDashboard}
          className="text-gray-700 dark:text-gray-300 font-medium hover:text-black dark:hover:text-white transition-colors text-sm tracking-wide cursor-pointer"
        >
          <Text as="span" size="inherit" weight="inherit" color="primary">
            {reviewCopy.returnToDashboard}
          </Text>
        </button>
      </div>
    </div>
  );
}
