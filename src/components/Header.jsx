import React, { useState } from 'react';
import { BellIcon, MenuIcon, SearchIcon } from './icons';

function IconShape({ className = '', children }) {
  return (
    <span className={`yt-icon-shape ytSpecIconShapeHost ${className}`}>
      <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24" focusable="false" aria-hidden="true" className="block h-full w-full">
        {children}
      </svg>
    </span>
  );
}

function HelpIcon({ className = '' }) {
  return (
    <IconShape className={className}>
      <path fill="currentColor" d="M12 1C5.925 1 1 5.925 1 12s4.925 11 11 11 11-4.925 11-11S18.075 1 12 1Zm0 2a9 9 0 110 18.001A9 9 0 0112 3Zm.5 3h-.483a3.45 3.45 0 00-3.089 1.909l-.323.644a1 1 0 001.79.894l.322-.643a1.46 1.46 0 011.3-.804h.483a1.5 1.5 0 01.153 2.992l-.306.016A1.5 1.5 0 0011 12.5v1a1 1 0 002 0v-.535A3.5 3.5 0 0012.5 6Zm-.5 9.75a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5Z" />
    </IconShape>
  );
}

function CreateIcon({ className = '' }) {
  return (
    <IconShape className={className}>
      <path fill="currentColor" d="M14 4H4a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3v-1.536l3 1.732c1.333.77 3-.191 3-1.731V8.536c0-1.539-1.667-2.501-3-1.731l-3 1.731V7a3 3 0 00-3-3ZM4 6h10a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1Zm5 2a1 1 0 00-1 1v2H6a1 1 0 000 2h2v2a1 1 0 102 0v-2h2a1 1 0 000-2h-2V9a1 1 0 00-1-1Zm8 2.846 4-2.31v6.929l-4-2.309v-2.31Z" />
    </IconShape>
  );
}

export default function Header({ user, onToggleSidebar }) {
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#303030] bg-[#212121]">
      <div className="flex h-[56px] w-full items-center justify-between px-3">
        <div className="flex min-w-0 items-center gap-3.5">
          <button
            onClick={onToggleSidebar}
            className="rounded-full p-2 text-white transition hover:bg-[#3a3a3a]"
            aria-label="Toggle sidebar"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
          <img
            src="https://www.gstatic.com/youtube/img/creator/yt_studio_logo_v2_darkmode.svg"
            alt="YouTube Studio"
            className="h-6 w-auto"
          />
        </div>

        <div className="mx-4 hidden h-9 w-full max-w-[600px] items-center gap-3 rounded-full border border-[#303030] bg-[#121212] px-4 text-[#aaa] md:flex">
          <SearchIcon className="h-5 w-5" />
          <span className="text-[13px]">Search across your channel</span>
        </div>

        <div className="flex items-center gap-1 text-white">
          <button className="hidden h-9 w-9 items-center justify-center rounded-full text-[#f1f1f1] transition hover:bg-[#3a3a3a] sm:flex" aria-label="Help">
            <HelpIcon className="h-6 w-6" />
          </button>
          <button className="hidden h-9 w-9 items-center justify-center rounded-full text-[18px] transition hover:bg-[#3a3a3a] sm:flex">
            ✦
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-[#3a3a3a]">
            <BellIcon className="h-5 w-5" />
          </button>
          <button className="hidden h-[32px] items-center gap-1 rounded-full border border-[#5f6368] px-[10px] text-[14px] font-medium leading-none text-[#f1f1f1] transition hover:bg-[#3a3a3a] md:flex" aria-label="Create">
            <CreateIcon className="h-6 w-6" />
            Create
          </button>

          <div className="relative">
            <button
              onClick={() => setShowUserMenu((value) => !value)}
              className="ml-1 flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-[#263238] text-[11px] font-semibold text-white"
            >
              {user.initials}
            </button>

            {showUserMenu ? (
              <div className="absolute right-0 top-[calc(100%+10px)] w-52 rounded-lg border border-[#303030] bg-[#282828] p-2 shadow-2xl">
                {['Channel settings', 'Revenue setup', 'Content calendar', 'Sign out'].map((item) => (
                  <button
                    key={item}
                    className="flex w-full rounded-md px-3 py-2 text-left text-[13px] text-[#aaa] transition hover:bg-[#3a3a3a] hover:text-[#f1f1f1]"
                  >
                    {item}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
