import { createFileRoute } from "@tanstack/react-router";
import { usePopup } from "@/components/EmbedPopup";
import { FadeUp } from "@/components/FadeUp";
import { Hero } from "@/components/Hero";
import { OpsetteFormEmbed } from "@/components/OpsetteFormEmbed";
import { ServiceList } from "@/components/ServiceList";
import {
  AIRTABLE_AGENTIC_CERT_URL,
  AIRTABLE_CERT_URL,
  ASSESSMENT_URL,
  BOOKING_URL,
  CONTACT_EMBED_SOURCE,
  CONTACT_FORM_SLUG,
  HUBSPOT_CERT_URL,
  LUMA_EVENTS_EMBED_URL,
  services,
} from "@/content/projects";
import { businessSchema, personSchema, schemaScript } from "@/lib/schema";
import { canonicalLink, pageUrl } from "@/lib/site";

const DESCRIPTION =
  "Operations and systems design for businesses launching, scaling, or reorganizing.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ruthnie Benoit — Operations, Automation, and Systems Consultant" },
      { name: "description", content: DESCRIPTION },
      {
        property: "og:title",
        content: "Ruthnie Benoit — Operations, Automation, and Systems Consultant",
      },
      {
        property: "og:description",
        content: "Operations and systems design for businesses at any stage.",
      },
      { property: "og:url", content: pageUrl("/") },
    ],
    links: [canonicalLink("/")],
    scripts: [schemaScript(personSchema()), schemaScript(businessSchema(DESCRIPTION))],
  }),
  component: Home,
});

