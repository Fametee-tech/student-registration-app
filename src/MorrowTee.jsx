import React, { useState, useEffect } from 'react';
import "./App.css";

const STORAGE_KEY = "morrowtee-posts-v1";

const starterPosts = [
  {
    id: 1,
    author: "MorrowTee",
    handle: "@morrowtee",
    category: "Reflection",
    text: "Welcome to MorrowTee — a space for the little steps that make us who we are. What is one thing you are proud of today?",
    createdAt: new Date().toISOString(),
    marks: 3,
    marked: false,
    own: false,
  },
  {
    id: 2,
    author: "Ada Builds",
    handle: "@adabuilds",
    category: "Learning",
    text: "Today I finally understood how React state works. It took a few tries, but I kept going. Small progress is still progress.",
    createdAt: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
    marks: 8,
    marked: false,
    own: false,
  },
  {
    id: 3,
    author: "Tomi",
    handle: "@tomiwrites",
    category: "Life",
    text: "A reminder to myself: rest is part of the work, not a reward you have to earn.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    marks: 5,
    marked: false,
    own: false,
  },
];

const categories = ["Reflection", "Learning", "Life", "Creativity", "Milestone"];
const prompts = [
  "What small step did you take today that your past self would be proud of?",
  "What did today teach you?",
  "What are you choosing to keep moving toward?",
  "What is one thing you did even though it felt difficult?",
  "What would you like to remember about today?",
];

function getInitialPosts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    // If storage is unavailable or malformed, use the sample feed.
  }
  return starterPosts;
}

