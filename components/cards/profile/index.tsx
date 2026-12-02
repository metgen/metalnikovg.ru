'use client'

import { clsx } from 'clsx'
import { Image } from '~/components/ui/image'
import { SpotifyNowPlaying } from '~/components/ui/now-playing'
import { SITE_METADATA } from '~/data/site-metadata'
import { ProfileCardInfo } from './profile-info'

export function ProfileCard() {
  return (
    <div className="z-10 mb-8 transition-all duration-200 ease-out hover:z-50 md:mb-0 md:hover:scale-[1.05]">
      <div
        className={clsx(
          'flex flex-col overflow-hidden transition-all duration-200 ease-out md:rounded-lg',
          'bg-white shadow-demure dark:bg-dark dark:shadow-mondegreen',
          'outline outline-1 outline-gray-100 dark:outline-gray-600'
        )}
      >
        <div className="max-h-[50vh] overflow-hidden md:max-h-none">
          <Image
            src={SITE_METADATA.siteLogo}
            alt={SITE_METADATA.title}
            width={550}
            height={350}
            style={{
              objectPosition: '0% 0%',
              aspectRatio: '400/240',
            }}
            loading="eager"
          />
        </div>
        <SpotifyNowPlaying
          className={clsx([
            'bg-gray-900 px-3 py-1.5 xl:px-5',
            '[--song-color:var(--color-gray-200)]',
            '[--artist-color:var(--color-gray-400)]',
          ])}
        />
        <ProfileCardInfo />
        <span className="h-1.5 bg-linear-to-r from-green-300 via-blue-500 to-purple-600" />
      </div>
    </div>
  )
}
