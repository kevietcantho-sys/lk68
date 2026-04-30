'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Skeleton } from '@nextui-org/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { createHttpClient, createContentApi, createGameApi } from '@lk68/api-client';
import { useApiQuery } from '@lk68/ui';
import type { Banner, Announcement, Table, CustomerService } from '@lk68/types';

const http = createHttpClient();
const contentApi = createContentApi(http);
const gameApi = createGameApi(http);

// ─── SectionHeader ───────────────────────────────────────────────────────────

function SectionHeader({
  iconSrc,
  title,
  iconClassName,
}: {
  iconSrc: string;
  title: string;
  iconClassName?: string;
}) {
  return (
    <div className="relative flex h-[100px] items-center justify-center">
      <img
        src="/images/game-header.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-full w-full object-fill"
      />
      <div className="relative z-10 flex items-center gap-2">
        <img src="/images/game-header-line-left.svg" alt="" aria-hidden className="h-[0.5rem]" />
        <img
          src={iconSrc}
          alt=""
          aria-hidden
          className={iconClassName ?? 'h-[1.6rem] w-[1.6rem] object-contain'}
        />
        <span className="gradient-text-tr font-montserrat text-[1.25rem] font-bold italic md:text-[1.125rem]">
          {title}
        </span>
        <img src="/images/game-header-line-right.svg" alt="" aria-hidden className="h-[0.5rem]" />
      </div>
    </div>
  );
}

// ─── BannerCarousel ──────────────────────────────────────────────────────────