function timeAgo(dateString) {
  const seconds = Math.max(0, Math.floor((Date.now() - new Date(dateString).getTime()) / 1000));
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function App() {
  const [posts, setPosts] = useState(getInitialPosts);
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("Reflection");
  const [activeFilter, setActiveFilter] = useState("All marks");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch {
      setNotice("Your browser could not save posts locally.");
    }
  }, [posts]);

  function handleSubmit(event) {
    event.preventDefault();
    const cleanAuthor = author.trim();
    const cleanMessage = message.trim();

    if (!cleanAuthor || !cleanMessage) {
      setNotice("Add your name and a note before publishing.");
      return;
    }

    const newPost = {
      id: Date.now(),
      author: cleanAuthor,
      handle: `@${cleanAuthor.toLowerCase().replace(/\s+/g, "")}`,
      category,
      text: cleanMessage,
      createdAt: new Date().toISOString(),
      marks: 0,
      marked: false,
      own: true,
    };

    setPosts((currentPosts) => [newPost, ...currentPosts]);
    setAuthor("");
    setMessage("");
    setCategory("Reflection");
    setNotice("Your mark has been added to the feed.");
  }

  function handleMark(postId) {
    setPosts((currentPosts) =>
      currentPosts.map((post) => {
        if (post.id !== postId) return post;
        const isMarked = !post.marked;
        return {
          ...post,
          marked: isMarked,
          marks: Math.max(0, post.marks + (isMarked ? 1 : -1)),
        };
      })
    );
  }

  function handleDelete(postId) {
    setPosts((currentPosts) => currentPosts.filter((post) => post.id !== postId));
    setNotice("Your post has been removed.");
  }

  const visiblePosts =
    activeFilter === "All marks"
      ? posts
      : posts.filter((post) => post.category === activeFilter);

  const todayPrompt = prompts[new Date().getDate() % prompts.length];

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="MorrowTee home">
          <span className="brand-mark">m.</span>
          <span>Morrow<span className="brand-tee">Tee</span></span>
        </a>
        <span className="topbar-note">A little more becoming, every day.</span>
        <a className="topbar-link" href="#write">Write a mark <span aria-hidden="true">↗</span></a>
      </header>

      <main id="home" className="layout">
        <aside className="intro-panel">
          <p className="eyebrow">YOUR JOURNEY, IN WORDS</p>
          <h1>Every day,<br /><em>becoming.</em></h1>
          <p className="intro-copy">
            A quiet corner of the internet to share the small steps, honest lessons
            and moments that move you forward.
          </p>

          <div className="prompt-card">
            <div className="prompt-icon" aria-hidden="true">✳</div>
            <p className="prompt-label">TODAY’S REFLECTION</p>
            <p className="prompt-text">{todayPrompt}</p>
            <a href="#write" className="prompt-link">Reflect on this <span aria-hidden="true">→</span></a>
          </div>

          <div className="side-note">
            <span className="side-note-dot" />
            <p>Progress isn’t always loud.<br />Sometimes it’s simply showing up.</p>
          </div>
        </aside>

        <section className="feed-panel" aria-label="Community feed">
          <div className="feed-heading">
            <div>
              <p className="eyebrow">THE COMMUNITY</p>
              <h2>Recent marks</h2>
            </div>
            <span className="post-count">{posts.length} {posts.length === 1 ? "mark" : "marks"}</span>
          </div>

          <form id="write" className="composer" onSubmit={handleSubmit}>
            <div className="composer-top">
              <div className="avatar avatar-you">Y</div>
              <div className="composer-title">
                <strong>Leave a mark</strong>
                <span>Your next chapter starts here.</span>
              </div>
            </div>
            <label className="sr-only" htmlFor="author">Your name</label>
            <input
              id="author"
              className="name-input"
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              placeholder="Your name"
              maxLength={40}
            />
            <label className="sr-only" htmlFor="post-message">Write your progress note</label>
            <textarea
              id="post-message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="What are you learning, creating, or celebrating?"
              maxLength={500}
              rows={4}
            />
            <div className="composer-bottom">
              <div className="composer-tools">
                <label className="sr-only" htmlFor="category">Post category</label>
                <select id="category" value={category} onChange={(event) => setCategory(event.target.value)}>
                  {categories.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
                <span className="character-count">{message.length}/500</span>
              </div>
              <button className="publish-button" type="submit">Publish mark <span aria-hidden="true">↗</span></button>
            </div>
            {notice && <p className="notice" role="status">{notice}</p>}
          </form>

          <div className="filter-row" aria-label="Filter posts by category">
            {["All marks", ...categories].map((filter) => (
              <button
                key={filter}
                className={`filter-chip ${activeFilter === filter ? "active" : ""}`}
                type="button"
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="post-list">
            {visiblePosts.length === 0 ? (
              <div className="empty-state">
                <span aria-hidden="true">✳</span>
                <h3>No marks here yet.</h3>
                <p>Be the first to share a moment in {activeFilter.toLowerCase()}.</p>
              </div>
            ) : (
              visiblePosts.map((post) => (
                <article className="post-card" key={post.id}>
                  <div className="post-avatar">{post.author.trim().charAt(0).toUpperCase()}</div>
                  <div className="post-content">
                    <div className="post-meta">
                      <strong>{post.author}</strong>
                      <span>{post.handle}</span>
                      <span className="meta-dot">·</span>
                      <time dateTime={post.createdAt}>{timeAgo(post.createdAt)}</time>
                      <span className="post-category">{post.category}</span>
                    </div>
                    <p className="post-text">{post.text}</p>
                    <div className="post-actions">
                      <button
                        type="button"
                        className={`mark-button ${post.marked ? "marked" : ""}`}
                        onClick={() => handleMark(post.id)}
                        aria-pressed={post.marked}
                        aria-label={`${post.marked ? "Remove mark" : "Give mark"} to ${post.author}'s post`}
                      >
                        <span aria-hidden="true">{post.marked ? "✦" : "✧"}</span>
                        <span>{post.marks} {post.marks === 1 ? "Mark" : "Marks"}</span>
                      </button>
                      {post.own && (
                        <button className="delete-button" type="button" onClick={() => handleDelete(post.id)}>
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>

          <footer className="feed-footer">
            <span className="footer-star">✳</span>
            <p>You’re right where your next step begins.</p>
          </footer>
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} MorrowTee</span>
        <span>Every day, becoming.</span>
      </footer>
    </div>
  );
}
