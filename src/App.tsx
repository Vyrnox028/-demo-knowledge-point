import {useEffect, useState} from 'react';
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {LocationMap} from './components/LocationMap';
import {WhatsAppEnquiry} from './components/WhatsAppEnquiry';
import {
  BATCH_TIMINGS,
  CENTRE_CONTACT,
  COURSES,
  type CourseTrackId,
  ENQUIRY_COURSE_OPTIONS,
  HERO_MEDIA,
  RESULT_PLACEHOLDERS,
  TRACK_FILTERS,
  WHY_CHOOSE_POINTS,
} from './data/knowledgePointData';

const TRACK_TO_ENQUIRY_OPTION: Record<CourseTrackId, string> = {
  foundation: ENQUIRY_COURSE_OPTIONS[0],
  boards: ENQUIRY_COURSE_OPTIONS[1],
  neet: ENQUIRY_COURSE_OPTIONS[3],
  jee: ENQUIRY_COURSE_OPTIONS[4],
};

function SafeImage({
  src,
  alt,
  className,
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className: string;
  fallbackTitle: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFF6FF] via-[#F4F7FB] to-[#DBEAFE] px-6 text-center ${className}`}
      >
        <BookOpen className="mb-3 h-9 w-9 text-[#1D4ED8]" aria-hidden="true" />
        <p className="text-sm font-medium text-[#0F1E3D]">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-[#64748B]">
          Knowledge Point · Line Bazar, Purnea
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function App() {
  const [courseFilter, setCourseFilter] = useState<'all' | CourseTrackId>('all');
  const [batchFilter, setBatchFilter] = useState<'all' | CourseTrackId>('all');
  const [selectedEnquiryCourse, setSelectedEnquiryCourse] = useState(
    ENQUIRY_COURSE_OPTIONS[0],
  );
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const visibleCourses =
    courseFilter === 'all'
      ? COURSES
      : COURSES.filter((item) => item.track === courseFilter);

  const visibleBatches =
    batchFilter === 'all'
      ? BATCH_TIMINGS
      : BATCH_TIMINGS.filter((item) => item.track === batchFilter);

  const handleEnquireCourse = (track: CourseTrackId) => {
    setSelectedEnquiryCourse(TRACK_TO_ENQUIRY_OPTION[track]);
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const quickWaUrl = `https://wa.me/${CENTRE_CONTACT.whatsappDigits}?text=${encodeURIComponent(
    'Hello Knowledge Point (Line Bazar, Purnea), I would like course and batch details.',
  )}`;

  return (
    <div className="min-h-screen bg-white pb-14 text-[#0F1E3D] md:pb-0">
      {gmpQuotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Top Bar Contract: Brand wordmark — 4 concise links — 1 primary action */}
      <header className="sticky top-0 z-40 border-b border-[#DCE4F0] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 md:h-16">
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 font-display text-lg font-bold tracking-tight text-[#0F1E3D]"
          >
            Knowledge Point
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#475569] md:flex"
          >
            <a
              href="#courses"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1D4ED8] hover:underline underline-offset-4"
            >
              Courses
            </a>
            <a
              href="#timings"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1D4ED8] hover:underline underline-offset-4"
            >
              Timings
            </a>
            <a
              href="#results"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1D4ED8] hover:underline underline-offset-4"
            >
              Results
            </a>
            <a
              href="#location"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1D4ED8] hover:underline underline-offset-4"
            >
              Location
            </a>
          </nav>

          <a
            href={CENTRE_CONTACT.phoneTel}
            className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] md:min-h-[40px] md:text-sm"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Call now</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="border-b border-[#DCE4F0] bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-16">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-medium text-[#1D4ED8] sm:text-sm">
                  <span>Demo</span>
                  <span aria-hidden="true" className="mx-2 text-[#94A3B8]">
                    ·
                  </span>
                  <span className="text-[#475569]">
                    Line Bazar, Purnea, Bihar
                  </span>
                </p>

                <h1 className="mt-4 text-[clamp(2rem,4.4vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-[#0F1E3D]">
                  Focused coaching for Classes 8–12, NEET and JEE.
                </h1>

                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#475569] sm:text-base">
                  Structured classroom teaching, weekly test practice, and clear
                  doubt-clearing support for students and families in Purnea.
                  Sample timings, results, and address lines on this demo page
                  are clearly marked placeholders.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                  <a
                    href={CENTRE_CONTACT.phoneTel}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Call now · {CENTRE_CONTACT.phoneDisplay}</span>
                  </a>

                  <a
                    href="#enquiry"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap px-1 text-sm font-medium text-[#0F1E3D] transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    <span>Enquire on WhatsApp</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#DCE4F0] bg-[#F4F7FB] lg:aspect-auto lg:h-full lg:min-h-[380px]">
                  <SafeImage
                    src={HERO_MEDIA.primary}
                    alt={HERO_MEDIA.primaryAlt}
                    fallbackTitle="Classroom teaching & exam preparation"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column summary strip below hero split */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#DCE4F0] pt-8 md:mt-14 md:grid-cols-4 md:gap-8">
              <div>
                <p className="font-mono text-xl font-medium tabular-nums text-[#0F1E3D] sm:text-2xl">
                  8–12
                </p>
                <p className="mt-1 text-xs text-[#64748B] sm:text-sm">
                  Foundation &amp; board classes
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-[#0F1E3D] sm:text-2xl">
                  NEET / JEE
                </p>
                <p className="mt-1 text-xs text-[#64748B] sm:text-sm">
                  Medical &amp; engineering tracks
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-[#0F1E3D] sm:text-2xl">
                  Line Bazar
                </p>
                <p className="mt-1 text-xs text-[#64748B] sm:text-sm">
                  Purnea, Bihar
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-[#1D4ED8] sm:text-2xl">
                  Demo
                </p>
                <p className="mt-1 text-xs text-[#64748B] sm:text-sm">
                  Preview with placeholders
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section id="courses" className="scroll-mt-16 bg-white py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-medium text-[#1D4ED8]">
                  Academic Programmes
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F1E3D] sm:text-3xl">
                  Courses for school boards and competitive exams
                </h2>
              </div>

              {/* Interactive filter tabs */}
              <div
                role="tablist"
                aria-label="Filter courses by track"
                className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#F4F7FB] p-1"
              >
                {TRACK_FILTERS.map((tab) => {
                  const active = courseFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCourseFilter(tab.id)}
                      className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                        active
                          ? 'bg-white text-[#0F1E3D] shadow-sm'
                          : 'text-[#475569] hover:text-[#0F1E3D]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
              {visibleCourses.map((course) => {
                const isWide =
                  courseFilter === 'all' && Boolean(course.featured);
                return (
                  <article
                    key={course.id}
                    className={`flex flex-col justify-between rounded-xl border border-[#DCE4F0] bg-white p-6 transition-colors hover:border-[#1D4ED8]/45 ${
                      isWide ? 'md:col-span-7' : 'md:col-span-5'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 text-xs text-[#64748B]">
                        <span className="font-mono tabular-nums text-[#1D4ED8]">
                          {course.code}
                        </span>
                        <span>{course.classesLabel}</span>
                      </div>

                      <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#0F1E3D]">
                        {course.title}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-[#334155]">
                        {course.subjects}
                      </p>

                      <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
                        {course.focus}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#DCE4F0] pt-4">
                      <p className="text-xs text-[#64748B]">
                        {course.scheduleSummary}
                      </p>
                      <p className="mt-1 text-xs text-[#64748B]">
                        {course.feePlaceholder}
                      </p>

                      <button
                        type="button"
                        onClick={() => handleEnquireCourse(course.track)}
                        className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#1D4ED8] transition-colors hover:text-[#1E40AF] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                      >
                        <span>Enquire on WhatsApp</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}

              {/* Secondary study spotlight */}
              <div className="overflow-hidden rounded-xl border border-[#DCE4F0] bg-[#F4F7FB] md:col-span-12">
                <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
                  <div className="aspect-[4/3] w-full md:col-span-5 md:aspect-auto">
                    <SafeImage
                      src={HERO_MEDIA.secondary}
                      alt={HERO_MEDIA.secondaryAlt}
                      fallbackTitle="NCERT study material & test series"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 md:col-span-7 md:p-10">
                    <p className="text-xs font-medium text-[#1D4ED8]">
                      Demo Placeholder · Study Support
                    </p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#0F1E3D] sm:text-2xl">
                      Printed notes, chapter sheets, and mock test papers
                    </h3>
                    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#475569]">
                      Confirm exact study material details, library access, and
                      scholarship test dates when finalizing this website for
                      Knowledge Point.
                    </p>
                    <div className="mt-6">
                      <a
                        href="#enquiry"
                        className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#DCE4F0] bg-white px-5 py-2.5 text-sm font-medium text-[#0F1E3D] transition-colors hover:border-[#1D4ED8]/40 hover:text-[#1D4ED8]"
                      >
                        <span>Ask about syllabus &amp; fees</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section
          id="why-us"
          className="scroll-mt-16 border-y border-[#DCE4F0] bg-[#F4F7FB] py-14 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#1D4ED8]">
                Why Choose Us
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F1E3D] sm:text-3xl">
                Built around steady daily practice and clear communication
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#DCE4F0] pt-8 md:grid-cols-2">
              {WHY_CHOOSE_POINTS.map((point) => (
                <div
                  key={point.number}
                  className="border-b border-[#DCE4F0] pb-8 md:last:border-b-0 md:[&:nth-last-child(2)]:border-b-0"
                >
                  <p className="font-mono text-xs font-medium tabular-nums text-[#1D4ED8]">
                    {point.number}.
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-[#0F1E3D]">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">
                    {point.description}
                  </p>
                  <p className="mt-3 text-xs text-[#64748B]">{point.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Batch Timings Section */}
        <section id="timings" className="scroll-mt-16 bg-white py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-medium text-[#1D4ED8]">
                  Batch Timings · Demo Placeholders
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F1E3D] sm:text-3xl">
                  Sample classroom schedule
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[#475569]">
                  All slots below are placeholder demo timings. Call{' '}
                  <a
                    href={CENTRE_CONTACT.phoneTel}
                    className="font-mono tabular-nums font-medium text-[#1D4ED8] hover:underline"
                  >
                    {CENTRE_CONTACT.phoneDisplay}
                  </a>{' '}
                  to confirm current active batches.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter batch timings"
                className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#F4F7FB] p-1"
              >
                {TRACK_FILTERS.map((tab) => {
                  const active = batchFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setBatchFilter(tab.id)}
                      className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                        active
                          ? 'bg-white text-[#0F1E3D] shadow-sm'
                          : 'text-[#475569] hover:text-[#0F1E3D]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 overflow-x-auto rounded-xl border border-[#DCE4F0]">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead className="border-b border-[#DCE4F0] bg-[#F4F7FB] text-xs font-medium text-[#475569]">
                  <tr>
                    <th className="px-5 py-3.5">Batch</th>
                    <th className="px-5 py-3.5">Days</th>
                    <th className="px-5 py-3.5">Time Slot</th>
                    <th className="px-5 py-3.5">Focus</th>
                    <th className="px-5 py-3.5">Label</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE4F0] bg-white">
                  {visibleBatches.map((row) => (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-[#F4F7FB]/60"
                    >
                      <td className="px-5 py-4 font-medium text-[#0F1E3D]">
                        {row.batchName}
                      </td>
                      <td className="px-5 py-4 text-[#475569]">{row.days}</td>
                      <td className="whitespace-nowrap px-5 py-4 font-mono text-[13px] tabular-nums text-[#0F1E3D]">
                        {row.timeSlot}
                      </td>
                      <td className="px-5 py-4 text-[#475569]">{row.focus}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-xs text-[#64748B]">
                        {row.statusPlaceholder}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section
          id="results"
          className="scroll-mt-16 border-y border-[#DCE4F0] bg-[#F4F7FB] py-14 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#1D4ED8]">
                  Results · Demo Placeholders
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F1E3D] sm:text-3xl">
                  Student achievements showcase
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">
                  No unverified scores are displayed in this demo. Replace these
                  placeholder slots with real student names, photos, and
                  verified board or entrance results before publishing.
                </p>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {RESULT_PLACEHOLDERS.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-[#DCE4F0] bg-white p-5"
                >
                  <div>
                    <p className="text-xs text-[#64748B]">
                      <span>{item.exam}</span>
                      <span aria-hidden="true" className="mx-1.5 text-[#CBD5E1]">
                        ·
                      </span>
                      <span className="font-mono tabular-nums">
                        {item.yearLabel}
                      </span>
                    </p>
                    <p className="mt-4 font-mono text-lg font-medium tabular-nums text-[#1D4ED8]">
                      {item.scorePlaceholder}
                    </p>
                    <h3 className="mt-2 text-base font-semibold text-[#0F1E3D]">
                      {item.studentLabel}
                    </h3>
                  </div>

                  <p className="mt-4 border-t border-[#DCE4F0] pt-3 text-xs text-[#64748B]">
                    {item.note}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WhatsApp Enquiry Section */}
        <section id="enquiry" className="scroll-mt-16 bg-white py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#1D4ED8]">
                  Admissions &amp; Enquiry
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F1E3D] sm:text-3xl">
                  Speak with the centre or send a WhatsApp message
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
                  Ask about upcoming batch dates, class strength, or fee
                  structure. Both phone calls and WhatsApp messages connect to
                  the same listed number.
                </p>

                <div className="mt-8 space-y-5 border-t border-[#DCE4F0] pt-6">
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">
                      Direct Phone Call
                    </p>
                    <a
                      href={CENTRE_CONTACT.phoneTel}
                      className="mt-1 inline-flex min-h-[44px] items-center gap-2 font-mono text-lg font-medium tabular-nums text-[#1D4ED8] hover:text-[#1E40AF] hover:underline"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{CENTRE_CONTACT.phoneDisplay}</span>
                    </a>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#64748B]">
                      WhatsApp Direct
                    </p>
                    <a
                      href={quickWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex min-h-[44px] items-center gap-2 font-mono text-base font-medium tabular-nums text-[#15803D] hover:text-[#166534] hover:underline"
                    >
                      <MessageCircle
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{CENTRE_CONTACT.phoneDisplay}</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#64748B]">
                      Office Hours (Demo placeholder)
                    </p>
                    <p className="mt-1 font-mono text-sm tabular-nums text-[#334155]">
                      {CENTRE_CONTACT.officeHoursPlaceholder}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <WhatsAppEnquiry preselectedCourse={selectedEnquiryCourse} />
              </div>
            </div>
          </div>
        </section>

        {/* Location Map Section */}
        <section
          id="location"
          className="scroll-mt-16 border-t border-[#DCE4F0] bg-[#F4F7FB] py-14 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <LocationMap quotaExceeded={gmpQuotaExceeded} />
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#DCE4F0] bg-white py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="font-display text-base font-bold text-[#0F1E3D]">
                Knowledge Point
              </p>
              <p className="mt-1 text-xs text-[#64748B]">
                Line Bazar, Purnea, Bihar · {CENTRE_CONTACT.phoneDisplay}
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#475569]"
            >
              <a href="#courses" className="hover:text-[#1D4ED8]">
                Courses
              </a>
              <a href="#timings" className="hover:text-[#1D4ED8]">
                Timings
              </a>
              <a href="#results" className="hover:text-[#1D4ED8]">
                Results
              </a>
              <a href="#enquiry" className="hover:text-[#1D4ED8]">
                WhatsApp
              </a>
              <a href="#location" className="hover:text-[#1D4ED8]">
                Location
              </a>
            </nav>
          </div>

          <div className="mt-6 border-t border-[#DCE4F0] pt-6 text-xs leading-relaxed text-[#64748B]">
            <p>
              <strong className="font-medium text-[#0F1E3D]">Demo Notice:</strong>{' '}
              This single-page website is a demo preview for Knowledge Point,
              Line Bazar, Purnea. Batch timings, fees, street landmark, office
              hours, and student result cards are placeholders and must be
              replaced with verified details before launch.
            </p>
            <p className="mt-2">
              Interactive map features are powered by Google Maps and are
              subject to the{' '}
              <a
                href="https://maps.google.com/help/terms_maps/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#0F1E3D]"
              >
                Google Maps End User Additional Terms of Service
              </a>
              .
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile-only sticky thumb bar (56px + 48px header = 104px, <=15% mobile height) */}
      <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#DCE4F0] bg-white/95 backdrop-blur-sm md:hidden">
        <div className="grid h-14 grid-cols-2 divide-x divide-[#DCE4F0]">
          <a
            href={CENTRE_CONTACT.phoneTel}
            className="flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap text-sm font-medium text-[#1D4ED8] active:bg-[#F4F7FB]"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Call now</span>
          </a>
          <a
            href="#enquiry"
            className="flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap text-sm font-medium text-[#15803D] active:bg-[#F4F7FB]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
