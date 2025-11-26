/* window.onload = () => {

} */

var windows = [];
var draggedWindow = null;
var dragOffset = { x: 0, y: 0 };
var closingWindow = null;
var isSidebarOpen = false;
var isProfileMenuOpen = false;
var isNotifOpen = false;
var isSearchOpen = false;
var showDragon = false;

const leftItems = [
    { icon: '📋', label: 'Dashboard' },
    { icon: '🏳️', label: 'CTF' },
    { icon: '💼', label: 'Rewarded Programs' },
    { icon: '✉️', label: 'Coordinated Programs' },
    { icon: '👤', label: 'My Profile' },
    { icon: '🧮', label: 'LeaderBoard' },
    { icon: '📊', label: 'My Submission' },
    { icon: '💲', label: 'Payment History' },
];

const openWindow = (label) => {
    if (windows.find((w) => w.label === label)) {
        return
    }

    const winWidth = 500;
    const winHeight = 400;

    const offset = windows.length * 20;
    const centerX = (window.innerWidth - winWidth) / 2 + offset;
    const centerY = (window.innerHeight - winHeight) / 2 + offset;
    const topZ = Math.max(0, ...windows.map(w => w.zIndex || 0)) + 1;
    const newWindow = {
        id: `${label}-${Date.now()}`,
        label,
        // position: { x: windows.length * 40 + 100, y: windows.length * 40 + 100 },
        // size: { width: 500, height: 400 },
        position: { x: centerX, y: centerY },
        size: { width: winWidth, height: winHeight },
        isMinimized: false,
        isMaximized: false,
        zIndex: topZ,
    };
    windows = [...windows, newWindow];
}

const handleWindowMouseDown = (e, windowId) => {
    const win = windows.find(w => w.id === windowId)
    if (!win) return

    // 1. Calculate new top Z index
    const topZ = Math.max(0, ...windows.map(w => w.zIndex || 0)) + 1;

    // 2. Update that window's z-index
    windows = windows.map(w =>
        w.id === windowId
            ? { ...w, zIndex: topZ }
            : w
    );

    // 3. Drag logic (keep your existing code)
    if (!win.isMaximized) {
        draggedWindow = windowId;
        dragOffset = { x: e.clientX - win.position.x, y: e.clientY - win.position.y };
    };
}

const handleMouseMove = (e) => {
    if (!draggedWindow) return;

    windows = windows.map((w) =>
        w.id === draggedWindow
            ? {
                ...w,
                position: {
                    x: e.clientX - dragOffset.x,
                    y: e.clientY - dragOffset.y,
                },
            }
            : w
    );
}

const handleMouseUp = () => {
    draggedWindow = null;
}

const closeWindow = (windowId) => {
    closingWindow = windowId;
    setTimeout(() => {
        windows = windows.filter((w) => w.id !== windowId);
        closingWindow = null;
    }, 300);
}

const toggleMinimize = (windowId) => {
    windows = windows.map((w) =>
        w.id === windowId ? { ...w, isMinimized: !w.isMinimized } : w
    );
}

const toggleMaximize = (windowId) => {
    windows = windows.map((w) =>
        w.id === windowId
            ? {
                ...w,
                position: w.isMaximized ? w.prevPosition : { x: 0, y: 0 },
                size: w.isMaximized
                    ? w.prevSize
                    : { width: window.innerWidth, height: window.innerHeight - 40 },
                isMaximized: !w.isMaximized,
            }
            : w
    );
}

const focusWindow = (windowId) => {
    windows = windows.map((w) =>
        w.id === windowId ? { ...w, zIndex: (Math.max(...windows.map(w => w.zIndex || 0)) || 0) + 1 } : w
    );
}

const openSearch = () => {
    isSearchOpen = true;
    isProfileMenuOpen = false;
    isNotifOpen = false;
}