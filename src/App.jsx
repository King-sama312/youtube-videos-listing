import "./App.css";
import { useState, useEffect, useMemo } from 'react';

const API_URL = 'https://api.freeapi.app/api/v1/public/youtube/videos';

/* ---------- Icons ---------- */
const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);
const SearchIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);
const MicIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
  </svg>
);
const HomeIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);
const FireIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
  </svg>
);
const SubsIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
  </svg>
);
const LibraryIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
  </svg>
);
const PlayIcon = () => (
  <svg className="w-10 h-10 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
);
const EyeIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);
const LikeIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
  </svg>
);
const CloseIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

/* ---------- Helpers ---------- */
const formatDuration = (iso) => {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return '0:00';
  const h = parseInt(match[1] || 0);
  const m = parseInt(match[2] || 0);
  const s = parseInt(match[3] || 0);
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
};

const formatViews = (num) => {
  const n = parseInt(num);
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  return String(n);
};

const timeAgo = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime();
  const sec = Math.floor(diff / 1000);
  const min = Math.floor(sec / 60);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  const week = Math.floor(day / 7);
  const month = Math.floor(day / 30);
  const year = Math.floor(day / 365);
  if (year > 0) return `${year} year${year > 1 ? 's' : ''} ago`;
  if (month > 0) return `${month} month${month > 1 ? 's' : ''} ago`;
  if (week > 0) return `${week} week${week > 1 ? 's' : ''} ago`;
  if (day > 0) return `${day} day${day > 1 ? 's' : ''} ago`;
  if (hr > 0) return `${hr} hour${hr > 1 ? 's' : ''} ago`;
  if (min > 0) return `${min} minute${min > 1 ? 's' : ''} ago`;
  return 'Just now';
};

const getThumbnail = (thumbnails) =>
  thumbnails?.maxres?.url || thumbnails?.standard?.url || thumbnails?.high?.url || thumbnails?.medium?.url || thumbnails?.default?.url || '';

const getChannelInitial = (name) => (name ? name[0].toUpperCase() : '?');

const getAllTags = (videos) => {
  const set = new Set();
  videos.forEach((v) => v.items?.snippet?.tags?.forEach((t) => set.add(t)));
  return Array.from(set).slice(0, 15);
};

