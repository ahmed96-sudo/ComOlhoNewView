'use client'

import { Search, UserCircle, LogOut, Bell, AppWindowMac } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import Window from '@/components/window'
import Image from 'next/image'
import DragonDestroyer from '@/components/DragonDestroyer'

type AppWindow = {
  id: string
  label: string
  position: { x: number; y: number }
  size: { width: number; height: number }
  isMinimized: boolean
  isMaximized: boolean
  zIndex?: number
}


export default function Home() {
  const [windows, setWindows] = useState<AppWindow[]>([]);
  const [draggedWindow, setDraggedWindow] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [closingWindow, setClosingWindow] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showDragon, setShowDragon] = useState(false);


  const leftItems = [
    { icon: '📋', label: 'Dashboard' },
    { icon: '🏳️', label: 'CTF' },
    { icon: '💼', label: 'Rewarded Programs' },
    { icon: '✉️', label: 'Coordinated Programs' },
    { icon: '👤', label: 'My Profile' },  
    { icon: '🧮', label: 'LeaderBoard' },
    { icon: '📊', label: 'My Submission' },
    { icon: '💲', label: 'Payment History' },
  ]

  const openWindow = (label: string) => {
    if (windows.find((w) => w.label === label)) {
      return
    }
    
    const winWidth = 500;
    const winHeight = 400;

    const offset = windows.length * 20;
    const centerX = (window.innerWidth - winWidth) / 2 + offset;
    const centerY = (window.innerHeight - winHeight) / 2 + offset;
    const topZ = Math.max(0, ...windows.map(w => w.zIndex || 0)) + 1;
    const newWindow: AppWindow = {
      // eslint-disable-next-line react-hooks/purity
      id: `${label}-${Date.now()}`,
      label,
      // position: { x: windows.length * 40 + 100, y: windows.length * 40 + 100 },
      // size: { width: 500, height: 400 },
      position: { x: centerX, y: centerY },
      size: { width: winWidth, height: winHeight },
      isMinimized: false,
      isMaximized: false,
      zIndex: topZ,
    }
    setWindows((prev) => [...prev, newWindow])
  }

  /* const handleWindowMouseDown = (e: React.MouseEvent, windowId: string) => {
    const window = windows.find((w) => w.id === windowId)
    if (!window || window.isMaximized) return

    setDraggedWindow(windowId)
    setDragOffset({
      x: e.clientX - window.position.x,
      y: e.clientY - window.position.y,
    })
  } */

  const handleWindowMouseDown = (e: React.MouseEvent, windowId: string) => {
    const win = windows.find(w => w.id === windowId)
    if (!win) return

    // 1. Calculate new top Z index
        const topZ = Math.max(0, ...windows.map(w => w.zIndex || 0)) + 1;

    // 2. Update that window's z-index
    setWindows(prev =>
      prev.map(w =>
        w.id === windowId
          ? { ...w, zIndex: topZ }
          : w
      )
    )

    // 3. Drag logic (keep your existing code)
    if (!win.isMaximized) {
      setDraggedWindow(windowId)
      setDragOffset({
        x: e.clientX - win.position.x,
        y: e.clientY - win.position.y,
      })
    }
  }


  const handleMouseMove = (e: React.MouseEvent) => {
    if (!draggedWindow) return

    setWindows((prevWindows) =>
      prevWindows.map((w) =>
        w.id === draggedWindow
          ? {
              ...w,
              position: {
                x: e.clientX - dragOffset.x,
                y: e.clientY - dragOffset.y,
              },
            }
          : w
      )
    )
  }

  const handleMouseUp = () => {
    setDraggedWindow(null)
  }

  const closeWindow = (windowId: string) => {
    setClosingWindow(windowId)
    setTimeout(() => {
      setWindows(windows.filter((w) => w.id !== windowId))
      setClosingWindow(null)
    }, 300)
  }

  const toggleMinimize = (windowId: string) => {
    setWindows(
      windows.map((w) =>
        w.id === windowId ? { ...w, isMinimized: !w.isMinimized } : w
      )
    )
  }

  /* const toggleMaximize = (windowId: string) => {
    setWindows(
      windows.map((w) =>
        w.id === windowId ? { ...w, isMaximized: !w.isMaximized } : w
      )
    )
  } */

  const toggleMaximize = (windowId: string) => {
    setWindows(
      windows.map((w) =>
        w.id === windowId
          ? {
              ...w,
              prevPosition: w.position,
              prevSize: w.size,
              isMaximized: !w.isMaximized,
            }
          : w
      )
    );
  };

  const focusWindow = (windowId: string) => {
    setWindows((prev) => {
      // find the highest zIndex
      const maxZ = Math.max(...prev.map((w) => w.zIndex || 0), 0);

      return prev.map((w) =>
        w.id === windowId ? { ...w, zIndex: maxZ + 1 } : w
      );
    });
  };




  return (
    <div
      className="min-h-screen bg-[#e8e4d0] font-sans select-none"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Navigation Bar */}
      <nav className="border-b border-[#eeeeec] bg-[#eeeeec] px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            {/* Logo */}
            <div className="flex flex-col items-center font-bold text-[#1a1a1a] ml-5">
              <Image src="/large - Copy (2)-c.avif" alt="Com Olho Logo" width={500} height={500} className='w-[60px]' />
              <div>Com Olho</div>
              {/* <span className="text-xl">
                
              </span> */}
              {/* <span>Com Olho</span> */}
            </div>

            {/* Navigation Links */}
            {/* <div className="hidden gap-6 md:flex">
              {['Product OS', 'Pricing', 'Docs', 'Community', 'Company', 'More'].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-sm text-[#3a3a3a] hover:text-[#1a1a1a] transition-colors"
                  >
                    {item}
                  </a>
                )
              )}
            </div> */}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Button className="bg-[#f59e0b] hover:bg-[#d97706] text-[#1a1a1a] font-semibold rounded-lg px-4 py-2">
              Unlock New Programs
            </Button>
            <button
            onClick={() => {
              setIsSearchOpen(true);
              setIsProfileMenuOpen(false);
              setIsNotifOpen(false);
            }}
            className="text-[#3a3a3a] hover:text-[#1a1a1a] hover:drop-shadow-sm cursor-pointer">
              <Search size={20} />
            </button>
            <button
              className="relative text-[#3a3a3a] hover:text-[#1a1a1a] cursor-pointer hover:drop-shadow-sm logout-button"
            >
              <LogOut size={20} />
              <span className='invisible text-hover-logout'>Sign Out</span>
            </button>
            <button
              onClick={() => {
                  setIsProfileMenuOpen(true);
                  setIsNotifOpen(false);
              }}
              className="relative text-[#3a3a3a] hover:text-[#1a1a1a] cursor-pointer hover:drop-shadow-sm"
            >
              <UserCircle size={20} />

              {/* Popup Menu */}
              {isProfileMenuOpen && (
                <div className="absolute -right-3 mt-3 w-40 p-2.5 bg-white shadow-lg rounded-lg border border-gray-200 z-5000">

                  {/* Arrow */}
                  <div className="absolute -top-2.5 right-3 w-0 h-0 border-l-8 border-r-8 border-b-8 border-transparent border-b-white drop-shadow" />

                  <div
                    onClick={(e) => {
                      e.stopPropagation(); // Prevents re-opening
                      setIsProfileMenuOpen(false);
                    }}
                    className="absolute top-1.5 right-3.5 text-gray-400 text-3xl hover:text-gray-600 cursor-pointer"
                  >
                    ×
                  </div>
                  {/* Menu Items */}
                  <div className="p-2 text-sm mt-5">
                    <div className="block w-full text-left px-3 py-2 hover:bg-gray-100 rounded">
                      My Profile
                    </div>
                    <div className="block w-full text-left px-3 py-2 hover:bg-gray-100 rounded">
                      Settings
                    </div>
                    <div className="block w-full text-left px-3 py-2 hover:bg-gray-100 rounded">
                      Signed NDA
                    </div>
                    <div className="block w-full text-left px-3 py-2 hover:bg-gray-100 rounded">
                      FAQs
                    </div>
                  </div>
                </div>
              )}
            </button>

            <button
              onClick={() => {
                setIsNotifOpen(true);
                setIsProfileMenuOpen(false);
              }}
              className="relative text-[#3a3a3a] hover:text-[#1a1a1a] cursor-pointer hover:drop-shadow-sm"
            >
              <Bell size={20} />

              {/* Popup Menu */}
              {isNotifOpen && (
                <div className="absolute -right-3 mt-3 w-[400px] h-auto p-2.5 bg-white shadow-lg rounded-lg border border-gray-200 z-5000">

                  {/* Arrow */}
                  <div className="absolute -top-2.5 right-3 w-0 h-0 border-l-8 border-r-8 border-b-8 border-transparent border-b-white drop-shadow" />

                  <div
                    onClick={(e) => {
                      e.stopPropagation(); // Prevents re-opening
                      setIsNotifOpen(false);
                    }}
                    className="absolute top-1.5 right-3.5 text-gray-400 text-3xl hover:text-gray-600 cursor-pointer"
                  >
                    ×
                  </div>
                  {/* Menu Items */}
                  <div className="p-2 text-sm mt-5">
                    <h6 className="text-lg font-bold text-[#212529] leading-none mb-[15px]">Notifications</h6>
                    <div className="block w-full text-left px-3 py-2 hover:bg-gray-100 rounded">
                      <p><strong>Broadcast:</strong> Congratulations! You&apos;ve achieved the &apos;CTF Conqueror&apos; badge. For excellence in Capture The Flag challenges. Awarded once a member has solved 5 CTFs.</p>
                    </div>
                    <div className="block w-full text-left px-3 py-2 hover:bg-gray-100 rounded">
                      <p><strong>Broadcast:</strong> Congratulations! You&apos;ve achieved the &apos;Novice Explorer&apos; badge. For newcomers who have just started exploring and participating. Awarded after registering and participating in their first program.</p>
                    </div>
                  </div>
                </div>
              )}
            </button>
            <button
              id='activewindows'
              onClick={() => {
                if (windows.length == 0) {
                  return;
                } else {
                  setIsSidebarOpen(true);
                  setIsProfileMenuOpen(false);
                  setIsNotifOpen(false);
                }
              }}
              className={"text-[#3a3a3a] hover:text-[#1a1a1a] hover:drop-shadow-sm" + (windows.length === 0 ? " opacity-50 cursor-not-allowed" : "cursor-pointer")}
              disabled={windows.length === 0}
            >
              <AppWindowMac size={20} />
            </button>

          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex gap-6 px-4 py-6" onClick={()=>{
        setIsProfileMenuOpen(false);
        setIsNotifOpen(false);
      }}>
        {/* Left Sidebar */}
        <div className="w-32 space-y-8">
          {leftItems.map((item, idx) => (
            <div
              key={idx}
              onClick={() => openWindow(item.label)}
              className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-70 transition-opacity"
            >
              <div className="text-4xl">{item.icon}</div>
              <span className="text-xs text-center text-[#3a3a3a] leading-tight">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Center Content - Illustration Area */}
        <div className="flex-1 flex items-center justify-center py-12">
          <div className="relative w-full max-w-2xl">
            {/* Placeholder for the isometric illustration */}
            
          </div>
        </div>
      </div>

      {/* Right Sidebar Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-xl border-l border-gray-200 transform transition-transform duration-300
          ${isSidebarOpen&&windows.length > 0 ? "translate-x-0" : "translate-x-full"}
          z-2000
        `}
      >
        {/* Sidebar Header */}
        <div className="flex justify-between items-center px-4 py-3 border-b">
          <h2 className="text-lg font-semibold">Active Windows</h2>
          <Button onClick={() => {
            // setWindows([]);
            setIsSidebarOpen(false);
            setShowDragon(true);
            /* for (let i = 0; i < windows.length; i++) {
              const window = windows[i];
              closeWindow(window.id);
            } */
            // windows.forEach((window) => closeWindow(window.id));
            // setIsSidebarOpen(false);
          }} className="bg-transparent hover:bg-transparent hover:shadow text-[#1a1a1a] font-semibold rounded-lg px-4 py-2">
            Close All
          </Button>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="text-gray-600 hover:text-black cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Sidebar Content */}
        <div className="p-4 space-y-4">
          {windows.length === 0 ? (
            <p className="text-sm text-gray-700">No windows open.</p>
          ) : (
            windows
              .sort((a, b) => (b.zIndex || 0) - (a.zIndex || 0)) // optional: higher zIndex first
              .map((w) => (
                <div
                  key={w.id}
                  className="flex justify-between items-center bg-gray-100 px-3 py-2 rounded-lg shadow-sm hover:bg-gray-200 cursor-pointer"
                  onClick={() => {
                    focusWindow(w.id);
                    setIsSidebarOpen(false);
                  }}
                >
                  <span className="font-medium text-gray-900">{w.label}</span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();      // prevent triggering focusWindow
                      closeWindow(w.id);        // close only that window
                      if (windows.length === 1) {
                        setIsSidebarOpen(false); // close sidebar if it was the last window
                      }
                    }}
                    className="text-red-500 hover:text-red-700 text-lg font-bold leading-none cursor-pointer"
                  >
                    ×
                  </button>
                </div>
              ))
          )}
        </div>

      </div>

      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/30 z-1500"
        />
      )}



      {/* {windows.map((window) => (
        <div
          key={window.id}
          style={{
            position: window.isMaximized ? 'fixed' : 'fixed',
            left: window.isMaximized ? '0' : `${window.position.x}px`,
            top: window.isMaximized ? '80px' : `${window.position.y}px`,
            width: window.isMaximized ? '100%' : `${window.size.width}px`,
            height: window.isMaximized ? 'calc(100vh - 80px)' : 'auto',
            animation: getWindowAnimation(window),
            zIndex: 1000,
          }}
        >
          <Window
            title={window.label}
            onClose={() => closeWindow(window.id)}
            onMinimize={() => toggleMinimize(window.id)}
            onMaximize={() => toggleMaximize(window.id)}
            onMouseDown={(e) => handleWindowMouseDown(e, window.id)}
            isMinimized={window.isMinimized}
            isMaximized={window.isMaximized}
          />
        </div>
      ))} */}

      {windows.map((window) => (
        <div
          key={window.id}
          style={{
            position: "fixed",

            left: window.isMaximized ? "0" : `${window.position.x}px`,
            top: window.isMaximized ? "80px" : `${window.position.y}px`,
            width: window.isMaximized
              ? "100%"
              : `${window.size.width}px`,
            height: window.isMaximized
              ? "calc(100vh - 80px)"
              : `${window.size.height}px`,

            // --- Animation Setup ---
            ["--start-width" as string]: `${window.size.width}px`,
            ["--start-height" as string]: `${window.size.height}px`,
            ["--start-left" as string]: `${window.position.x}px`,
            ["--start-top" as string]: `${window.position.y}px`,

            animation:
              closingWindow === window.id
                ? "windowClose 0.3s ease-in forwards"
                : window.isMaximized
                ? "windowMaximizeSize 0.28s ease-out forwards"
                // : "windowSlideIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
                : "windowPopIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",

            transition: "all 0.25s ease-in-out",
            zIndex: window.zIndex,
          }}
          onMouseDown={() => focusWindow(window.id)}
        >
          <Window
            title={window.label}
            onClose={() => closeWindow(window.id)}
            onMinimize={() => toggleMinimize(window.id)}
            onMaximize={() => toggleMaximize(window.id)}
            onFocus={() => focusWindow(window.id)}
            onMouseDown={(e) => {
              focusWindow(window.id);        // bring forward
              handleWindowMouseDown(e, window.id); // drag
            }}
            isMinimized={window.isMinimized}
            isMaximized={window.isMaximized}
          />
        </div>
      ))}
    
      {isSearchOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-9999 animate-fadeIn"
          onClick={() => setIsSearchOpen(false)}
        >
          {/* Search Box */}
          <div
            className="bg-white w-full max-w-xl rounded-xl shadow-2xl p-6 flex items-center gap-3"
            onClick={(e) => e.stopPropagation()} // <-- THIS prevents closing when clicking inside
          >
            <Search size={20} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full text-gray-800 text-lg outline-none px-3"
              autoFocus
            />
            <button
              className="bg-[#f59e0b] hover:bg-[#d97706] text-white px-4 py-2 rounded-lg font-semibold transition-all cursor-pointer"
            >
              Search
            </button>
          </div>
        </div>
      )}

      {showDragon && (
        <DragonDestroyer
          onDone={() => {
            setWindows([]);    // close all windows AFTER animation
            setShowDragon(false);
          }}
        />
      )}


    </div>
  )
}
