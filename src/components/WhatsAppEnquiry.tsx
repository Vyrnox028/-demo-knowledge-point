import {type FormEvent, useEffect, useState} from 'react';
import {Check, Copy, ExternalLink, MessageCircle} from 'lucide-react';
import {
  CENTRE_CONTACT,
  ENQUIRY_COURSE_OPTIONS,
  PREFERRED_TIME_OPTIONS,
} from '../data/knowledgePointData';

interface WhatsAppEnquiryProps {
  preselectedCourse: string;
}

interface FormErrors {
  studentName?: string;
  phone?: string;
}

export function WhatsAppEnquiry({preselectedCourse}: WhatsAppEnquiryProps) {
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState(
    preselectedCourse || ENQUIRY_COURSE_OPTIONS[0],
  );
  const [preferredTime, setPreferredTime] = useState(PREFERRED_TIME_OPTIONS[0]);
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedCourse && ENQUIRY_COURSE_OPTIONS.includes(preselectedCourse)) {
      setCourse(preselectedCourse);
      setPreparedMessage(null);
    }
  }, [preselectedCourse]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanedName = studentName.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const normalizedPhone =
      digitsOnly.length === 12 && digitsOnly.startsWith('91')
        ? digitsOnly.slice(2)
        : digitsOnly;

    const nextErrors: FormErrors = {};
    if (cleanedName.length < 2) {
      nextErrors.studentName = 'Enter the student or parent name.';
    }
    if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const lines = [
      `Hello Knowledge Point (Line Bazar, Purnea),`,
      `I would like to enquire about admission.`,
      `Name: ${cleanedName}`,
      `Mobile: +91 ${normalizedPhone}`,
      `Course: ${course}`,
      `Preferred batch: ${preferredTime}`,
    ];
    if (note.trim()) {
      lines.push(`Question: ${note.trim()}`);
    }
    lines.push('(Sent via Knowledge Point Demo Website)');

    setPreparedMessage(lines.join('\n'));
    setCopied(false);
  };

  const whatsappUrl = preparedMessage
    ? `https://wa.me/${CENTRE_CONTACT.whatsappDigits}?text=${encodeURIComponent(
        preparedMessage,
      )}`
    : `https://wa.me/${CENTRE_CONTACT.whatsappDigits}?text=${encodeURIComponent(
        'Hello Knowledge Point (Line Bazar, Purnea), I would like course and batch details.',
      )}`;

  const handleCopy = async () => {
    if (!preparedMessage) {
      return;
    }
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl border border-[#DCE4F0] bg-white p-5 sm:p-8">
      <div className="mb-6">
        <h3 className="text-xl font-semibold tracking-tight text-[#0F1E3D]">
          Quick WhatsApp enquiry
        </h3>
        <p className="mt-1.5 text-sm text-[#475569]">
          Fill in the details below to prepare a ready-to-send WhatsApp message
          for{' '}
          <span className="font-mono tabular-nums font-medium text-[#0F1E3D]">
            {CENTRE_CONTACT.phoneDisplay}
          </span>
          .
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="kp-student-name"
              className="mb-1.5 block text-sm font-medium text-[#0F1E3D]"
            >
              Student or parent name
            </label>
            <input
              id="kp-student-name"
              type="text"
              autoComplete="name"
              value={studentName}
              onChange={(e) => {
                setStudentName(e.target.value);
                if (errors.studentName) {
                  setErrors((prev) => ({...prev, studentName: undefined}));
                }
              }}
              placeholder="e.g. Rahul Kumar"
              className={`min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0F1E3D] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/30 ${
                errors.studentName
                  ? 'border-red-600 focus:border-red-600'
                  : 'border-[#DCE4F0] focus:border-[#1D4ED8]'
              }`}
            />
            {errors.studentName && (
              <p className="mt-1 text-xs font-medium text-red-700">
                {errors.studentName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="kp-phone"
              className="mb-1.5 block text-sm font-medium text-[#0F1E3D]"
            >
              Mobile number
            </label>
            <input
              id="kp-phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) {
                  setErrors((prev) => ({...prev, phone: undefined}));
                }
              }}
              placeholder="10-digit mobile number"
              className={`min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#0F1E3D] placeholder:font-sans placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/30 ${
                errors.phone
                  ? 'border-red-600 focus:border-red-600'
                  : 'border-[#DCE4F0] focus:border-[#1D4ED8]'
              }`}
            />
            {errors.phone && (
              <p className="mt-1 text-xs font-medium text-red-700">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="kp-course"
              className="mb-1.5 block text-sm font-medium text-[#0F1E3D]"
            >
              Class or exam track
            </label>
            <select
              id="kp-course"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-[#DCE4F0] bg-white px-3.5 py-2.5 text-sm text-[#0F1E3D] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/30"
            >
              {ENQUIRY_COURSE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="kp-time"
              className="mb-1.5 block text-sm font-medium text-[#0F1E3D]"
            >
              Preferred batch timing
            </label>
            <select
              id="kp-time"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-[#DCE4F0] bg-white px-3.5 py-2.5 text-sm text-[#0F1E3D] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/30"
            >
              {PREFERRED_TIME_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="kp-note"
            className="mb-1.5 block text-sm font-medium text-[#0F1E3D]"
          >
            Short question{' '}
            <span className="font-normal text-[#64748B]">(optional)</span>
          </label>
          <textarea
            id="kp-note"
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ask about fees, demo class, or current batch start date"
            className="w-full rounded-lg border border-[#DCE4F0] bg-white px-3.5 py-2.5 text-sm text-[#0F1E3D] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/30"
          />
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#15803D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Prepare WhatsApp message</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap px-2 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <span>Open chat directly</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </form>

      {preparedMessage && (
        <div
          className="mt-6 rounded-lg border border-[#DCE4F0] bg-[#F4F7FB] p-4"
          aria-live="polite"
        >
          <p className="text-xs font-medium text-[#15803D]">
            Ready to send to {CENTRE_CONTACT.phoneDisplay} on WhatsApp
          </p>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#0F1E3D]">
            {preparedMessage}
          </pre>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#15803D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Send on WhatsApp</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#DCE4F0] bg-white px-4 py-2.5 text-sm font-medium text-[#0F1E3D] transition-colors hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Copy message</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
