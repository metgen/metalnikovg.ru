'use client'

import { clsx } from 'clsx'
import { useEffect, useRef, useState } from 'react'
import { Brand } from '~/components/ui/brand'
import { GrowingUnderline } from '~/components/ui/growing-underline'
import { Link } from '~/components/ui/link'
import { MusicWaves } from '~/components/ui/music-waves'
import { useNowPlaying } from '~/hooks/use-now-playing'
import { Image } from './image'

export function SpotifyNowPlaying({
  className,
  showCover,
  songEffect = 'none',
}: {
  className?: string
  showCover?: boolean
  songEffect?: 'none' | 'underline'
}) {
  let { songUrl, title, artist, albumImageUrl } = useNowPlaying()

  return (
    <div className={clsx(['flex items-center', className])}>
      {showCover && albumImageUrl ? (
        <Image
          src={albumImageUrl}
          alt={title!}
          width={40}
          height={40}
          className="h-5.5 w-5.5 shrink-0 animate-spin rounded-full border border-gray-300 [animation-duration:6s] dark:border-gray-700"
        />
      ) : (
        <Brand as="icon" name="Spotify" className="h-5.5 w-5.5 shrink-0" />
      )}
      <div className="ml-2 flex min-w-0 items-center">
        {songUrl ? (
          <>
            <MusicWaves className="mr-2" />
            <Link
              href={songUrl}
              className="min-w-0 font-medium text-[var(--song-color)]"
              title={`${title} - ${artist || 'Spotify'}`}
            >
              {songEffect === 'underline' ? (
                <MarqueeText text={title!}>
                  <GrowingUnderline data-umami-event="spotify-now-playing-view-song">
                    {title}
                  </GrowingUnderline>
                </MarqueeText>
              ) : (
                <MarqueeText text={title!}>
                  <span data-umami-event="spotify-now-playing-view-song">{title}</span>
                </MarqueeText>
              )}
            </Link>
          </>
        ) : (
          <p className="font-medium text-[var(--song-color)]">Not Playing</p>
        )}
        {artist && (
          <>
            <span className="mx-2 shrink-0 text-[var(--artist-color)]">{' – '}</span>
            <p className="spotify-artist max-w-max truncate text-[var(--artist-color)]">{artist}</p>
          </>
        )}
      </div>
    </div>
  )
}

function MarqueeText({ text, children }: { text: string; children: React.ReactNode }) {
  let containerRef = useRef<HTMLSpanElement>(null)
  let contentRef = useRef<HTMLSpanElement>(null)
  let [overflowing, setOverflowing] = useState(false)
  let [duration, setDuration] = useState(8)

  useEffect(() => {
    let container = containerRef.current
    let content = contentRef.current
    if (!container || !content) return

    let measure = () => {
      let fullWidth = content.offsetWidth
      let visibleWidth = container.clientWidth
      let isOverflowing = fullWidth > visibleWidth + 1
      setOverflowing(isOverflowing)
      // Keep a readable speed of roughly 40px per second.
      setDuration(Math.max(6, Math.round(fullWidth / 40)))
    }

    measure()
    let observer = new ResizeObserver(measure)
    observer.observe(container)
    return () => observer.disconnect()
  }, [text])

  return (
    <span ref={containerRef} className="block overflow-hidden whitespace-nowrap">
      <span
        className={clsx('inline-flex w-max', overflowing && 'animate-marquee')}
        style={overflowing ? { animationDuration: `${duration}s` } : undefined}
      >
        <span className="inline-flex shrink-0 pr-8">
          <span ref={contentRef} className="inline-flex">
            {children}
          </span>
        </span>
        {overflowing && (
          <span aria-hidden className="inline-flex shrink-0 pr-8">
            {children}
          </span>
        )}
      </span>
    </span>
  )
}
