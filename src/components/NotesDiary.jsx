import React, { useMemo, useState, useEffect } from 'react';
import './NotesDiary.css';

const STORAGE_KEY = 'react-notes-diary-items';

const NotesDiary = () => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    try {
      return JSON.parse(saved);
    } catch {
      return [];
    }
  });

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [type, setType] = useState('note'); // note | diary
  const [query, setQuery] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(i =>
      i.title.toLowerCase().includes(q) || i.content.toLowerCase().includes(q)
    );
  }, [items, query]);

  const addItem = () => {
    if (!title.trim() && !content.trim()) return;
    const now = new Date();
    const newItem = {
      id: Date.now(),
      type,
      title: title.trim() || (type === 'diary' ? now.toDateString() : 'Untitled'),
      content: content.trim(),
      createdAt: now.toISOString(),
    };
    setItems([newItem, ...items]);
    setTitle('');
    setContent('');
  };

  const removeItem = (id) => setItems(items.filter(i => i.id !== id));

  return (
    <div className="notes-diary">
      <h1>Notes & Diary</h1>

      <div className="composer card">
        <div className="composer-row">
          <select value={type} onChange={e => setType(e.target.value)} aria-label="Type">
            <option value="note">Note</option>
            <option value="diary">Diary</option>
          </select>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
        </div>
        <textarea
          placeholder={type === 'diary' ? 'What happened today?' : 'Write your note...'}
          rows={6}
          value={content}
          onChange={e => setContent(e.target.value)}
        />
        <div className="composer-actions">
          <button onClick={addItem}>Save</button>
        </div>
      </div>

      <div className="toolbar">
        <input
          className="search"
          type="search"
          placeholder="Search notes & diary..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      <ul className="items">
        {filtered.map(item => (
          <li key={item.id} className="item card">
            <div className="item-header">
              <span className={`badge ${item.type === 'diary' ? 'is-diary' : 'is-note'}`}>
                {item.type === 'diary' ? 'Diary' : 'Note'}
              </span>
              <h3>{item.title}</h3>
              <time className="text-muted">{new Date(item.createdAt).toLocaleString()}</time>
            </div>
            <p>{item.content}</p>
            <div className="item-actions">
              <button className="delete" onClick={() => removeItem(item.id)}>Delete</button>
            </div>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="empty text-muted">No notes yet. Create your first one above.</li>
        )}
      </ul>
    </div>
  );
};

export default NotesDiary;


