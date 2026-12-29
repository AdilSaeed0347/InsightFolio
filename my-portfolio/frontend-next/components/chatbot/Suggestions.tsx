const QUESTIONS = [
  "What projects have you built?", "Tell me about your AI/ML experience",
  "What tech stack do you use?", "What's your educational background?",
  "Do you have experience with RAG systems?", "What internships have you done?",
  "Tell me about the GIKI Bootcamp", "What are your top skills?",
  "How can I contact you?", "What frameworks do you know?",
  "What's your GitHub link?", "What certifications do you have?",
];

export default function Suggestions({ hidden, onPick }: { hidden: boolean; onPick: (q: string) => void }) {
  return (
    <div id="suggested-questions" className={`suggested-questions${hidden ? " sq-hidden" : ""}`} aria-label="Suggested questions">
      {[0, 1, 2].map((row) => {
        const rowQuestions = QUESTIONS.filter((_, i) => i % 3 === row);
        return (
          <div key={row} className={`sq-row${row === 1 ? " sq-reverse" : ""}`}>
            <div className="sq-track" style={{ animationDuration: `${26 + row * 4}s` }}>
              {[...rowQuestions, ...rowQuestions].map((q, i) => (
                <button type="button" className="sq-pill" key={i} aria-label={`Ask: ${q}`} onClick={() => onPick(q)}>{q}</button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
