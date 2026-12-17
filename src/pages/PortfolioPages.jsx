import { HeroSection } from '../components/HeroSection';
import {
  AboutSection,
  ContactSection,
  EventsSection,
  HomeCtaBanner,
  InitiativesSection,
  JourneySection,
  PageBanner,
  VideosSection,
  VisionSection,
} from '../components/PortfolioSections';
import { SupportCardMaker } from '../components/SupportCardMaker';

export function HomePage({ content }) {
  return (
    <>
      <HeroSection content={content} />
      <VideosSection
        videos={content.videos}
        limit={3}
        actionLink={{ to: '/events', label: content.videos?.viewAllLabel }}
      />
      <AboutSection
        about={content.about}
        actionLink={{ to: '/about', label: content.homeSections.readJourney }}
      />
      <VisionSection
        vision={content.vision}
        limit={3}
        actionLink={{ to: '/vision', label: content.homeSections.viewAllManifesto }}
      />
      <InitiativesSection
        initiatives={content.initiatives}
        limit={3}
        actionLink={{ to: '/initiatives', label: content.homeSections.viewAllInitiatives }}
      />
      <SupportCardMaker cardData={content.supportCard} />
      <HomeCtaBanner cta={content.homeSections} />
    </>
  );
}

export function AboutPage({ content }) {
  return (
    <>
      <PageBanner
        eyebrow={content.about.eyebrow}
        title={content.about.title}
        subtitle={content.about.subtitle}
      />
      <AboutSection about={content.about} showBannerHeader={false} />
      <JourneySection journey={content.journey} />
    </>
  );
}

export function VisionPage({ content }) {
  return (
    <>
      <PageBanner
        eyebrow={content.vision.eyebrow}
        title={content.vision.title}
        subtitle={content.vision.subtitle}
      />
      <VisionSection vision={content.vision} showHeader={false} />
      <HomeCtaBanner cta={content.homeSections} />
    </>
  );
}

export function InitiativesPage({ content }) {
  return (
    <>
      <PageBanner
        eyebrow={content.initiatives.eyebrow}
        title={content.initiatives.title}
        subtitle={content.initiatives.subtitle}
      />
      <InitiativesSection initiatives={content.initiatives} showHeader={false} />
    </>
  );
}

export function EventsPage({ content }) {
  return (
    <>
      <PageBanner
        eyebrow={content.events.eyebrow}
        title={content.events.title}
        subtitle={content.events.subtitle}
      />
      <VideosSection videos={content.videos} showWhenEmpty />
      <EventsSection events={content.events} showHeader={false} />
    </>
  );
}

export function ContactPage({ content }) {
  return (
    <>
      <PageBanner
        eyebrow={content.contact.eyebrow}
        title={content.contact.title}
        subtitle={content.contact.subtitle}
      />
      <ContactSection contact={content.contact} showHeader={false} />
    </>
  );
}

export function SupportCardPage({ content }) {
  const fullTitle = [
    content.supportCard.titleStart,
    content.supportCard.titleHighlight,
    content.supportCard.titleEnd,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <PageBanner
        eyebrow={content.supportCard.eyebrow}
        title={fullTitle}
        subtitle={content.supportCard.subtitle}
      />
      <SupportCardMaker cardData={content.supportCard} showHeader={false} />
    </>
  );
}