function BannerCarousel({ banners }: { banners: Banner[] }) {
  const slides = banners.length > 0 ? banners : [
    { id: 0, title: '', image: '/images/banner-fallback.jpg' } as unknown as Banner,
  ];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative w-full overflow-hidden rounded-[0.5rem]">
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((banner, i) => (
          <div key={`${banner.id}-${i}`} className="w-full flex-shrink-0">
            <img
              src={banner.image || '/images/banner-fallback.jpg'}
              alt={banner.title || ''}
              className="aspect-[16/6] w-full object-cover md:aspect-[16/8]"
            />
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-[0.5rem] w-[0.5rem] rotate-45 border border-[#FFF6D7] transition-all ${
                i === current ? 'bg-[#FFF6D7]' : 'bg-transparent'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── CardCarousel ────────────────────────────────────────────────────────────

function CardCarousel({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: -1 | 1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => scroll(-1)}
        aria-label="Previous"
        className="bg-btn-gradient absolute left-0 top-1/2 z-20 flex h-[2.125rem] w-[2.125rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-tl-[0.25rem] rounded-br-[0.25rem] border-[0.09375rem] border-[#FFF6D7] text-white"
      >
        <ChevronLeft size={18} />
      </button>
      <div
        ref={ref}
        className="hide-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-2"
      >
        {children}
      </div>
      <button
        type="button"
        onClick={() => scroll(1)}
        aria-label="Next"
        className="bg-btn-gradient absolute right-0 top-1/2 z-20 flex h-[2.125rem] w-[2.125rem] -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-tl-[0.25rem] rounded-br-[0.25rem] border-[0.09375rem] border-[#FFF6D7] text-white"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}

// ─── AnnouncementMarquee ─────────────────────────────────────────────────────

function AnnouncementMarquee({ announcements }: { announcements: Announcement[] }) {
  if (announcements.length === 0) return null;
  const text = announcements.map((a) => a.title || a.content || '').filter(Boolean).join('   •   ');

  return (
    <div className="flex items-center gap-2 rounded-[0.25rem] bg-[#0D141C] px-3 py-2 ring-1 ring-inset ring-[rgb(146_82_7)]">
      <img src="/images/ico-announcement.svg" alt="" aria-hidden className="h-4 w-4 flex-shrink-0" />
      <div className="overflow-hidden">
        <div className="animate-marquee whitespace-nowrap text-sm text-[#FFF6D7]">
          {text}
        </div>
      </div>
    </div>
  );
}

// ─── GameCard ────────────────────────────────────────────────────────────────

function GameCardCockfight({ table }: { table: Table }) {
  const router = useRouter();
  const t = useTranslations('common');
  const tGame = useTranslations('game');

  return (
    <div className="relative w-full px-2 pb-4 pt-3">
      <div className="home-card-shadow relative w-full overflow-hidden rounded-[0.5rem] border border-[rgb(146_82_7)] bg-[#0D141C]">
        <div className="game-banner relative h-[8rem] md:h-[7rem]">
          <div className="game-banner-mask" />
          <div className="relative z-10 flex h-full items-center justify-around px-4 pt-3">
            <div className="flex flex-col items-center gap-1">
              <img src="/images/meron.png" alt={tGame('meron')} className="h-[3.5rem] object-contain" />
              <span className="font-montserrat text-xs font-bold italic text-red-400">
                {tGame('meron')}
              </span>
            </div>
            <div className="gradient-text-tr font-montserrat text-2xl font-bold italic">VS</div>
            <div className="flex flex-col items-center gap-1">
              <img src="/images/wala.png" alt={tGame('wala')} className="h-[3.5rem] object-contain" />
              <span className="font-montserrat text-xs font-bold italic text-blue-300">
                {tGame('wala')}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2">
        <div className="bg-btn-gradient-lg pointer-events-auto rounded-md border border-[#FFF6D7] px-3 py-0.5 font-montserrat text-xs font-bold text-[#FFF6D7]">
          {table.name}
        </div>
      </div>

      <button
        type="button"
        onClick={() => router.push(`/game?tableId=${table.id}`)}
        className="bg-btn-gradient-lg absolute bottom-0 left-1/2 z-10 -translate-x-1/2 rounded-tl-[0.5rem] rounded-br-[0.5rem] border border-[#FFF6D7] px-4 py-1 font-montserrat text-xs font-bold uppercase text-[#FFF6D7]"
      >
        {t('playNow')}
      </button>
    </div>
  );
}

function GameCardSicbo({ table }: { table: Table }) {
  const router = useRouter();
  const t = useTranslations('common');
  const startedAt = table.started_at ? new Date(table.started_at) : null;
  const startedLabel = startedAt
    ? `${startedAt.toLocaleDateString()} ${startedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    : '';

  return (
    <div className="home-card-shadow relative w-full overflow-hidden rounded-[0.5rem] border border-[rgb(146_82_7)] bg-[#0D141C]">
      <div
        className="relative h-[7.5625rem] bg-cover bg-center md:h-[6.5rem]"
        style={{ backgroundImage: 'url(/images/dice-bg.jpg)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40" />
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-[rgb(146_82_7)] px-3 py-2">
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-[#FFF6D7]">{table.name}</div>
          {startedLabel && (
            <div className="truncate text-[0.6875rem] text-[#FFF6D7]/60">{startedLabel}</div>
          )}
        </div>
        <button
          type="button"
          onClick={() => router.push(`/game?tableId=${table.id}`)}
          className="bg-btn-gradient-lg flex h-[2rem] flex-shrink-0 items-center justify-center rounded-tl-[0.5rem] rounded-br-[0.5rem] border border-[#FFF6D7] px-3 text-xs font-bold uppercase text-[#FFF6D7]"
        >
          {t('playNow')}
        </button>
      </div>
    </div>
  );
}

// ─── HotGames Section ────────────────────────────────────────────────────────

function HotGamesSection() {
  const tHome = useTranslations('home');
  const tCommon = useTranslations('common');
  const dealers = [
    '/images/sport-game-dealer-1.png',
    '/images/sport-game-dealer-2.png',
    '/images/sport-game-dealer-3.png',
  ];

  return (
    <div className="hidden flex-col gap-4 md:flex">
      <SectionHeader
        iconSrc="/images/game-header-fire.svg"
        title={tHome('hotGamesTitle')}
        iconClassName="h-[1.5rem] w-[1.5rem] object-contain"
      />

      <div className="grid grid-cols-2 gap-4">
        {/* Sport */}
        <div
          className="home-card-shadow relative overflow-hidden rounded-[0.5rem] border border-[rgb(146_82_7)] bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/sport-table-bg.png)' }}
        >
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 flex h-full items-center gap-3 p-4">
            <img
              src="/images/football-man.png"
              alt=""
              aria-hidden
              className="h-[7.5rem] w-auto flex-shrink-0 object-contain"
            />
            <div className="min-w-0 flex-1">
              <div className="font-montserrat text-xs font-bold uppercase text-[#FFF6D7]/80">
                {tHome('sportLabel')}
              </div>
              <div className="gradient-text-tr font-montserrat text-base font-bold italic">
                {tHome('sportHeadline')}
              </div>
              <p className="mt-1 text-[0.6875rem] text-[#FFF6D7]/70">
                {tHome('sportDescription')}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <img
                  src="/images/company-wbet.png"
                  alt=""
                  aria-hidden
                  className="h-5 object-contain"
                />
                <img
                  src="/images/sport-ball-cup.png"
                  alt=""
                  aria-hidden
                  className="h-5 object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Casino */}
        <div className="home-card-shadow relative overflow-hidden rounded-[0.5rem] border border-[rgb(146_82_7)] bg-[#0D141C]">
          <div className="flex h-full flex-col p-3">
            <div className="font-montserrat text-xs font-bold uppercase text-[#FFF6D7]/80">
              {tHome('casinoLabel')}
            </div>
            <div className="mt-2 grid flex-1 grid-cols-3 gap-2">
              {dealers.map((src, i) => (
                <div
                  key={i}
                  className="relative overflow-hidden rounded-[0.375rem] border border-[rgb(146_82_7)]/60 bg-black/30"
                >
                  <img src={src} alt="" aria-hidden className="h-full w-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-1 text-center">
                    <span className="text-[0.625rem] font-bold uppercase text-[#FFF6D7]">
                      {tCommon('comingSoon')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Customer Service FAB ────────────────────────────────────────────────────

function CustomerServiceFAB({ contacts }: { contacts: CustomerService[] }) {
  const t = useTranslations('home');
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t('customerServiceTitle')}
        className="fixed bottom-[6rem] left-2 z-40 flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full border border-[#FFF6D7]/40 bg-white/5 backdrop-blur-sm transition hover:bg-white/10 md:bottom-[5%] md:h-[4.5rem] md:w-[4.5rem]"
      >
        <span className="flex h-[2.25rem] w-[2.25rem] items-center justify-center rounded-full bg-green-500 md:h-[3rem] md:w-[3rem]">
          <img
            src="/images/customer-service.svg"
            alt=""
            aria-hidden
            className="h-[1.25rem] w-[1.25rem] md:h-[1.5rem] md:w-[1.5rem]"
          />
        </span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 md:items-center"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-[26rem] rounded-t-[0.75rem] border border-[rgb(146_82_7)] bg-[#0D141C] p-4 md:rounded-[0.75rem]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="gradient-text-tr font-montserrat text-base font-bold italic">
                {t('customerServiceTitle')}
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-[#FFF6D7]/60 hover:text-[#FFF6D7]"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            {contacts.length === 0 ? (
              <p className="py-4 text-center text-sm text-[#FFF6D7]/60">—</p>
            ) : (
              <ul className="flex flex-col gap-2">
                {contacts.map((c) => (
                  <li key={c.id}>
                    <a
                      href={c.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-[0.25rem] border border-[rgb(146_82_7)] bg-[#15161B] px-3 py-2 text-sm text-[#FFF6D7] hover:bg-[#1f2128]"
                    >
                      <span className="font-medium">{c.name}</span>
                      <span className="text-xs text-[#FFF6D7]/60">{c.type}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </>
  );
}

// ─── HomePage ────────────────────────────────────────────────────────────────

export default function HomePage() {
  const tHome = useTranslations('home');

  const { data: banners, isLoading: bannersLoading } = useApiQuery<Banner[]>(
    () => contentApi.getBanners() as unknown as Promise<Banner[]>,
    [],
  );

  const { data: announcementsData } = useApiQuery<{ list: Announcement[] }>(
    () =>
      contentApi.getAnnouncements({ limit: 5 }) as unknown as Promise<{
        list: Announcement[];
      }>,
    [],
  );

  const { data: cockfightTables, isLoading: cockfightLoading } = useApiQuery<Table[]>(
    () => gameApi.getTables({ type: 'cockfight' }) as unknown as Promise<Table[]>,
    [],
  );

  const { data: sicboTables, isLoading: sicboLoading } = useApiQuery<Table[]>(
    () => gameApi.getTables({ type: 'sicbo' }) as unknown as Promise<Table[]>,
    [],
  );

  const { data: customerService } = useApiQuery<CustomerService[]>(
    () => contentApi.getCustomerService() as unknown as Promise<CustomerService[]>,
    [],
  );

  const cockfightList = useMemo(() => cockfightTables ?? [], [cockfightTables]);
  const sicboList = useMemo(() => sicboTables ?? [], [sicboTables]);

  return (
    <div className="home-bg relative mx-auto w-full">
      <img
        src="/images/main-bg.jpg"
        alt=""
        aria-hidden
        className="unauth-bg pointer-events-none absolute inset-0 h-full w-full select-none object-cover md:hidden"
      />

      <div className="relative mx-auto flex w-full max-w-[51.875rem] flex-col gap-4 px-3 pt-3 md:px-4 md:pt-6">
        {bannersLoading ? (
          <Skeleton className="aspect-[16/6] w-full rounded-[0.5rem] md:aspect-[16/8]" />
        ) : (
          <BannerCarousel banners={banners ?? []} />
        )}

        <AnnouncementMarquee announcements={announcementsData?.list ?? []} />

        {/* Cockfight */}
        <section className="flex flex-col gap-3">
          <SectionHeader
            iconSrc="/images/game-header-fire.svg"
            title={tHome('cockfightTitle')}
          />
          {cockfightLoading ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[10.5rem] w-full rounded-[0.5rem]" />
              ))}
            </div>
          ) : cockfightList.length === 0 ? (
            <p className="py-4 text-center text-sm text-[#FFF6D7]/60">{tHome('noAnnouncements')}</p>
          ) : (
            <CardCarousel>
              {cockfightList.map((table) => (
                <div
                  key={table.id}
                  className="w-full flex-shrink-0 snap-start md:w-[calc((100%-1.5rem)/3)]"
                >
                  <GameCardCockfight table={table} />
                </div>
              ))}
            </CardCarousel>
          )}
        </section>

        {/* Sicbo */}
        <section className="flex flex-col gap-3">
          <SectionHeader
            iconSrc="/images/game-header-poker.png"
            title={tHome('sicboTitle')}
          />
          {sicboLoading ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[10.5rem] w-full rounded-[0.5rem]" />
              ))}
            </div>
          ) : sicboList.length === 0 ? (
            <p className="py-4 text-center text-sm text-[#FFF6D7]/60">{tHome('noAnnouncements')}</p>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {sicboList.map((table) => (
                <GameCardSicbo key={table.id} table={table} />
              ))}
            </div>
          )}
        </section>

        {/* Hot Games (desktop only) */}
        <HotGamesSection />

        {/* Footer */}
        <footer className="flex w-full flex-col items-center pb-6 pt-10 md:pb-6 md:pt-6">
          <p className="text-center text-[0.6875rem] text-[#FFF6D7]/40">
            {tHome('footerCopyright')}
          </p>
        </footer>
      </div>

      <CustomerServiceFAB contacts={customerService ?? []} />
    </div>
  );
}