function Home() {
  const openPopup = usePopup();

  return (
    <>
      <Hero onBook={openPopup("booking")} onAssessment={openPopup("assessment")} />

      {/* Certifications from /about, one logo per platform. Moved up under the
          hero 2026-12-01 (hers) as a quiet trust strip on the plain
          background, so it breaks up the big statements instead of adding
          another band of color near the bottom. One row with no tier labels:
          she wants every certification weighted the same here, even though
          /about keeps the two tiers. Near the top of the page, so the logos
          load right away (no lazy). */}
      <section className="border-b border-hairline">
        <div className="mx-auto max-w-[88rem] px-5 py-8 md:px-10">
          <FadeUp>
            {/* Airtable, SmartSuite and Softr first, HubSpot and monday last
                (hers, 2026-12-01): Airtable is her strongest platform. */}
            <ul className="flex flex-wrap items-center gap-x-12 gap-y-6">
              <li>
                <img
                  src="/airtable-academy-logo.png"
                  alt="Airtable Academy"
                  width={1523}
                  height={163}
                  className="h-5 w-auto"
                />
                <div className="mt-2 flex flex-col text-sm">
                  <a
                    href={AIRTABLE_AGENTIC_CERT_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    Agentic Systems Design
                  </a>
                  <a
                    href={AIRTABLE_CERT_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    Builder Certification
                  </a>
                </div>
              </li>
              <li>
                <img
                  src="/smartsuite-logo.svg"
                  alt="SmartSuite"
                  width={158}
                  height={25}
                  className="h-5 w-auto"
                />
                <p className="mt-2 text-sm">Pro Certification</p>
              </li>
              <li>
                <img
                  src="/softr-logo.svg"
                  alt="Softr"
                  width={845}
                  height={256}
                  className="h-5 w-auto"
                />
                <p className="mt-2 text-sm">Professional Certification</p>
              </li>
              <li>
                <a
                  href={HUBSPOT_CERT_URL}
                  target="_blank"
                  rel="noreferrer"
                  title="HubSpot Revenue Operations Certified"
                  className="transition-opacity hover:opacity-70"
                >
                  <img
                    src="/hubspot-revops-badge.png"
                    alt="HubSpot Revenue Operations Certified"
                    width={666}
                    height={355}
                    className="h-16 w-auto"
                  />
                </a>
              </li>
              <li>
                <img
                  src="/monday-core-badge.png"
                  alt="monday.com certified, Work Management Core, monday academy"
                  width={507}
                  height={507}
                  className="h-16 w-auto"
                />
              </li>
            </ul>
          </FadeUp>
        </div>
      </section>

      {/* The hook. One sentence, standing alone — no paragraph under it (removed
          2026-08-14; it explained how an engagement opens, which is about her at
          the moment a reader is still deciding whether the site is about them). */}
      <section>
        <div className="mx-auto max-w-[88rem] px-5 py-10 md:px-10 md:py-12">
          <FadeUp>
            {/* Hers, moved here from the About page 2026-08-14. States a
                principle instead of a service, which is why it earns the
                standalone slot.

                It is also grounded, though she arrived at it on her own:
                outcomes come from the system (Deming), and improvement is
                capped by the constraint, so effort spent anywhere but the
                weakest process barely moves output (Goldratt's Theory of
                Constraints).

                Previously here: "If information only moves when you move it,
                you need better integrations." Dropped 2026-08-14 — it's a
                diagnosis she still likes, but it had no home that worked. She
                has it saved elsewhere. Do not reinstate without her. */}
            <p className="display-lg text-center text-foreground">
              Your business is capped by your{" "}
              <span className="underline decoration-saffron decoration-4 underline-offset-8 [text-decoration-skip-ink:none]">
                weakest process.
              </span>
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Services: the question on the left, its six answers on the right. */}
      <section className="border-t border-hairline bg-surface-raised">
        <div className="mx-auto grid max-w-[88rem] gap-6 px-5 py-10 md:px-10 md:py-12 lg:grid-cols-12 lg:gap-8">
          <FadeUp className="lg:sticky lg:top-28 lg:col-span-3 lg:self-start">
            <p className="font-serif text-3xl leading-tight text-foreground md:text-4xl">
              Which sounds familiar?
            </p>
          </FadeUp>
          <div className="lg:col-span-9">
            <ServiceList services={services} />
          </div>
        </div>
      </section>

      {/* Operations assessment, in its own slim band.

          Sits BELOW the flip cards on purpose (moved 2026-08-14). The cards
          are the qualifier — six symptoms in a customer's voice, with the
          flip as a micro-commitment. The assessment is the heavier ask
          (20+ statements, scored, ends in a capture), so it only makes sense
          once someone has already recognized themselves in a card. Above the
          cards it was asking for too much too early. */}
      <section className="border-y border-hairline bg-accent-tint">
        <div className="mx-auto flex max-w-[88rem] flex-col gap-6 px-5 py-10 md:px-10 md:py-12 lg:flex-row lg:items-center lg:justify-between">
          <FadeUp>
            <p className="font-serif text-3xl leading-tight text-foreground md:text-4xl">
              See how your operations stack up.
            </p>
          </FadeUp>
          <FadeUp delay={100} className="flex flex-col items-start gap-2 lg:shrink-0 lg:items-center">
            <a
              href={ASSESSMENT_URL}
              target="_blank"
              rel="noreferrer"
              onClick={openPopup("assessment")}
              className="btn-primary"
            >
              Take the free assessment
            </a>
            {/* Hers, 2026-08-19. Was "About two minutes. You get your score
                before we ask for anything." — naming the ask is what made it
                read as creepy: it plants the idea that something is coming.
                The form handles the capture on its own. */}
            <p className="text-sm text-foreground/75">About two minutes to get your score.</p>
          </FadeUp>
        </div>
      </section>

      {/* Upcoming Luma events (hers, 2026-12-01). Replaced the Platform Picker
          card, which still lives on Resources and Services, and the Sprint
          demo link, which she dropped from the homepage. Luma's iframe has a
          fixed height and won't fit its content; she's fine with the empty
          space when only one event is listed. No border (hers, 2026-12-05).
          The height fits two events; a third event scrolls. If she lists
          three regularly, make the frame taller. */}
      {/* Zigzag (hers, 2026-12-01): the band above puts its heading left and
          button right, so this one puts the calendar left and the heading
          right. On a phone the heading comes first, then the calendar. */}
      <section>
        <div className="mx-auto grid max-w-[88rem] gap-6 px-5 py-10 md:px-10 md:py-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <FadeUp className="lg:order-2 lg:col-span-5">
            <p className="font-serif text-3xl leading-tight text-foreground md:text-4xl">
              Free live sessions
            </p>
            {/* The series name, Founder Solutions, is on each event's cover
                image, so the copy doesn't repeat it. */}
            <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground/75 md:text-lg">
              Learn to choose the right software for your business, set it up yourself, and know
              when to hire a developer.
            </p>
          </FadeUp>
          <FadeUp delay={100} className="lg:order-1 lg:col-span-7">
            {/* Hidden scrollbar (hers, 2026-12-05). Luma's scrollbar can't be
                styled from this site, so the wrapper clips the frame's right
                20px, where the bar is drawn. The frame still scrolls by
                wheel, trackpad, touch and keyboard. */}
            <div className="h-[34rem] overflow-hidden md:h-[32rem]">
              <iframe
                src={LUMA_EVENTS_EMBED_URL}
                title="Upcoming Founder Solutions sessions"
                loading="lazy"
                className="h-full w-[calc(100%+20px)]"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Closing CTA — dark band. The inverted color gives the page a hard stop
          instead of fading out.

          The get-in-touch form is the one main action here. Booking is a line of
          text beside it (hers, 2026-11-01), for the visitor who would rather
          talk first. Every on-site "send a message" link jumps here
          (#get-in-touch). The form sits in a light panel, NOT transparent: a
          transparent form puts its dark text on this dark band. Inside the
          panel, transparent is fine and drops the form's own gray background.
          Header hidden: the band's heading already does that job. Stacked on a
          phone, form under the booking line. */}
      <section id="get-in-touch" className="scroll-mt-28 bg-ink-wash text-white">
        <div className="mx-auto max-w-[88rem] px-5 py-16 md:px-10 md:py-24">
          <div className="grid gap-12 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-5">
              <FadeUp>
                <p className="display-lg max-w-3xl text-white">
                  Get in touch for <span className="text-saffron">real solutions.</span>
                </p>
              </FadeUp>
              <FadeUp delay={100}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
                  Prefer to talk first?{" "}
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noreferrer"
                    onClick={openPopup("booking")}
                    className="underline underline-offset-4 transition-colors hover:text-white"
                  >
                    Book a discovery call.
                  </a>
                </p>
              </FadeUp>
            </div>
            <FadeUp delay={200} className="md:col-span-7">
              <div className="overflow-hidden rounded-md bg-surface">
                <OpsetteFormEmbed
                  form={CONTACT_FORM_SLUG}
                  source={CONTACT_EMBED_SOURCE}
                  title="Get in touch form"
                  hideHeader
                  transparent
                />
              </div>
            </FadeUp>
          </div>
          {/* "More from DeeBuilt" row with a Specs link removed 2026-11-18
              (hers): spec.deebuilt.co is private now, so the link led only to a
              password gate. */}
        </div>
      </section>
    </>
  );
}
