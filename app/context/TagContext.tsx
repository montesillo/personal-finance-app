import React, { createContext, useContext, useState } from 'react';

// 1. Tipos
interface TagContextType {
  tags: string[];
  addTag: (tag: string) => void;
  removeTag: (tag: string) => void;
}

// 2. Contexto
const TagContext = createContext<TagContextType>({} as TagContextType);

// 3. Provider
export const TagProvider = ({ children }: { children: React.ReactNode }) => {
  const [tags, setTags] = useState<string[]>(['Comida', 'Transporte', 'Nómina', 'Ocio']);

  const addTag = (tag: string) => {
    if (!tag.trim() || tags.includes(tag)) return;
    setTags([...tags, tag]);
  };

  const removeTag = (tagToDelete: string) => {
    setTags(tags.filter(t => t !== tagToDelete));
  };

  return (
    <TagContext.Provider value={{ tags, addTag, removeTag }}>
      {children}
    </TagContext.Provider>
  );
};

// 4. Hook personalizado (Para no importar useContext en todos lados)
export const useTags = () => useContext(TagContext);