/* ---------- Component ---------- */
export default function App() {
  const [videos, setVideos] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(12);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchVideos = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_URL}?page=${page}&limit=${limit}`);
        const json = await res.json();
        if (json.success) {
          setVideos(json.data.data);
          setTotalPages(json.data.totalPages);
        } else {
          setError('Failed to load videos');
        }
      } catch {
        setError('Something went wrong');
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, [page, limit]);

  const allTags = useMemo(() => ['All', ...getAllTags(videos)], [videos]);

  const filtered = useMemo(() => {
    let data = [...videos];
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(
        (v) =>
          v.items.snippet.title.toLowerCase().includes(q) ||
          v.items.snippet.channelTitle.toLowerCase().includes(q)
      );
    }
    if (activeTag !== 'All') {
      data = data.filter((v) => v.items.snippet.tags?.includes(activeTag));
    }
    return data;
  }, [videos, search, activeTag]);

  const pageWindow = useMemo(() => {
    const max = 5;
    if (totalPages <= max) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (page <= 3) return [1, 2, 3, 4, 5];
    if (page >= totalPages - 2) return Array.from({ length: 5 }, (_, i) => totalPages - 4 + i);
    return [page - 2, page - 1, page, page + 1, page + 2];
  }, [page, totalPages]);

  const navItems = [
    { icon: <HomeIcon />, label: 'Home' },
    { icon: <FireIcon />, label: 'Trending' },
    { icon: <SubsIcon />, label: 'Subscriptions' },
    { icon: <LibraryIcon />, label: 'Library' },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* ===== Header ===== */}
      <header className="fixed top-0 left-0 right-0 bg-white z-40 border-b border-gray-200">
        <div className="flex items-center justify-between h-14 px-4">
          {/* Left */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <MenuIcon />
            </button>
            <a href="/" className="flex items-center gap-1.5">
              <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                <PlayIcon />
              </div>
              <span className="text-xl font-bold tracking-tight hidden sm:block">StreamTube</span>
            </a>
          </div>

          {/* Center Search */}
          <div className="flex-1 max-w-xl mx-4 hidden sm:flex items-center">
            <div className="flex-1 flex items-center">
              <input
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-4 pr-3 py-2 bg-white border border-gray-300 rounded-l-full text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
              />
              <button className="px-5 py-2 bg-gray-100 border border-l-0 border-gray-300 rounded-r-full hover:bg-gray-200 transition-colors">
                <SearchIcon />
              </button>
            </div>
            <button className="ml-3 p-2.5 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
              <MicIcon />
            </button>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            <button className="sm:hidden p-2 hover:bg-gray-100 rounded-full">
              <SearchIcon />
            </button>
            <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
              U
            </div>
          </div>
        </div>
      </header>

      {/* ===== Mobile Search Bar ===== */}
      <div className="sm:hidden fixed top-14 left-0 right-0 bg-white border-b border-gray-200 z-30 px-4 py-2 flex items-center gap-2">
        <input
          type="text"
          placeholder="Search videos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 pl-4 pr-3 py-2 bg-gray-100 rounded-full text-sm outline-none focus:ring-2 focus:ring-gray-200"
        />
        {search && (
          <button onClick={() => setSearch('')} className="p-1.5 hover:bg-gray-100 rounded-full">
            <CloseIcon />
          </button>
        )}
      </div>

      <div className="flex pt-14 sm:pt-14">
        {/* ===== Sidebar (Desktop) ===== */}
        <aside className="hidden md:flex flex-col w-16 lg:w-60 shrink-0 h-[calc(100vh-3.5rem)] sticky top-14 overflow-y-auto py-3">
          <div className="space-y-1 px-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                className={`w-full flex items-center gap-5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  item.label === 'Home' ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span className="shrink-0">{item.icon}</span>
                <span className="hidden lg:block">{item.label}</span>
              </button>
            ))}
          </div>
          <div className="hidden lg:block mt-4 pt-4 border-t border-gray-100 px-5">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Subscriptions</p>
            {['Hitesh Choudhary', 'Traversy Media', 'Fireship', 'Theo - t3.gg'].map((ch) => (
              <div key={ch} className="flex items-center gap-3 py-2 cursor-pointer hover:bg-gray-50 rounded-lg px-2 -mx-2">
                <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-[10px] font-bold">
                  {getChannelInitial(ch)}
                </div>
                <span className="text-sm text-gray-700 truncate">{ch}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* ===== Mobile Sidebar Drawer ===== */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
            <div className="absolute left-0 top-0 h-full w-64 bg-white shadow-2xl p-4 space-y-2">
              <div className="flex items-center gap-3 mb-6">
                <button onClick={() => setSidebarOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                  <MenuIcon />
                </button>
                <span className="text-xl font-bold">StreamTube</span>
              </div>
              {navItems.map((item) => (
                <button key={item.label} className="w-full flex items-center gap-4 px-3 py-3 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50">
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ===== Main ===== */}
        <main className="flex-1 min-w-0 px-4 sm:px-6 py-4 sm:py-6">
          {/* Tags */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-2 scrollbar-hide sticky top-0 bg-white z-20 -mx-4 px-4 sm:-mx-6 sm:px-6">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => { setActiveTag(tag); setPage(1); }}
                className={`shrink-0 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTag === tag
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Loading */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
              {[...Array(limit)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-video bg-gray-200 rounded-xl mb-3" />
                  <div className="flex gap-3">
                    <div className="w-9 h-9 bg-gray-200 rounded-full shrink-0" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-3/4" />
                      <div className="h-3 bg-gray-200 rounded w-1/2" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="text-center py-20">
              <p className="text-red-500 font-medium">{error}</p>
              <button onClick={() => window.location.reload()} className="mt-4 px-5 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800">
                Retry
              </button>
            </div>
          )}

          {/* Empty */}
          {!loading && !error && filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">No videos found.</p>
              <button
                onClick={() => { setSearch(''); setActiveTag('All'); setPage(1); }}
                className="mt-4 text-sm text-gray-900 underline underline-offset-4"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Grid */}
          {!loading && !error && filtered.length > 0 && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
                {filtered.map((video) => {
                  const snippet = video.items.snippet;
                  const stats = video.items.statistics;
                  const content = video.items.contentDetails;
                  const thumb = getThumbnail(snippet.thumbnails);

                  return (
                    <div key={video.items.id} className="group cursor-pointer">
                      {/* Thumbnail */}
                      <a
                        href={`https://www.youtube.com/watch?v=${video.items.id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="relative aspect-video bg-gray-100 rounded-xl overflow-hidden block mb-3"
                      >
                        <img
                          src={thumb}
                          alt={snippet.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        {/* Duration */}
                        <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-medium px-1.5 py-0.5 rounded">
                          {formatDuration(content.duration)}
                        </span>
                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity transform scale-75 group-hover:scale-100">
                            <PlayIcon />
                          </div>
                        </div>
                      </a>

                      {/* Meta */}
                      <div className="flex gap-3">
                        {/* Channel Avatar */}
                        <div className="shrink-0">
                          <div className="w-9 h-9 bg-linear-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                            {getChannelInitial(snippet.channelTitle)}
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 leading-snug mb-1 group-hover:text-gray-700">
                            {snippet.title}
                          </h3>
                          <p className="text-xs text-gray-500 hover:text-gray-700 transition-colors">
                            {snippet.channelTitle}
                          </p>
                          <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-0.5">
                            <span className="flex items-center gap-0.5">
                              <EyeIcon />
                              {formatViews(stats.viewCount)} views
                            </span>
                            <span>•</span>
                            <span>{timeAgo(snippet.publishedAt)}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-1">
                            <span className="flex items-center gap-0.5">
                              <LikeIcon />
                              {formatViews(stats.likeCount)}
                            </span>
                            <span>•</span>
                            <span>{stats.commentCount} comments</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center gap-2 mt-12">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-xl text-sm font-medium border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                <div className="flex items-center gap-1">
                  {pageWindow.map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-10 h-10 rounded-xl text-sm font-medium transition-colors ${
                        page === p ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 rounded-xl text-sm font-medium border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
              <p className="text-center text-xs text-gray-400 mt-3">Page {page} of {totalPages}</p>
            </>
          )}
        </main>
      </div>
    </div>
  );
}