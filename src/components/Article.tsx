import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import { useUserContext } from "../context/useUserContext";

const Article: React.FC = () => {
  const { currentUser, isLoggedIn } = useUserContext();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  type SavedArticle = {
    id: string;
    title: string;
    content: string;
  };

  if (!isLoggedIn || !currentUser) {
    return <Navigate to="/" replace />;
  }

  let savedCount = 0;
  try {
    savedCount = JSON.parse(
      localStorage.getItem(`articles_${currentUser.id}`) || "[]",
    ).length;
  } catch {
    savedCount = 0;
  }

  const handleSave = () => {
    if (!title.trim() || !content.trim()) return;

    const article: SavedArticle = { title, content, id: Date.now().toString() };
    const key = `articles_${currentUser.id}`;

    let existingArticles: SavedArticle[] = [];
    try {
      existingArticles = JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
      existingArticles = [];
    }

    existingArticles.push(article);
    localStorage.setItem(key, JSON.stringify(existingArticles));

    setTitle("");
    setContent("");
  };

  return (
    <main className="article-page">
      <section className="article-shell">
        <div className="article-copy">
          <p className="article-eyebrow">Create article</p>
          <h1>Write something</h1>
          <p>Save an article to local storage</p>
          <div className="article-meta">
            <span>Author ID: {currentUser.id}</span>
            <span>Saved articles: {savedCount}</span>
          </div>
        </div>

        <form
          className="article-form"
          onSubmit={(e) => {
            e.preventDefault();
            handleSave();
          }}
        >
          <div className="article-field">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="A short, clear headline"
              required
            />
          </div>
          <div className="article-field">
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your article here..."
              required
              rows={10}
            />
          </div>
          <button type="submit">Save Article</button>
        </form>
      </section>
    </main>
  );
};

export default Article;
