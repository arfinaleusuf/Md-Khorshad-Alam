import { useCallback, useEffect, useRef, useState } from 'react';
import { portfolioData as defaultPortfolioData } from '../data/portfolioData';
import { AppDataContext } from './useAppData';

function deepMerge(base, override) {
  if (Array.isArray(base)) {
    return Array.isArray(override) ? override : base;
  }
  if (base && typeof base === 'object') {
    const result = { ...base };
    if (override && typeof override === 'object' && !Array.isArray(override)) {
      for (const key of Object.keys(override)) {
        result[key] = key in base ? deepMerge(base[key], override[key]) : override[key];
      }
    }
    return result;
  }
  return override !== undefined ? override : base;
}

async function apiFetch(url, options = {}) {
  const response = await fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });
  const body = await response.json().catch(() => ({}));
  return { response, body };
}

export function AppDataProvider({ children }) {
  const [siteData, setSiteData] = useState(defaultPortfolioData);
  const [role, setRole] = useState('general');
  const [adminUsername, setAdminUsername] = useState(null);
  const [messages, setMessages] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [dbConnected, setDbConnected] = useState(true);
  const [saveStatus, setSaveStatus] = useState('idle'); // 'idle' | 'saving' | 'saved' | 'error'

  const saveTimerRef = useRef(null);
  const latestDataRef = useRef(siteData);

  useEffect(() => {
    latestDataRef.current = siteData;
  }, [siteData]);

  const fetchMessages = useCallback(async () => {
    try {
      const { response, body } = await apiFetch('/api/messages');
      if (response.ok && Array.isArray(body.items)) {
        setMessages(body.items);
      }
    } catch {
      // Ignore transient errors when loading inbox.
    }
  }, []);

  const fetchAdmins = useCallback(async () => {
    try {
      const { response, body } = await apiFetch('/api/admins');
      if (response.ok && Array.isArray(body.items)) {
        setAdmins(body.items);
      }
    } catch {
      // Ignore transient errors when loading admin list.
    }
  }, []);

  // Load public content + current session role from Express/NeonDB
  useEffect(() => {
    let active = true;

    async function bootstrap() {
      try {
        const [contentRes, authRes] = await Promise.all([
          apiFetch('/api/content'),
          apiFetch('/api/auth/me'),
        ]);

        if (!active) return;

        if (!contentRes.response.ok && contentRes.response.status >= 500) {
          setDbConnected(false);
        } else {
          setDbConnected(true);
          if (contentRes.body?.data) {
            setSiteData({
              bn: deepMerge(defaultPortfolioData.bn, contentRes.body.data.bn),
              en: deepMerge(defaultPortfolioData.en, contentRes.body.data.en),
            });
          }
        }

        if (authRes.response.ok && authRes.body?.role === 'admin') {
          setRole('admin');
          setAdminUsername(authRes.body.username || null);
          fetchMessages();
          fetchAdmins();
        }
      } catch {
        if (active) setDbConnected(false);
      }
    }

    bootstrap();
    return () => {
      active = false;
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [fetchMessages, fetchAdmins]);

  const persistContentToDb = useCallback(async (payload) => {
    setSaveStatus('saving');
    try {
      const { response } = await apiFetch('/api/content', {
        method: 'PUT',
        body: JSON.stringify({ data: payload }),
      });
      if (response.ok) {
        setDbConnected(true);
        setSaveStatus('saved');
        return true;
      }
      if (response.status === 401 || response.status === 403) {
        setRole('general');
        setAdminUsername(null);
      }
      setSaveStatus('error');
      return false;
    } catch {
      setDbConnected(false);
      setSaveStatus('error');
      return false;
    }
  }, []);

  const scheduleSave = useCallback(
    (nextData) => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      setSaveStatus('saving');
      saveTimerRef.current = setTimeout(() => {
        persistContentToDb(nextData);
      }, 550);
    },
    [persistContentToDb]
  );

  const loginAsAdmin = async (username, password) => {
    try {
      const { response, body } = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });

      if (response.ok && body.role === 'admin') {
        setDbConnected(true);
        setRole('admin');
        setAdminUsername(body.username || username.trim());
        await Promise.all([fetchMessages(), fetchAdmins()]);
        return { ok: true };
      }

      if (response.status === 429) {
        return { ok: false, locked: true, waitSeconds: body.waitSeconds || 60 };
      }

      if (response.status >= 500) {
        setDbConnected(false);
        return { ok: false, serverError: body.error || 'Database unreachable.' };
      }

      return { ok: false, locked: false };
    } catch {
      setDbConnected(false);
      return { ok: false, serverError: 'Cannot reach Express API server.' };
    }
  };

  const logoutAdmin = async () => {
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // Clear local session state regardless.
    }
    setRole('general');
    setAdminUsername(null);
    setMessages([]);
    setAdmins([]);
    setSaveStatus('idle');
  };

  const updateLangData = (langKey, updater) => {
    if (role !== 'admin') return;
    setSiteData((prev) => {
      const updatedLang = typeof updater === 'function' ? updater(prev[langKey]) : updater;
      const next = { ...prev, [langKey]: updatedLang };
      scheduleSave(next);
      return next;
    });
  };

  const saveAllNow = async () => {
    if (role !== 'admin') return false;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    return persistContentToDb(latestDataRef.current);
  };

  const importAllData = async (imported) => {
    if (role !== 'admin') return false;
    if (!imported || typeof imported !== 'object' || !imported.bn || !imported.en) {
      return false;
    }
    const merged = {
      bn: deepMerge(defaultPortfolioData.bn, imported.bn),
      en: deepMerge(defaultPortfolioData.en, imported.en),
    };
    setSiteData(merged);
    return persistContentToDb(merged);
  };

  const resetAllData = async () => {
    if (role !== 'admin') return false;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    setSiteData(defaultPortfolioData);
    setSaveStatus('saving');
    try {
      const { response } = await apiFetch('/api/content/reset', { method: 'POST' });
      if (response.ok) {
        setSaveStatus('saved');
        return true;
      }
      setSaveStatus('error');
      return false;
    } catch {
      setSaveStatus('error');
      return false;
    }
  };

  const addCitizenMessage = async (entry) => {
    try {
      const { response, body } = await apiFetch('/api/messages', {
        method: 'POST',
        body: JSON.stringify(entry),
      });
      if (response.ok && body.item) {
        if (role === 'admin') {
          setMessages((prev) => [body.item, ...prev]);
        }
        return { ok: true };
      }
      return { ok: false, error: body.error || 'Failed to submit message.' };
    } catch {
      return { ok: false, error: 'Could not reach server.' };
    }
  };

  const deleteCitizenMessage = async (id) => {
    if (role !== 'admin') return;
    setMessages((prev) => prev.filter((item) => item.id !== id));
    await apiFetch(`/api/messages/${id}`, { method: 'DELETE' }).catch(() => {});
  };

  const clearCitizenMessages = async () => {
    if (role !== 'admin') return;
    setMessages([]);
    await apiFetch('/api/messages', { method: 'DELETE' }).catch(() => {});
  };

  const createAdminAccount = async (username, password) => {
    if (role !== 'admin') return { ok: false, error: 'Unauthorized.' };
    try {
      const { response, body } = await apiFetch('/api/admins', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });
      if (response.ok && body.admin) {
        setAdmins((prev) => [...prev, body.admin]);
        return { ok: true, admin: body.admin };
      }
      return { ok: false, error: body.error || 'Failed to create admin.' };
    } catch {
      return { ok: false, error: 'Could not reach server.' };
    }
  };

  const deleteAdminAccount = async (id) => {
    if (role !== 'admin') return { ok: false, error: 'Unauthorized.' };
    try {
      const { response, body } = await apiFetch(`/api/admins/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        setAdmins((prev) => prev.filter((item) => item.id !== id));
        return { ok: true };
      }
      return { ok: false, error: body.error || 'Failed to delete admin.' };
    } catch {
      return { ok: false, error: 'Could not reach server.' };
    }
  };

  const importYouTubeChannel = async ({ channel, syncBothLanguages = true, activeLang = 'bn' }) => {
    if (role !== 'admin') return { ok: false, error: 'Unauthorized.' };
    try {
      const { response, body } = await apiFetch('/api/youtube/import', {
        method: 'POST',
        body: JSON.stringify({ channel }),
      });
      if (!response.ok || !Array.isArray(body.videos)) {
        return { ok: false, error: body.error || 'Failed to import YouTube videos.' };
      }

      const mergeVideos = (existingItems = []) => {
        const map = new Map();
        for (const vid of body.videos) {
          map.set(vid.videoId, vid);
        }
        for (const old of existingItems) {
          if (!map.has(old.videoId)) {
            map.set(old.videoId, old);
          }
        }
        return Array.from(map.values()).slice(0, 24);
      };

      let nextState = null;
      setSiteData((prev) => {
        const updateBranch = (branch) => ({
          ...branch,
          videos: {
            ...branch.videos,
            channelUrl: body.channelUrl || branch.videos?.channelUrl || '',
            items: mergeVideos(branch.videos?.items),
          },
        });

        nextState = syncBothLanguages
          ? {
              bn: updateBranch(prev.bn),
              en: updateBranch(prev.en),
            }
          : {
              ...prev,
              [activeLang]: updateBranch(prev[activeLang]),
            };
        return nextState;
      });

      if (nextState) {
        await persistContentToDb(nextState);
      }

      return {
        ok: true,
        count: body.videos.length,
        channelTitle: body.channelTitle || '',
        channelUrl: body.channelUrl || '',
      };
    } catch {
      return { ok: false, error: 'Could not reach server.' };
    }
  };

  return (
    <AppDataContext.Provider
      value={{
        role,
        isAdmin: role === 'admin',
        adminUsername,
        siteData,
        messages,
        admins,
        dbConnected,
        saveStatus,
        loginAsAdmin,
        logoutAdmin,
        updateLangData,
        saveAllNow,
        importAllData,
        resetAllData,
        addCitizenMessage,
        deleteCitizenMessage,
        clearCitizenMessages,
        refreshMessages: fetchMessages,
        createAdminAccount,
        deleteAdminAccount,
        refreshAdmins: fetchAdmins,
        importYouTubeChannel,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}
