import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { gutenbergDownloadUrls, searchGutenberg, type GutenbergBook } from "../lib/gutenbergStore";

interface GutenbergStoreProps {
  onImport: (file: File, open?: boolean) => Promise<void>;
}

export function GutenbergStore({ onImport }: GutenbergStoreProps) {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<GutenbergBook[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = async (value = query) => {
    const term = value.trim() || "adventure";
    if (busy) return;
    setQuery(term);
    setBusy(true);
    setError(null);
    try {
      setBooks(await searchGutenberg(term));
    } catch (searchError) {
      setBooks([]);
      setError(searchError instanceof Error ? searchError.message : "搜索失败");
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (books.length === 0) void search("adventure");
    // Only load the default shelf once per opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const download = async (book: GutenbergBook) => {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const file = await downloadGutenberg(book);
      await onImport(file);
    } catch (downloadError) {
      setError(downloadError instanceof Error ? downloadError.message : String(downloadError));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="online-store__hero">
        <span className="eyebrow">PUBLIC DOMAIN</span>
        <h2>
          从公版书里，
          <br />
          挑一本开始。
        </h2>
        <div className="online-store__search">
          <input
            aria-label="搜索公版书"
            value={query}
            placeholder="搜索作者、书名，例如 Alice、Shakespeare"
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") void search();
            }}
          />
          <button className="button button--primary" onClick={() => void search()} disabled={busy}>
            {busy ? "正在找书…" : "搜索"}
          </button>
        </div>
        <p>来源：Project Gutenberg · 公版书免费阅读，请保留来源信息。</p>
      </div>

      {error ? <div className="store-error" role="status">
        <p>{error}</p>
        <button type="button" className="text-button" disabled={busy} onClick={() => void search()}>重试加载</button>
      </div> : null}
      <div className="online-store__grid">
        {books.map((book) => (
          <article className="online-book-card" key={book.id}>
            <div className="online-book-card__cover">
              {book.cover ? <img src={book.cover} alt="" loading="lazy" /> : <span>墨阅</span>}
            </div>
            <div className="online-book-card__body">
              <strong>{book.title}</strong>
              <small>{book.author}</small>
              <button className="text-button" onClick={() => void download(book)} disabled={busy}>
                下载 EPUB →
              </button>
            </div>
          </article>
        ))}
      </div>
      {!busy && books.length === 0 && !error ? (
        <p className="online-store__empty">搜索一本公版书开始阅读。</p>
      ) : null}
    </>
  );
}

async function downloadGutenberg(book: GutenbergBook): Promise<File> {
  let failure: unknown;
  for (const url of gutenbergDownloadUrls(book)) {
    try {
      const remote = await invoke<{ name: string; dataBase64: string }>("fetch_remote_book", { url });
      const bytes = Uint8Array.from(atob(remote.dataBase64), (character) => character.charCodeAt(0));
      return new File([bytes], remote.name, { type: "application/epub+zip" });
    } catch (error) {
      failure = error;
    }
  }
  throw failure;
}
