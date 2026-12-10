import type { Messages } from "@/lib/i18n";

export function About({ messages }: { messages: Messages["About"] }) {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about__layout">
        <p className="about__index">{messages.index}</p>

        <div className="about__heading">
          <p className="about__eyebrow">{messages.eyebrow}</p>
          <h2 className="about__title" id="about-title">{messages.title}</h2>
        </div>

        <div className="about__copy">
          <p className="about__lead">{messages.lead}</p>
          <p className="about__body">{messages.body}</p>
          <p className="about__signature">
            <span className="about__signal" aria-hidden="true" />
            {messages.signature}
          </p>
        </div>
      </div>
    </section>
  );
}
