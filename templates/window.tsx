import { X, Minus, Square } from 'lucide-react'
// import styles1 from '../styles/login.module.css';
// import styles2 from '../styles/style.module.css';
// import styles3 from '../styles/materialdesignicons.module.css';
import '../styles/ctfstyle.css'
import '../styles/login.css'
import '../styles/style.css'

interface WindowProps {
  title: string
  onClose: () => void
  onMinimize: () => void
  onMaximize: () => void
  onMouseDown: (e: React.MouseEvent) => void
  isMinimized: boolean
  isMaximized: boolean
  onFocus: () => void;
}

export default function Window({
  title,
  onClose,
  onMinimize,
  onMaximize,
  onMouseDown,
  isMinimized,
  isMaximized,
  onFocus,
}: WindowProps) {
  if (title === 'Dashboard') {
    return (
      <div onMouseDown={onFocus} className={`bg-[#ebe7d9] border-2 border-[#d4cfc0] rounded-lg shadow-2xl overflow-hidden flex flex-col transition-all duration-300 ${isMaximized ? 'h-full' : ''}`}>
        {/* Window Title Bar */}
        <div
          onMouseDown={onMouseDown}
          className="bg-linear-to-r from-[#EAEBE5] to-[#EAEBE6] text-black px-4 py-3 flex items-center justify-between cursor-move select-none shrink-0"
        >
          <span className="text-sm font-semibold">{title}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={onMinimize}
              className="hover:bg-white/20 hover:shadow p-1 rounded transition-colors cursor-pointer"
              title="Minimize"
            >
              <Minus size={16} />
            </button>
            <button
              onClick={onMaximize}
              className="hover:bg-white/20 hover:shadow p-1 rounded transition-colors cursor-pointer"
              title="Maximize"
            >
              <Square size={16} />
            </button>
            <button
              onClick={onClose}
              className="hover:bg-red-500 p-1 rounded transition-colors cursor-pointer"
              title="Close"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Window Content */}
        <div className={`overflow-hidden transition-all duration-300 ${isMinimized ? 'max-h-0' : 'max-h-[600px]'}`}>
          <div className={`p-6 bg-[#FDFDF8] ${isMaximized ? 'h-full overflow-auto' : 'min-h-[300px]'}`}>
            <div className="space-y-4">
              <p className="text-[#3a3a3a] text-sm">
                This is the window for: <strong>{title}</strong>
              </p>
              <div className="p-4 rounded border border-[#d4cfc0] text-xs text-[#3a3a3a] leading-relaxed">
                <p>📁 Window content for &apos;&apos;{title}&apos;&apos; goes here.</p>
                <p className="mt-2">You can add specific content for each item.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } else if (title === 'CTF') {
    const handleSubmit = () => {
      // e.preventDefault();
      document.getElementsByTagName('form')[0].submit();
      // Handle form submission logic here
    };
    return (
      <div onMouseDown={onFocus} className={`bg-[#ebe7d9] border-2 border-[#d4cfc0] rounded-lg shadow-2xl overflow-hidden flex flex-col transition-all duration-300 ${isMaximized ? 'h-full' : ''}`}>
      {/* Window Title Bar */}
      <div
        onMouseDown={onMouseDown}
        className="bg-linear-to-r from-[#EAEBE5] to-[#EAEBE6] text-black px-4 py-3 flex items-center justify-between cursor-move select-none shrink-0"
      >
        <span className="text-sm font-semibold">{title}</span>
        <div className="flex items-center gap-2">
          <button
            onClick={onMinimize}
            className="hover:bg-white/20 hover:shadow p-1 rounded transition-colors cursor-pointer"
            title="Minimize"
          >
            <Minus size={16} />
          </button>
          <button
            onClick={onMaximize}
            className="hover:bg-white/20 hover:shadow p-1 rounded transition-colors cursor-pointer"
            title="Maximize"
          >
            <Square size={16} />
          </button>
          <button
            onClick={onClose}
            className="hover:bg-red-500 p-1 rounded transition-colors cursor-pointer"
            title="Close"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className={`overflow-hidden transition-all duration-300 ${isMinimized ? 'max-h-0' : 'max-h-[500px]'}`}>
        <div className={`p-6 bg-[#FDFDF8] ${isMaximized ? 'h-full overflow-auto' : 'min-h-[500px]'}`}>
          <main className="main">
            <div className="flex items-center justify-between px-5 pt-2 mb-2 ">
              {/* Inline filter bar wrapped as a card */}
              <div
                className="card grow ms-4 shadow-sm"
                style={{ padding: "10px 20px", overflow: "visible" }}
              >
                <form method="get" className="filter-toolbar">
                  {/* SEARCH */}````
                  <div className="input-group">
                    <input
                      type="text"
                      name="query"
                      defaultValue=""
                      className="form-control rounded"
                      placeholder="Search CTFs…"
                    />
                    <button className="btn btn-primary" type="submit">
                      <i className="mdi mdi-magnify" />
                    </button>
                  </div>
                  {/* CATEGORY */}
                  <select
                    name="category"
                    className="form-select rounded"
                    onChange={handleSubmit}
                  >
                    <option value="" selected>
                      All Categories
                    </option>
                    <option value="" selected></option>
                  </select>
                  {/* REWARD POINTS */}
                  <select
                    name="points"
                    className="form-select rounded"
                    onChange={handleSubmit}
                  >
                    <option value="">All Points</option>
                    <option value="" selected></option>
                  </select>
                  {/* AUTHOR */}
                  <select
                    name="author"
                    className="form-select rounded"
                    onChange={handleSubmit}
                  >
                    <option value="">All Authors</option>
                    <option value="" selected></option>
                  </select>
                  {/* RATING */}
                  <select
                    name="rating"
                    className="form-select rounded"
                    onChange={handleSubmit}
                  >
                    <option value="">All Ratings</option>
                    <option value="4.5" selected>
                      ★ 4.5+
                    </option>
                    <option value={4} selected>
                      ★ 4+
                    </option>
                    <option value="3.5" selected>
                      ★ 3.5+
                    </option>
                    <option value={3} selected>
                      ★ 3+
                    </option>
                    <option value={2} selected>
                      ★ 2+
                    </option>
                    <option value={1} selected>
                      ★ 1+
                    </option>
                  </select>
                  {/* CHECKBOX CLUSTER */}
                  <select
                    name="status"
                    className="form-select rounded"
                    onChange={handleSubmit}
                  >
                    <option value="" selected>
                      All Status
                    </option>
                    <option value="completed" selected>
                      Solved CTFs
                    </option>
                    <option value="incomplete" selected>
                      Pending CTFs
                    </option>
                  </select>
                  <div className="form-check form-check-inline mb-0">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="show_bookmarked"
                      id="chkBookmarked"
                      defaultValue="true"
                      onChange={handleSubmit}
                      checked
                    />
                    <label className="form-check-label" htmlFor="chkBookmarked">
                      Bookmarked
                    </label>
                  </div>
                  <a
                    href=""
                    id="reset-filters"
                    className="ms-2 small text-muted text-decoration-underline d-inline-flex align-items-center"
                  >
                    <i className="mdi mdi-refresh me-1" /> Reset
                  </a>
                </form>
              </div>
            </div>
            <div id="ctf-grid"></div>
          </main>

        </div>
      </div>
    </div>
    );
  } else if (title === 'Rewarded Programs') {
    return (
      <div onMouseDown={onFocus} className={`bg-[#ebe7d9] border-2 border-[#d4cfc0] rounded-lg shadow-2xl overflow-hidden flex flex-col transition-all duration-300 ${isMaximized ? 'h-full' : ''}`}>
        {/* Window Title Bar */}
        <div
          onMouseDown={onMouseDown}
          className="bg-linear-to-r from-[#EAEBE5] to-[#EAEBE6] text-black px-4 py-3 flex items-center justify-between cursor-move select-none shrink-0"
        >
          <span className="text-sm font-semibold">{title}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={onMinimize}
              className="hover:bg-white/20 hover:shadow p-1 rounded transition-colors cursor-pointer"
              title="Minimize"
            >
              <Minus size={16} />
            </button>
            <button
              onClick={onMaximize}
              className="hover:bg-white/20 hover:shadow p-1 rounded transition-colors cursor-pointer"
              title="Maximize"
            >
              <Square size={16} />
            </button>
            <button
              onClick={onClose}
              className="hover:bg-red-500 p-1 rounded transition-colors cursor-pointer"
              title="Close"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Window Content */}
        <div className={`overflow-hidden transition-all duration-300 ${isMinimized ? 'max-h-0' : 'max-h-[600px]'}`}>
          <div className={`p-6 bg-[#FDFDF8] ${isMaximized ? 'h-full overflow-auto' : 'min-h-[300px]'}`}>
            <div className="space-y-4">
              <p className="text-[#3a3a3a] text-sm">
                This is the window for: <strong>{title}</strong>
              </p>
              <div className="p-4 rounded border border-[#d4cfc0] text-xs text-[#3a3a3a] leading-relaxed">
                <p>📁 Window content for &apos;&apos;{title}&apos;&apos; goes here.</p>
                <p className="mt-2">You can add specific content for each item.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } else if (title === 'Coordinated Programs') {
    return (
      <div onMouseDown={onFocus} className={`bg-[#ebe7d9] border-2 border-[#d4cfc0] rounded-lg shadow-2xl overflow-hidden flex flex-col transition-all duration-300 ${isMaximized ? 'h-full' : ''}`}>
        {/* Window Title Bar */}
        <div
          onMouseDown={onMouseDown}
          className="bg-linear-to-r from-[#EAEBE5] to-[#EAEBE6] text-black px-4 py-3 flex items-center justify-between cursor-move select-none shrink-0"
        >
          <span className="text-sm font-semibold">{title}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={onMinimize}
              className="hover:bg-white/20 hover:shadow p-1 rounded transition-colors cursor-pointer"
              title="Minimize"
            >
              <Minus size={16} />
            </button>
            <button
              onClick={onMaximize}
              className="hover:bg-white/20 hover:shadow p-1 rounded transition-colors cursor-pointer"
              title="Maximize"
            >
              <Square size={16} />
            </button>
            <button
              onClick={onClose}
              className="hover:bg-red-500 p-1 rounded transition-colors cursor-pointer"
              title="Close"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Window Content */}
        <div className={`overflow-hidden transition-all duration-300 ${isMinimized ? 'max-h-0' : 'max-h-[600px]'}`}>
          <div className={`p-6 bg-[#FDFDF8] ${isMaximized ? 'h-full overflow-auto' : 'min-h-[300px]'}`}>
            <div className="space-y-4">
              <p className="text-[#3a3a3a] text-sm">
                This is the window for: <strong>{title}</strong>
              </p>
              <div className="p-4 rounded border border-[#d4cfc0] text-xs text-[#3a3a3a] leading-relaxed">
                <p>📁 Window content for &apos;&apos;{title}&apos;&apos; goes here.</p>
                <p className="mt-2">You can add specific content for each item.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } else if (title === 'My Profile') {
    return (
      <div onMouseDown={onFocus} className={`bg-[#ebe7d9] border-2 border-[#d4cfc0] rounded-lg shadow-2xl overflow-hidden flex flex-col transition-all duration-300 ${isMaximized ? 'h-full' : ''}`}>
        {/* Window Title Bar */}
        <div
          onMouseDown={onMouseDown}
          className="bg-linear-to-r from-[#EAEBE5] to-[#EAEBE6] text-black px-4 py-3 flex items-center justify-between cursor-move select-none shrink-0"
        >
          <span className="text-sm font-semibold">{title}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={onMinimize}
              className="hover:bg-white/20 hover:shadow p-1 rounded transition-colors cursor-pointer"
              title="Minimize"
            >
              <Minus size={16} />
            </button>
            <button
              onClick={onMaximize}
              className="hover:bg-white/20 hover:shadow p-1 rounded transition-colors cursor-pointer"
              title="Maximize"
            >
              <Square size={16} />
            </button>
            <button
              onClick={onClose}
              className="hover:bg-red-500 p-1 rounded transition-colors cursor-pointer"
              title="Close"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Window Content */}
        <div className={`overflow-hidden transition-all duration-300 ${isMinimized ? 'max-h-0' : 'max-h-[600px]'}`}>
          <div className={`p-6 bg-[#FDFDF8] ${isMaximized ? 'h-full overflow-auto' : 'min-h-[300px]'}`}>
            <div className="space-y-4">
              <p className="text-[#3a3a3a] text-sm">
                This is the window for: <strong>{title}</strong>
              </p>
              <div className="p-4 rounded border border-[#d4cfc0] text-xs text-[#3a3a3a] leading-relaxed">
                <p>📁 Window content for &apos;&apos;{title}&apos;&apos; goes here.</p>
                <p className="mt-2">You can add specific content for each item.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } else if (title === 'LeaderBoard') {
    return (
      <div onMouseDown={onFocus} className={`bg-[#ebe7d9] border-2 border-[#d4cfc0] rounded-lg shadow-2xl overflow-hidden flex flex-col transition-all duration-300 ${isMaximized ? 'h-full' : ''}`}>
        {/* Window Title Bar */}
        <div
          onMouseDown={onMouseDown}
          className="bg-linear-to-r from-[#EAEBE5] to-[#EAEBE6] text-black px-4 py-3 flex items-center justify-between cursor-move select-none shrink-0"
        >
          <span className="text-sm font-semibold">{title}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={onMinimize}
              className="hover:bg-white/20 hover:shadow p-1 rounded transition-colors cursor-pointer"
              title="Minimize"
            >
              <Minus size={16} />
            </button>
            <button
              onClick={onMaximize}
              className="hover:bg-white/20 hover:shadow p-1 rounded transition-colors cursor-pointer"
              title="Maximize"
            >
              <Square size={16} />
            </button>
            <button
              onClick={onClose}
              className="hover:bg-red-500 p-1 rounded transition-colors cursor-pointer"
              title="Close"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Window Content */}
        <div className={`overflow-hidden transition-all duration-300 ${isMinimized ? 'max-h-0' : 'max-h-[600px]'}`}>
          <div className={`p-6 bg-[#FDFDF8] ${isMaximized ? 'h-full overflow-auto' : 'min-h-[300px]'}`}>
            <div className="space-y-4">
              <p className="text-[#3a3a3a] text-sm">
                This is the window for: <strong>{title}</strong>
              </p>
              <div className="p-4 rounded border border-[#d4cfc0] text-xs text-[#3a3a3a] leading-relaxed">
                <p>📁 Window content for &apos;&apos;{title}&apos;&apos; goes here.</p>
                <p className="mt-2">You can add specific content for each item.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } else if (title === 'My Submission') {
    return (
      <div onMouseDown={onFocus} className={`bg-[#ebe7d9] border-2 border-[#d4cfc0] rounded-lg shadow-2xl overflow-hidden flex flex-col transition-all duration-300 ${isMaximized ? 'h-full' : ''}`}>
        {/* Window Title Bar */}
        <div
          onMouseDown={onMouseDown}
          className="bg-linear-to-r from-[#EAEBE5] to-[#EAEBE6] text-black px-4 py-3 flex items-center justify-between cursor-move select-none shrink-0"
        >
          <span className="text-sm font-semibold">{title}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={onMinimize}
              className="hover:bg-white/20 hover:shadow p-1 rounded transition-colors cursor-pointer"
              title="Minimize"
            >
              <Minus size={16} />
            </button>
            <button
              onClick={onMaximize}
              className="hover:bg-white/20 hover:shadow p-1 rounded transition-colors cursor-pointer"
              title="Maximize"
            >
              <Square size={16} />
            </button>
            <button
              onClick={onClose}
              className="hover:bg-red-500 p-1 rounded transition-colors cursor-pointer"
              title="Close"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Window Content */}
        <div className={`overflow-hidden transition-all duration-300 ${isMinimized ? 'max-h-0' : 'max-h-[600px]'}`}>
          <div className={`p-6 bg-[#FDFDF8] ${isMaximized ? 'h-full overflow-auto' : 'min-h-[300px]'}`}>
            <div className="space-y-4">
              <p className="text-[#3a3a3a] text-sm">
                This is the window for: <strong>{title}</strong>
              </p>
              <div className="p-4 rounded border border-[#d4cfc0] text-xs text-[#3a3a3a] leading-relaxed">
                <p>📁 Window content for &apos;&apos;{title}&apos;&apos; goes here.</p>
                <p className="mt-2">You can add specific content for each item.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } else if (title === 'Payment History') {
    return (
      <div onMouseDown={onFocus} className={`bg-[#ebe7d9] border-2 border-[#d4cfc0] rounded-lg shadow-2xl overflow-hidden flex flex-col transition-all duration-300 ${isMaximized ? 'h-full' : ''}`}>
        {/* Window Title Bar */}
        <div
          onMouseDown={onMouseDown}
          className="bg-linear-to-r from-[#EAEBE5] to-[#EAEBE6] text-black px-4 py-3 flex items-center justify-between cursor-move select-none shrink-0"
        >
          <span className="text-sm font-semibold">{title}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={onMinimize}
              className="hover:bg-white/20 hover:shadow p-1 rounded transition-colors cursor-pointer"
              title="Minimize"
            >
              <Minus size={16} />
            </button>
            <button
              onClick={onMaximize}
              className="hover:bg-white/20 hover:shadow p-1 rounded transition-colors cursor-pointer"
              title="Maximize"
            >
              <Square size={16} />
            </button>
            <button
              onClick={onClose}
              className="hover:bg-red-500 p-1 rounded transition-colors cursor-pointer"
              title="Close"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Window Content */}
        <div className={`overflow-hidden transition-all duration-300 ${isMinimized ? 'max-h-0' : 'max-h-[600px]'}`}>
          <div className={`p-6 bg-[#FDFDF8] ${isMaximized ? 'h-full overflow-auto' : 'min-h-[300px]'}`}>
            <div className="space-y-4">
              <p className="text-[#3a3a3a] text-sm">
                This is the window for: <strong>{title}</strong>
              </p>
              <div className="p-4 rounded border border-[#d4cfc0] text-xs text-[#3a3a3a] leading-relaxed">
                <p>📁 Window content for &apos;&apos;{title}&apos;&apos; goes here.</p>
                <p className="mt-2">You can add specific content for each item.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}