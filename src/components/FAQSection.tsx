import SectionShell from "./SectionShell";

type FAQ = {
  question: string;
  answer: string;
};

export default function FAQSection({ faqs }: { faqs: FAQ[] }) {
  return (
    <SectionShell id="faq" eyebrow="常见问题" title="合作前常见确认项" tone="white">
      <div className="grid gap-3 md:grid-cols-2">
        {faqs.map((faq) => (
          <details key={faq.question} className="group rounded-lg border border-leaf-100 bg-white p-5 shadow-soft" open={faq.question === "现在能不能报价？"}>
            <summary className="cursor-pointer list-none text-base font-semibold text-leaf-900">
              <span>{faq.question}</span>
              <span className="float-right text-earth-500 group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm leading-6 text-earth-500">{faq.answer}</p>
          </details>
        ))}
      </div>
    </SectionShell>
  );
}
