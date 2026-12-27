import {useEffect, useRef, useState} from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {ExternalLink, MapPin, RotateCw} from 'lucide-react';
import {CENTRE_CONTACT} from '../data/knowledgePointData';

interface ResolvedPlace {
  lat: number;
  lng: number;
  displayName: string;
  formattedAddress: string;
}

const TARGET_QUERY = 'Line Bazar, Purnea, Bihar, India';

function isQuotaError(err: unknown): boolean {
  const text = String(err ?? '');
  return (
    text.includes('429') ||
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('QuotaExceeded') ||
    text.includes('OverQuotaMapError')
  );
}

function ResolvedMapView({
  retryToken,
  onResolved,
  onLookupError,
}: {
  retryToken: number;
  onResolved: (place: ResolvedPlace | null) => void;
  onLookupError: (message: string | null) => void;
}) {
  const placesLib = useMapsLibrary('places');
  const [place, setPlace] = useState<ResolvedPlace | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const onResolvedRef = useRef(onResolved);
  const onLookupErrorRef = useRef(onLookupError);
  onResolvedRef.current = onResolved;
  onLookupErrorRef.current = onLookupError;

  const inFlightRef = useRef<{key: string; promise: Promise<ResolvedPlace | null>} | null>(
    null,
  );
  const lastFetchedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!placesLib) {
      return;
    }

    const requestKey = `${TARGET_QUERY}#${retryToken}`;
    if (lastFetchedKeyRef.current === requestKey) {
      return;
    }

    let cancelled = false;
    setLoading(true);
    setErrorMsg(null);
    onLookupErrorRef.current(null);

    const runLookup = async (): Promise<ResolvedPlace | null> => {
      const response = await placesLib.Place.searchByText({
        textQuery: TARGET_QUERY,
        fields: ['location', 'displayName', 'formattedAddress'],
        maxResultCount: 1,
      });

      const firstPlace = response.places?.[0];
      const location = firstPlace?.location;
      if (!location) {
        return null;
      }

      const lat = typeof location.lat === 'function' ? location.lat() : Number(location.lat);
      const lng = typeof location.lng === 'function' ? location.lng() : Number(location.lng);

      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        return null;
      }

      return {
        lat,
        lng,
        displayName: firstPlace?.displayName || CENTRE_CONTACT.locality,
        formattedAddress: firstPlace?.formattedAddress || `${CENTRE_CONTACT.locality}, ${CENTRE_CONTACT.stateLine}`,
      };
    };

    const activePromise =
      inFlightRef.current?.key === requestKey
        ? inFlightRef.current.promise
        : runLookup();

    if (inFlightRef.current?.key !== requestKey) {
      inFlightRef.current = {key: requestKey, promise: activePromise};
    }

    activePromise
      .then((resolved) => {
        if (cancelled) {
          return;
        }
        lastFetchedKeyRef.current = requestKey;
        if (!resolved) {
          const msg = 'Could not load the live map pin for Line Bazar, Purnea.';
          setPlace(null);
          setErrorMsg(msg);
          onResolvedRef.current(null);
          onLookupErrorRef.current(msg);
        } else {
          setPlace(resolved);
          setErrorMsg(null);
          onResolvedRef.current(resolved);
          onLookupErrorRef.current(null);
        }
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (cancelled) {
          return;
        }
        lastFetchedKeyRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        const msg = isQuotaError(err)
          ? 'Live map quota reached. You can still open directions directly in Google Maps.'
          : 'Live map is temporarily unavailable. Use the Google Maps link for directions.';
        setPlace(null);
        setErrorMsg(msg);
        onResolvedRef.current(null);
        onLookupErrorRef.current(msg);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, retryToken]);

  if (loading) {
    return (
      <div className="flex h-[340px] sm:h-[400px] lg:h-[440px] w-full flex-col items-center justify-center rounded-xl border border-[#DCE4F0] bg-[#F4F7FB] px-6 text-center">
        <MapPin className="mb-3 h-7 w-7 text-[#1D4ED8]" aria-hidden="true" />
        <p className="text-sm font-medium text-[#0F1E3D]">
          Loading live Google Map for Line Bazar, Purnea
        </p>
        <p className="mt-1 text-xs text-[#64748B]">Resolving location details</p>
      </div>
    );
  }

  if (errorMsg || !place) {
    return (
      <div className="flex h-[340px] sm:h-[400px] lg:h-[440px] w-full flex-col items-center justify-center rounded-xl border border-[#DCE4F0] bg-[#F4F7FB] px-6 text-center">
        <MapPin className="mb-3 h-7 w-7 text-[#1D4ED8]" aria-hidden="true" />
        <p className="max-w-sm text-sm font-medium text-[#0F1E3D]">
          {errorMsg || 'Unable to display map preview right now.'}
        </p>
        <p className="mt-1.5 text-xs text-[#64748B]">
          Line Bazar, Purnea · Exact street landmark is a demo placeholder
        </p>
        <a
          href={CENTRE_CONTACT.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${place.lat},${place.lng}`,
  )}`;

  return (
    <div className="h-[340px] sm:h-[400px] lg:h-[440px] w-full overflow-hidden rounded-xl border border-[#DCE4F0] bg-[#F4F7FB]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultZoom={15}
        center={{lat: place.lat, lng: place.lng}}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{width: '100%', height: '100%'}}
      >
        <AdvancedMarker
          ref={markerRef}
          position={{lat: place.lat, lng: place.lng}}
          title={`${CENTRE_CONTACT.name} — ${CENTRE_CONTACT.locality} (Demo location)`}
          onClick={() => setInfoOpen(true)}
        >
          <Pin
            background="#1D4ED8"
            borderColor="#0F1E3D"
            glyphColor="#FFFFFF"
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-left text-[#0F1E3D]">
              <p className="text-sm font-semibold">{CENTRE_CONTACT.name}</p>
              <p className="mt-0.5 text-xs text-[#475569]">
                {place.formattedAddress}
              </p>
              <p className="mt-1 text-[11px] text-[#64748B]">
                Area pin · Exact building is a demo placeholder
              </p>
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] underline underline-offset-2"
              >
                <span>Get directions</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function LocationMap({quotaExceeded}: {quotaExceeded: boolean}) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);

  const directionsUrl = resolvedPlace
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${resolvedPlace.lat},${resolvedPlace.lng}`,
      )}`
    : CENTRE_CONTACT.mapsDirectionsUrl;

  return (
    <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-6 lg:col-span-5">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#1D4ED8]">
            Location · Demo Preview
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F1E3D] sm:text-3xl">
            Visit us in Line Bazar, Purnea
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
            The live map highlights the Line Bazar locality in Purnea. Replace
            the placeholder landmark below with the exact floor and building
            name before going live.
          </p>

          <dl className="mt-6 space-y-4 border-t border-[#DCE4F0] pt-6 text-sm">
            <div>
              <dt className="text-xs font-medium text-[#64748B]">
                Street Address (Demo placeholder)
              </dt>
              <dd className="mt-1 font-medium text-[#0F1E3D]">
                {CENTRE_CONTACT.addressPlaceholder}
              </dd>
            </div>

            {resolvedPlace && (
              <div>
                <dt className="text-xs font-medium text-[#64748B]">
                  Live Map Area Match
                </dt>
                <dd className="mt-1 text-[#334155]">
                  {resolvedPlace.formattedAddress}
                </dd>
              </div>
            )}

            <div>
              <dt className="text-xs font-medium text-[#64748B]">
                Visiting Hours (Demo placeholder)
              </dt>
              <dd className="mt-1 font-mono text-[13px] tabular-nums text-[#334155]">
                {CENTRE_CONTACT.officeHoursPlaceholder}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-[#64748B]">Phone</dt>
              <dd className="mt-1">
                <a
                  href={CENTRE_CONTACT.phoneTel}
                  className="font-mono text-[15px] font-medium tabular-nums text-[#1D4ED8] hover:text-[#1E40AF] hover:underline"
                >
                  {CENTRE_CONTACT.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          {lookupError && apiKey && !quotaExceeded && (
            <button
              type="button"
              onClick={() => setRetryToken((prev) => prev + 1)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#DCE4F0] bg-white px-4 py-2.5 text-sm font-medium text-[#0F1E3D] transition-colors hover:bg-[#F4F7FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              <RotateCw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Retry map</span>
            </button>
          )}
        </div>
      </div>

      <div className="lg:col-span-7">
        {!apiKey || quotaExceeded ? (
          <div className="flex h-[340px] sm:h-[400px] lg:h-[440px] w-full flex-col items-center justify-center rounded-xl border border-[#DCE4F0] bg-[#F4F7FB] px-6 text-center">
            <MapPin className="mb-3 h-7 w-7 text-[#1D4ED8]" aria-hidden="true" />
            <p className="max-w-sm text-sm font-medium text-[#0F1E3D]">
              {quotaExceeded
                ? 'Live Google Map quota reached for this preview.'
                : 'Google Maps API key is not configured for this preview.'}
            </p>
            <p className="mt-1.5 text-xs text-[#64748B]">
              Line Bazar, Purnea, Bihar · Open directions directly in Google Maps
            </p>
            <a
              href={CENTRE_CONTACT.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF]"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <APIProvider
            apiKey={apiKey}
            libraries={['places', 'marker']}
            language="en"
            region="IN"
          >
            <ResolvedMapView
              retryToken={retryToken}
              onResolved={setResolvedPlace}
              onLookupError={setLookupError}
            />
          </APIProvider>
        )}
      </div>
    </div>
  );
}
