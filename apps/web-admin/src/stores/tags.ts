import { create } from 'zustand';

export interface TagItem {
  path: string;
  label: string;
  closable: boolean;
}

interface TagsState {
  tags: TagItem[];
  activeTag: string;
  addTag: (tag: TagItem) => void;
  removeTag: (path: string) => void;
  closeOthers: (path: string) => void;
  closeAll: () => void;
  setActiveTag: (path: string) => void;
}

const HOME_TAG: TagItem = { path: '/', label: 'Dashboard', closable: false };

export const useTagsStore = create<TagsState>((set, get) => ({
  tags: [HOME_TAG],
  activeTag: '/',

  addTag: (tag) => {
    const { tags } = get();
    if (!tags.find((t) => t.path === tag.path)) {
      set({ tags: [...tags, tag], activeTag: tag.path });
    } else {
      set({ activeTag: tag.path });
    }
  },

  removeTag: (path) => {
    const { tags, activeTag } = get();
    const filtered = tags.filter((t) => t.path !== path || !t.closable);
    let newActive = activeTag;
    if (activeTag === path) {
      const idx = tags.findIndex((t) => t.path === path);
      const prev = tags[idx - 1] ?? tags[0];
      newActive = prev?.path ?? '/';
    }
    set({ tags: filtered, activeTag: newActive });
  },

  closeOthers: (path) => {
    const { tags } = get();
    set({
      tags: tags.filter((t) => !t.closable || t.path === path),
      activeTag: path,
    });
  },

  closeAll: () => {
    set({ tags: [HOME_TAG], activeTag: '/' });
  },

  setActiveTag: (path) => set({ activeTag: path }),
}));
