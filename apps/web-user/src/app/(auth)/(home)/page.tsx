'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Card, CardBody, Chip, Skeleton } from '@nextui-org/react';
import { Volume2, Users, Swords, Dice5 } from 'lucide-react';
import { createHttpClient, createContentApi, createGameApi } from '@lk68/api-client';
import { useApiQuery } from '@lk68/ui';
import type { Banner, Announcement, Table } from '@lk68/types';

const http = createHttpClient();
const contentApi = createContentApi(http);
const gameApi = createGameApi(http);

function BannerCarousel({ banners }: { banners: Banner[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [banners.length]);

  if (banners.length === 0) return null;

  return (
    <div className="relative w-full overflow-hidden rounded-xl">
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner) => (
          <div key={banner.id} className="w-full flex-shrink-0">
            <img
              src={banner.image}
              alt={banner.title}
              className="h-40 w-full object-cover sm:h-52"
            />
          </div>
        ))}
      </div>
      {banners.length > 1 && (
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === current ? 'w-4 bg-gold' : 'w-1.5 bg-white/40'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function AnnouncementMarquee({ announcements }: { announcements: Announcement[] }) {
  const t = useTranslations('home');

  if (announcements.length === 0) return null;

  const text = announcements.map((a) => a.title || a.content || '').join('   •   ');

  return (
    <div className="flex items-center gap-2 rounded-lg bg-surface px-3 py-2">
      <Volume2 size={16} className="flex-shrink-0 text-gold" />
      <div className="overflow-hidden">
        <div className="animate-marquee whitespace-nowrap text-sm text-gray-300">
          {text}
        </div>
      </div>
    </div>
  );
}

function TableCard({ table }: { table: Table }) {
  const router = useRouter();
  const tGame = useTranslations('game');
  const isOnline = table.online_status === 1;
  const gameIcon = table.game_type_code === 'cockfight' ? Swords : Dice5;
  const GameIcon = gameIcon;

  return (
    <Card
      isPressable
      onPress={() => router.push(`/game?tableId=${table.id}`)}
      className="border border-border bg-surface"
    >
      <CardBody className="gap-3 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GameIcon size={20} className="text-gold" />
            <span className="font-semibold">{table.name}</span>
          </div>
          <Chip
            size="sm"
            variant="dot"
            color={isOnline ? 'success' : 'default'}
            classNames={{ dot: isOnline ? 'bg-green-500' : 'bg-gray-500' }}
          >
            {isOnline ? 'Online' : 'Offline'}
          </Chip>
        </div>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>
            {table.game_type_code === 'cockfight'
              ? tGame('cockfight')
              : tGame('sicbo')}
          </span>
          <span>
            {tGame('minBet')}: {table.min_bet.toLocaleString()} - {tGame('maxBet')}: {table.max_bet.toLocaleString()}
          </span>
        </div>
      </CardBody>
    </Card>
  );
}

export default function HomePage() {
  const t = useTranslations('home');

  const { data: banners, isLoading: bannersLoading } = useApiQuery<Banner[]>(
    () => contentApi.getBanners() as unknown as Promise<Banner[]>,
    [],
  );

  const { data: announcementsData, isLoading: announcementsLoading } = useApiQuery<{
    list: Announcement[];
  }>(
    () => contentApi.getAnnouncements({ limit: 5 }) as unknown as Promise<{ list: Announcement[] }>,
    [],
  );

  const { data: tables, isLoading: tablesLoading } = useApiQuery<Table[]>(
    () => gameApi.getTables() as unknown as Promise<Table[]>,
    [],
  );

  return (
    <div className="flex flex-col gap-4 p-4">
      {bannersLoading ? (
        <Skeleton className="h-40 w-full rounded-xl sm:h-52" />
      ) : (
        <BannerCarousel banners={banners || []} />
      )}

      {announcementsLoading ? (
        <Skeleton className="h-10 w-full rounded-lg" />
      ) : (
        <AnnouncementMarquee announcements={announcementsData?.list || []} />
      )}

      <div>
        <h2 className="gradient-text-tr mb-3 text-lg font-bold">{t('title')}</h2>
        {tablesLoading ? (
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-24 w-full rounded-xl" />
            ))}
          </div>
        ) : tables && tables.length > 0 ? (
          <div className="flex flex-col gap-3">
            {tables.map((table) => (
              <TableCard key={table.id} table={table} />
            ))}
          </div>
        ) : (
          <p className="text-center text-sm text-gray-400">{t('noAnnouncements')}</p>
        )}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 15s linear infinite;
        }
      `}</style>
    </div>
  );
}
