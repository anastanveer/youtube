import React from 'react';
import {
  BellIcon,
  CheckIcon,
  ChartIcon,
  ClipboardIcon,
  CustomerIcon,
  DollarIcon,
  FileIcon,
  GearIcon,
  LedgerIcon,
  SparkIcon,
} from './icons';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LedgerIcon },
  { id: 'content', label: 'Content', icon: ClipboardIcon },
  { id: 'analytics', label: 'Analytics', icon: ChartIcon },
  { id: 'community', label: 'Community', icon: CustomerIcon },
  { id: 'subtitles', label: 'Subtitles', icon: FileIcon },
  { id: 'detection', label: 'Content detection', icon: CheckIcon },
  { id: 'earn', label: 'Earn', icon: DollarIcon },
  { id: 'customization', label: 'Customization', icon: SparkIcon },
  { id: 'library', label: 'Audio library', icon: ClipboardIcon },
];

const bottomItems = [
  { id: 'settings', label: 'Settings', icon: GearIcon },
  { id: 'feedback', label: 'Send feedback', icon: BellIcon },
];

export default function Sidebar({ active, collapsed = false, mobileOpen = false, onMobileClose, onMenuChange, channel }) {
  const activeMenu = active === 'settings' ? 'settings' : 'analytics';

  return (
    <>
      {mobileOpen ? (
        <button
          className="fixed inset-0 z-30 bg-black/65 backdrop-blur-sm lg:hidden"
          aria-label="Close sidebar"
          onClick={onMobileClose}
        />
      ) : null}
    <aside
      className={`fixed inset-y-[56px] left-0 z-40 flex h-[calc(100vh-56px)] w-[240px] shrink-0 flex-col border-r border-[#303030] bg-[#282828] transition-all duration-200 ease-linear lg:sticky lg:top-[56px] lg:translate-x-0 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      } ${
        collapsed ? 'lg:w-[64px]' : 'lg:w-[240px]'
      }`}
    >
      <div className={`${collapsed ? 'px-2 pt-3' : 'px-6 pb-5 pt-5'}`}>
        <div className={`flex flex-col items-center ${collapsed ? 'gap-0' : 'gap-3'}`}>
          <div className={`${collapsed ? 'h-7 w-7' : 'h-[96px] w-[96px]'} flex items-center justify-center overflow-hidden rounded-full bg-black transition-all`}>
            <span className={`${collapsed ? 'text-[10px]' : 'text-[26px]'} font-black tracking-[-0.08em] text-[#ff3152]`}>
              {channel?.avatarInitials || 'CP'}
            </span>
          </div>
          {!collapsed ? (
            <div className="text-center leading-tight">
              <p className="text-[13px] font-semibold text-white">Your channel</p>
              <p className="mt-1 text-[12px] text-[#aaa]">{channel?.name || 'Creator channel'}</p>
            </div>
          ) : null}
        </div>
      </div>

      <nav className="flex-1 px-2 pt-1">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const activeState = activeMenu === item.id;

            return (
              <li key={item.id}>
                <button
                  onClick={() => onMenuChange(item.id === 'analytics' ? 'overview' : item.id)}
                  title={collapsed ? item.label : undefined}
                  className={`group relative flex w-full items-center rounded-lg ${
                    collapsed ? 'justify-center px-0' : 'gap-5 px-4'
                  } h-10 text-left text-[14px] transition ${
                    activeState
                      ? 'bg-[#1f1f1f] text-white'
                      : 'text-white hover:bg-[#333]'
                  }`}
                >
                  <Icon className="h-[20px] w-[20px]" />
                  {!collapsed ? <span>{item.label}</span> : null}
                  {collapsed ? (
                    <span className="pointer-events-none absolute left-[58px] top-1/2 z-30 hidden -translate-y-1/2 whitespace-nowrap rounded bg-[#3f3f3f] px-2 py-1 text-[11px] text-white group-hover:block">
                      {item.label}
                    </span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <nav className="px-2 pb-3">
        <ul className="space-y-1">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            const activeState = activeMenu === item.id;

            return (
              <li key={item.id}>
                <button
                  onClick={() => onMenuChange(item.id === 'settings' ? 'settings' : 'overview')}
                  title={collapsed ? item.label : undefined}
                  className={`group relative flex h-10 w-full items-center rounded-lg text-left text-[14px] text-white transition hover:bg-[#333] ${
                    collapsed ? 'justify-center px-0' : 'gap-5 px-4'
                  } ${activeState ? 'bg-[#1f1f1f]' : ''}`}
                >
                  <Icon className="h-[20px] w-[20px]" />
                  {!collapsed ? <span>{item.label}</span> : null}
                  {collapsed ? (
                    <span className="pointer-events-none absolute left-[58px] top-1/2 z-30 hidden -translate-y-1/2 whitespace-nowrap rounded bg-[#3f3f3f] px-2 py-1 text-[11px] text-white group-hover:block">
                      {item.label}
                    </span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
    </>
  );
}
