import { Metadata } from "next";
import Link from "next/link";
import { SUPPORT_EMAIL } from "../../../lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy — E1 Unico Corporation",
  description: "How E1 Unico Corporation collects, uses, and protects your information.",
};

const gold = "#c9a84c";
const sectionStyle: React.CSSProperties = { marginBottom: 28 };
const hStyle: React.CSSProperties = { fontSize: 18, fontWeight: 800, color: gold, marginBottom: 10 };
const pStyle: React.CSSProperties = { fontSize: 14, lineHeight: 1.7, color: "#d1d5db", marginBottom: 10 };

export default function PrivacyPolicy() {
  return (
    <main style={{ minHeight: "100vh", background: "#05050a", color: "white" }}>
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "80px 20px 60px" }}>
        <Link href="/" style={{ fontSize: 13, color: "#9ca3af", textDecoration: "none" }}>← Back to E1Unico.com</Link>
        <h1 style={{ fontSize: 32, fontWeight: 900, marginTop: 20, marginBottom: 8 }}>Privacy Policy</h1>
        <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 40 }}>Last updated December 23, 2026</p>

        <div style={sectionStyle}>
          <h2 style={hStyle}>Who we are</h2>
          <p style={pStyle}>
            E1 Unico Corporation (&quot;E1 Unico,&quot; &quot;we,&quot; &quot;us&quot;) is a BBB Accredited Texas business
            based in Spring, TX. This policy covers E1Unico.com and the ordering, chat, and
            waitlist tools on it (including the early-access pages for UnicoJam, UnicoMusic,
            UnicoTube, UnicoClip, and UnicoWireless). It does not cover
            UnicoOS.app, which has its own privacy policy.
          </p>
        </div>

        <div style={sectionStyle}>
          <h2 style={hStyle}>Information we collect</h2>
          <p style={pStyle}>We collect information you give us directly, including:</p>
          <p style={pStyle}>
            • Name, email, phone number, and business details you enter when placing an order,
            submitting a strategy-session request, or joining a waitlist.<br />
            • Messages you send our Ask Unico chat assistant, including the conversation
            transcript, so our team can follow up on your question.<br />
            • Payment information when you check out — this is collected and processed directly
            by Stripe; we never see or store your full card number.
          </p>
        </div>

        <div style={sectionStyle}>
          <h2 style={hStyle}>Live help on this site</h2>
          <p style={pStyle}>
            While you&apos;re on E1Unico.com, our team can see that someone is here, the pages viewed
            during the visit in order, and whether this browser has been here before, so we can
            offer help by chat or live video. We recognize a returning browser by a random number
            and a visit count kept on your device. If you chat with our team, we see your messages
            together with that visit.
          </p>
          <p style={pStyle}>
            We may also see your approximate city and state, or your country, as a best guess from
            your internet connection. We don&apos;t ask your browser for your exact location, and we
            don&apos;t keep your IP address with the visit. We see your name, email and phone only if
            you type them in our live chat. We use these to help you and to call, message or email
            you back.
          </p>
          <p style={pStyle}>
            An AI helper called UniRo may say hello and answer you first in the live chat. Its messages
            are marked as from an AI helper, and it can make mistakes. To write an answer, what&apos;s
            said in the chat is sent to an AI provider such as Google, Groq or Cerebras. Our team can
            read the chat, approve what the helper writes and take over at any time. Please don&apos;t
            type card numbers or passwords in the chat.
          </p>
          <p style={pStyle}>
            If you write to us in another language, your messages and our replies may be translated
            by AI. To do that, the text is sent to an AI provider such as Google, Groq or Cerebras.
            Replies translated this way are marked &quot;Translated&quot;.
          </p>
          <p style={pStyle}>
            An invite to chat or video opens only if you accept it. Calls aren&apos;t recorded, but we
            may keep written notes.
          </p>
          <p style={pStyle}>
            We may keep the details of a visit, and which chats came from the same browser, for up to
            six months, so you can pick up where you left off and we can help you better. For visits
            from Europe and the UK, or where we can&apos;t tell the country, visit details are usually
            cleared after about a day, and which chats came from the same browser after about two weeks.
            Chat messages, and contact details you give us in the chat, stay in our records. To ask what
            we have about you, or to have it deleted, email support@e1unico.com. This runs on UnicoOS,
            our own business software.
          </p>
        </div>

        <div style={sectionStyle}>
          <h2 style={hStyle}>Screen sharing on video calls</h2>
          <p style={pStyle}>
            On a video call, you and our team can each choose to share a screen: one browser tab,
            one program window or a whole monitor. Our team may ask to see your screen, but nothing
            on it is shown unless you pick what to show, and you can say no. You can stop sharing at
            any time, and sharing also stops when the call ends.
          </p>
          <p style={pStyle}>
            While you share, the person on the call sees everything in the tab, window or monitor
            you picked, including messages that pop up there. Please close anything private first,
            like passwords, bank pages or other people&apos;s information. We can see your screen,
            but we can&apos;t click or type on your device.
          </p>
          <p style={pStyle}>
            What you share is shown live, straight from your browser to theirs. We do not save it or
            take pictures of it.
          </p>
          <p style={pStyle}>
            Video calls are not recorded today. If recording is ever offered, it will not start
            unless the people who have to approve it do: on a call between two people, both of you.
          </p>
        </div>

        <div style={sectionStyle}>
          <h2 style={hStyle}>How we use it</h2>
          <p style={pStyle}>
            We use your information to fulfill orders, respond to inquiries, provide customer
            support, and send service-related communications (order confirmations, appointment
            reminders, account notices). We do not sell your personal information.
          </p>
        </div>

        <div style={sectionStyle}>
          <h2 style={hStyle}>Who we share it with</h2>
          <p style={pStyle}>
            We share information only with the service providers that power the site, each
            bound to use it solely to provide their service to us:
          </p>
          <p style={pStyle}>
            • <strong>Stripe</strong> — payment processing.<br />
            • <strong>Resend</strong> — transactional email (order confirmations, lead notices).<br />
            • <strong>Google (Gemini)</strong> and/or <strong>OpenAI</strong> — power the Ask
            Unico chat assistant; your chat messages may be sent to these providers to generate
            a reply.<br />
            • <strong>Telegram</strong> — internal team notifications when a new lead or order
            comes in.<br />
            • <strong>Google AdSense</strong> — may set cookies to serve and measure ads on this
            site; see Google&apos;s own privacy policy for how it uses that data.
          </p>
          <p style={pStyle}>
            We disclose information if required by law or to protect the rights, property, or
            safety of E1 Unico, our customers, or others.
          </p>
        </div>

        <div style={sectionStyle}>
          <h2 style={hStyle}>Cookies</h2>
          <p style={pStyle}>
            This site uses cookies set by Google AdSense for advertising and, where enabled, by
            our checkout and analytics tools to remember your session. You can block cookies in
            your browser settings; the site will still function, though some features (like a
            saved checkout session) may not.
          </p>
        </div>

        <div style={sectionStyle}>
          <h2 style={hStyle}>Data retention</h2>
          <p style={pStyle}>
            We keep order and customer records as long as needed to provide our services and to
            meet our accounting, tax, and legal obligations. Chat transcripts and waitlist
            signups are kept only as long as needed to follow up with you.
          </p>
        </div>

        <div style={sectionStyle}>
          <h2 style={hStyle}>Your choices</h2>
          <p style={pStyle}>
            You can ask us to access, correct, or delete the personal information we hold about
            you, or to stop contacting you, by emailing{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: gold }}>{SUPPORT_EMAIL}</a> or
            calling <a href="tel:18333186426" style={{ color: gold }}>1-833-E1-UNICO</a>.
          </p>
        </div>

        <div style={sectionStyle}>
          <h2 style={hStyle}>Children&apos;s privacy</h2>
          <p style={pStyle}>
            Our services are directed at business owners and are not intended for children under
            13. We do not knowingly collect personal information from children under 13.
          </p>
        </div>

        <div style={sectionStyle}>
          <h2 style={hStyle}>Changes to this policy</h2>
          <p style={pStyle}>
            We may update this policy from time to time. We&apos;ll post the new version here with an
            updated &quot;last updated&quot; date.
          </p>
        </div>

        <div style={sectionStyle}>
          <h2 style={hStyle}>Contact us</h2>
          <p style={pStyle}>
            E1 Unico Corporation · Spring, TX ·{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: gold }}>{SUPPORT_EMAIL}</a> ·{" "}
            <a href="tel:18333186426" style={{ color: gold }}>1-833-E1-UNICO</a>
          </p>
        </div>
      </div>
    </main>
  );
}
