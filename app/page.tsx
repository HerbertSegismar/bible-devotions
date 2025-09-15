"use client";

import { useState, useEffect } from "react";

interface BibleVerse {
  book: string;
  chapter: string;
  verse: string;
  text: string;
  translation: string;
}

interface BibleVerseData {
  verse: number;
  text: string;
}

interface BibleBook {
  name: string;
  chapters: number;
  verses: number[];
}

const bibleBooks: BibleBook[] = [
  // Old Testament
  {
    name: "Genesis",
    chapters: 50,
    verses: [
      31, 25, 24, 26, 32, 22, 24, 22, 29, 32, 32, 20, 18, 24, 21, 16, 27, 33,
      38, 18, 34, 24, 20, 67, 34, 35, 46, 22, 35, 43, 55, 32, 20, 31, 29, 43,
      36, 30, 23, 23, 57, 38, 34, 34, 28, 34, 31, 22, 33, 26,
    ],
  },
  {
    name: "Exodus",
    chapters: 40,
    verses: [
      22, 25, 22, 31, 23, 30, 25, 32, 35, 29, 10, 51, 22, 31, 27, 36, 16, 27,
      25, 26, 36, 31, 33, 18, 40, 37, 21, 43, 46, 38, 18, 35, 23, 35, 35, 38,
      29, 31, 43, 38,
    ],
  },
  {
    name: "Leviticus",
    chapters: 27,
    verses: [
      17, 16, 17, 35, 19, 30, 38, 36, 24, 20, 47, 8, 59, 57, 33, 34, 16, 30, 37,
      27, 24, 33, 44, 23, 55, 46, 34,
    ],
  },
  {
    name: "Numbers",
    chapters: 36,
    verses: [
      54, 34, 51, 49, 31, 27, 89, 26, 23, 36, 35, 16, 33, 45, 41, 50, 13, 32,
      22, 29, 35, 41, 30, 25, 18, 65, 23, 31, 40, 16, 54, 42, 56, 29, 34, 13,
    ],
  },
  {
    name: "Deuteronomy",
    chapters: 34,
    verses: [
      46, 37, 29, 49, 33, 25, 26, 20, 29, 22, 32, 32, 18, 29, 23, 22, 20, 22,
      21, 20, 23, 30, 25, 22, 19, 19, 26, 68, 29, 20, 30, 52, 29, 12,
    ],
  },
  {
    name: "Joshua",
    chapters: 24,
    verses: [
      18, 24, 17, 24, 15, 27, 26, 35, 27, 43, 23, 24, 33, 15, 63, 10, 18, 28,
      51, 9, 45, 34, 16, 33,
    ],
  },
  {
    name: "Judges",
    chapters: 21,
    verses: [
      36, 23, 31, 24, 31, 40, 25, 35, 57, 18, 40, 15, 25, 20, 20, 31, 13, 31,
      30, 48, 25,
    ],
  },
  { name: "Ruth", chapters: 4, verses: [22, 23, 18, 22] },
  {
    name: "1 Samuel",
    chapters: 31,
    verses: [
      28, 36, 21, 22, 12, 21, 17, 22, 27, 27, 15, 25, 23, 52, 35, 23, 58, 30,
      24, 42, 15, 23, 29, 22, 44, 25, 12, 25, 11, 31, 13,
    ],
  },
  {
    name: "2 Samuel",
    chapters: 24,
    verses: [
      27, 32, 39, 12, 25, 23, 29, 18, 13, 19, 27, 31, 39, 33, 37, 23, 29, 33,
      43, 26, 22, 51, 39, 25,
    ],
  },
  {
    name: "1 Kings",
    chapters: 22,
    verses: [
      53, 46, 28, 34, 18, 38, 51, 66, 28, 29, 43, 33, 34, 31, 34, 34, 24, 46,
      21, 43, 29, 53,
    ],
  },
  {
    name: "2 Kings",
    chapters: 25,
    verses: [
      18, 25, 27, 44, 27, 33, 20, 29, 37, 36, 21, 21, 25, 29, 38, 20, 41, 37,
      37, 21, 26, 20, 37, 20, 30,
    ],
  },
  {
    name: "1 Chronicles",
    chapters: 29,
    verses: [
      54, 55, 24, 43, 26, 81, 40, 40, 44, 14, 47, 40, 14, 17, 29, 43, 27, 17,
      19, 8, 30, 19, 32, 31, 31, 32, 34, 21, 30,
    ],
  },
  {
    name: "2 Chronicles",
    chapters: 36,
    verses: [
      17, 18, 17, 22, 14, 42, 22, 18, 31, 19, 23, 16, 22, 15, 19, 14, 19, 34,
      11, 37, 20, 12, 21, 27, 28, 23, 9, 27, 36, 27, 21, 33, 25, 33, 27, 23,
    ],
  },
  {
    name: "Ezra",
    chapters: 10,
    verses: [11, 70, 13, 24, 17, 22, 28, 36, 15, 44],
  },
  {
    name: "Nehemiah",
    chapters: 13,
    verses: [11, 20, 32, 23, 19, 19, 73, 18, 38, 39, 36, 47, 31],
  },
  {
    name: "Esther",
    chapters: 10,
    verses: [22, 23, 15, 17, 14, 14, 10, 17, 32, 3],
  },
  {
    name: "Job",
    chapters: 42,
    verses: [
      22, 13, 26, 21, 27, 30, 21, 22, 35, 22, 20, 25, 28, 22, 35, 22, 16, 21,
      29, 29, 34, 30, 17, 25, 6, 14, 23, 28, 25, 31, 40, 22, 33, 37, 16, 33, 24,
      41, 30, 24, 34, 17,
    ],
  },
  {
    name: "Psalms",
    chapters: 150,
    verses: [
      6, 12, 8, 8, 12, 10, 17, 9, 20, 18, 7, 8, 6, 7, 5, 11, 15, 50, 14, 9, 13,
      31, 6, 10, 22, 12, 14, 9, 11, 12, 24, 11, 22, 22, 28, 12, 40, 22, 13, 17,
      13, 11, 5, 26, 17, 11, 9, 14, 20, 23, 19, 9, 6, 7, 23, 13, 11, 11, 17, 12,
      8, 12, 11, 10, 13, 20, 7, 35, 36, 5, 24, 20, 28, 23, 10, 12, 20, 72, 13,
      19, 16, 8, 18, 12, 13, 17, 7, 18, 52, 17, 16, 15, 5, 23, 11, 13, 12, 9, 9,
      5, 8, 28, 22, 35, 45, 48, 43, 13, 31, 7, 10, 10, 9, 8, 18, 19, 2, 29, 176,
      7, 8, 9, 4, 8, 5, 6, 5, 6, 8, 8, 3, 18, 3, 3, 21, 26, 9, 8, 24, 13, 10, 7,
      12, 15, 21, 10, 20, 14, 9, 6,
    ],
  },
  {
    name: "Proverbs",
    chapters: 31,
    verses: [
      33, 22, 35, 27, 23, 35, 27, 36, 18, 32, 31, 28, 25, 35, 33, 33, 28, 24,
      29, 30, 31, 29, 35, 34, 28, 28, 27, 28, 27, 33, 31,
    ],
  },
  {
    name: "Ecclesiastes",
    chapters: 12,
    verses: [18, 26, 22, 16, 20, 12, 29, 17, 18, 20, 10, 14],
  },
  {
    name: "Song of Solomon",
    chapters: 8,
    verses: [17, 17, 11, 16, 16, 13, 13, 14],
  },
  {
    name: "Isaiah",
    chapters: 66,
    verses: [
      31, 22, 26, 6, 30, 13, 25, 22, 21, 34, 16, 6, 22, 32, 9, 14, 14, 7, 25, 6,
      17, 25, 18, 23, 12, 21, 13, 29, 24, 33, 9, 20, 24, 17, 10, 22, 38, 22, 8,
      31, 29, 25, 28, 28, 25, 13, 15, 22, 26, 11, 23, 15, 12, 17, 13, 12, 21,
      14, 21, 22, 11, 12, 19, 12, 25, 24,
    ],
  },
  {
    name: "Jeremiah",
    chapters: 52,
    verses: [
      19, 37, 25, 31, 31, 30, 34, 22, 26, 25, 23, 17, 27, 22, 21, 21, 27, 23,
      15, 18, 14, 30, 40, 10, 38, 24, 22, 17, 32, 24, 40, 44, 26, 22, 19, 32,
      21, 28, 18, 16, 18, 22, 13, 30, 5, 28, 7, 47, 39, 46, 64, 34,
    ],
  },
  { name: "Lamentations", chapters: 5, verses: [22, 22, 66, 22, 22] },
  {
    name: "Ezekiel",
    chapters: 48,
    verses: [
      28, 10, 27, 17, 17, 14, 27, 18, 11, 22, 25, 28, 23, 23, 8, 63, 24, 32, 14,
      49, 32, 31, 49, 27, 17, 21, 36, 26, 21, 26, 18, 32, 33, 31, 15, 38, 28,
      23, 29, 49, 26, 20, 27, 31, 25, 24, 23, 35,
    ],
  },
  {
    name: "Daniel",
    chapters: 12,
    verses: [21, 49, 30, 37, 31, 28, 28, 27, 27, 21, 45, 13],
  },
  {
    name: "Hosea",
    chapters: 14,
    verses: [11, 23, 5, 19, 15, 11, 16, 14, 17, 15, 12, 14, 16, 9],
  },
  { name: "Joel", chapters: 3, verses: [20, 32, 21] },
  { name: "Amos", chapters: 9, verses: [15, 16, 15, 13, 27, 14, 17, 14, 15] },
  { name: "Obadiah", chapters: 1, verses: [21] },
  { name: "Jonah", chapters: 4, verses: [17, 10, 10, 11] },
  { name: "Micah", chapters: 7, verses: [16, 13, 12, 13, 15, 16, 20] },
  { name: "Nahum", chapters: 3, verses: [15, 13, 19] },
  { name: "Habakkuk", chapters: 3, verses: [17, 20, 19] },
  { name: "Zephaniah", chapters: 3, verses: [18, 15, 20] },
  { name: "Haggai", chapters: 2, verses: [15, 23] },
  {
    name: "Zechariah",
    chapters: 14,
    verses: [21, 13, 10, 14, 11, 15, 14, 23, 17, 12, 17, 14, 9, 21],
  },
  { name: "Malachi", chapters: 4, verses: [14, 17, 18, 6] },

  // New Testament
  {
    name: "Matthew",
    chapters: 28,
    verses: [
      25, 23, 17, 25, 48, 34, 29, 34, 38, 42, 30, 50, 58, 36, 39, 28, 27, 35,
      30, 34, 46, 46, 39, 51, 46, 75, 66, 20,
    ],
  },
  {
    name: "Mark",
    chapters: 16,
    verses: [45, 28, 35, 41, 43, 56, 37, 38, 50, 52, 33, 44, 37, 72, 47, 20],
  },
  {
    name: "Luke",
    chapters: 24,
    verses: [
      80, 52, 38, 44, 39, 49, 50, 56, 62, 42, 54, 59, 35, 35, 32, 31, 37, 43,
      48, 47, 38, 71, 56, 53,
    ],
  },
  {
    name: "John",
    chapters: 21,
    verses: [
      51, 25, 36, 54, 47, 71, 53, 59, 41, 42, 57, 50, 38, 31, 27, 33, 26, 40,
      42, 31, 25,
    ],
  },
  {
    name: "Acts",
    chapters: 28,
    verses: [
      26, 47, 26, 37, 42, 15, 60, 40, 43, 48, 30, 25, 52, 28, 41, 40, 34, 28,
      41, 38, 40, 30, 35, 27, 27, 32, 44, 31,
    ],
  },
  {
    name: "Romans",
    chapters: 16,
    verses: [32, 29, 31, 25, 21, 23, 25, 39, 33, 21, 36, 21, 14, 23, 33, 27],
  },
  {
    name: "1 Corinthians",
    chapters: 16,
    verses: [31, 16, 23, 21, 13, 20, 40, 13, 27, 33, 34, 31, 13, 40, 58, 24],
  },
  {
    name: "2 Corinthians",
    chapters: 13,
    verses: [24, 17, 18, 18, 21, 18, 16, 24, 15, 18, 33, 21, 14],
  },
  { name: "Galatians", chapters: 6, verses: [24, 21, 29, 31, 26, 18] },
  { name: "Ephesians", chapters: 6, verses: [23, 22, 21, 32, 33, 24] },
  { name: "Philippians", chapters: 4, verses: [30, 30, 21, 23] },
  { name: "Colossians", chapters: 4, verses: [29, 23, 25, 18] },
  { name: "1 Thessalonians", chapters: 5, verses: [10, 20, 13, 18, 28] },
  { name: "2 Thessalonians", chapters: 3, verses: [12, 17, 18] },
  { name: "1 Timothy", chapters: 6, verses: [20, 15, 16, 16, 25, 21] },
  { name: "2 Timothy", chapters: 4, verses: [18, 26, 17, 22] },
  { name: "Titus", chapters: 3, verses: [16, 15, 15] },
  { name: "Philemon", chapters: 1, verses: [25] },
  {
    name: "Hebrews",
    chapters: 13,
    verses: [14, 18, 19, 16, 14, 20, 28, 13, 28, 39, 40, 29, 25],
  },
  { name: "James", chapters: 5, verses: [27, 26, 18, 17, 20] },
  { name: "1 Peter", chapters: 5, verses: [25, 25, 22, 19, 14] },
  { name: "2 Peter", chapters: 3, verses: [21, 22, 18] },
  { name: "1 John", chapters: 5, verses: [10, 29, 24, 21, 21] },
  { name: "2 John", chapters: 1, verses: [13] },
  { name: "3 John", chapters: 1, verses: [15] },
  { name: "Jude", chapters: 1, verses: [25] },
  {
    name: "Revelation",
    chapters: 22,
    verses: [
      20, 29, 22, 11, 14, 17, 17, 13, 21, 11, 19, 17, 18, 20, 8, 21, 18, 24, 21,
      15, 27, 21,
    ],
  },
];

const translations = [
  { id: "asv", name: "American Standard Version (ASV)" },
  { id: "ylt", name: "Young's Literal Translation (YLT)" },
  { id: "kjv", name: "King James Version (KJV)" },
  { id: "web", name: "World English Bible (WEB)" },
  { id: "bbe", name: "Bible in Basic English (BBE)" },
  { id: "bsb", name: "Berean Standard Bible (BSB)" },
  { id: "dra", name: "Douay-Rheims Bible (DRA)" },
  { id: "gnv", name: "Geneva Bible (GNV)" },
  { id: "lsv", name: "Literal Standard Version (LSV)" },
  { id: "wmb", name: "World Messianic Bible (WMB)" },
  { id: "t4t", name: "Translation for Translators (T4T)" },
];

const examples = [
  {
    book: "genesis",
    chapter: "1",
    verse: "1",
    translation: "asv",
    label: "Genesis 1:1 (ASV)",
  },
  {
    book: "john",
    chapter: "3",
    verse: "16",
    translation: "kjv",
    label: "John 3:16 (KJV)",
  },
  {
    book: "psalms",
    chapter: "23",
    verse: "",
    translation: "asv",
    label: "Psalm 23 (Full Chapter)",
  },
];

export default function BibleVerseFinder() {
  const [book, setBook] = useState("john");
  const [chapter, setChapter] = useState("3");
  const [verse, setVerse] = useState("16");
  const [translation, setTranslation] = useState("kjv");
  const [verseData, setVerseData] = useState<BibleVerse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showExamples, setShowExamples] = useState(false);
  const [selectedBookDetails, setSelectedBookDetails] =
    useState<BibleBook | null>(null);
  const [verseRange, setVerseRange] = useState<string>("");

  // Update selected book details when book changes
  useEffect(() => {
    const bookData = bibleBooks.find(
      (b) => b.name.toLowerCase() === book.toLowerCase()
    );
    setSelectedBookDetails(bookData || null);
    setVerseRange("");
  }, [book]);

  // Update verse range when chapter changes
  useEffect(() => {
    if (selectedBookDetails && chapter) {
      const chapterNum = parseInt(chapter);
      if (
        !isNaN(chapterNum) &&
        chapterNum >= 1 &&
        chapterNum <= selectedBookDetails.chapters
      ) {
        const versesInChapter = selectedBookDetails.verses[chapterNum - 1];
        setVerseRange(`1-${versesInChapter}`);
      } else {
        setVerseRange("");
      }
    } else {
      setVerseRange("");
    }
  }, [chapter, selectedBookDetails]);

  const fetchVerse = async () => {
    setLoading(true);
    setError(null);

    try {
      let url: string;
      const isChapterRequest = !verse.trim();

      if (isChapterRequest) {
        // Fetch entire chapter if verse is empty
        url = `https://bible-api.com/${book}+${chapter}?translation=${translation}`;
      } else {
        // Fetch specific verse
        url = `https://bible-api.com/${book}+${chapter}:${verse}?translation=${translation}`;
      }

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(
          isChapterRequest
            ? "Chapter not found. Please check the reference."
            : "Verse not found. Please check the reference."
        );
      }

      const data = await response.json();

      if (isChapterRequest) {
        // Handle chapter response
        let fullText = "";

        if (data.verses && Array.isArray(data.verses)) {
          data.verses.forEach((verse: BibleVerseData) => {
            fullText += `${verse.verse} ${verse.text}\n\n`;
          });
        } else {
          fullText = "Chapter text is available but in an unexpected format.";
        }

        setVerseData({
          book: data.book_name || book.charAt(0).toUpperCase() + book.slice(1),
          chapter: chapter,
          verse: "1-" + (data.verses?.length || "?"),
          text: fullText,
          translation: translation.toUpperCase(),
        });
      } else {
        // Handle verse response
        setVerseData({
          book: data.book_name || book.charAt(0).toUpperCase() + book.slice(1),
          chapter: chapter,
          verse: verse,
          text: data.text || "Verse text not available",
          translation: translation.toUpperCase(),
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch content");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchVerse();
  };

  const loadExample = (example: (typeof examples)[0]) => {
    setBook(example.book);
    setChapter(example.chapter);
    setVerse(example.verse);
    setTranslation(example.translation);

    // Auto-fetch the example
    setTimeout(() => fetchVerse(), 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-2">
            Bible Verse Finder
          </h1>
          <p className="text-lg text-indigo-700">
            Discover and read Bible verses from multiple translations
          </p>
        </header>

        <div className="bg-white rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6 mb-6 md:mb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <label
                  htmlFor="book"
                  className="block text-sm font-medium text-gray-800 mb-1"
                >
                  Book
                </label>
                <input
                  type="text"
                  id="book"
                  value={book.toUpperCase()}
                  onChange={(e) =>
                    setBook(e.target.value.toLowerCase().replace(/\s+/g, ""))
                  }
                  placeholder="e.g. john"
                  className="w-full px-4 py-3 border border-gray-400 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white"
                  required
                />
                <p className="mt-1 text-xs text-gray-600">
                  Enter book name (e.g. genesis, john)
                </p>

                {/* Book grid */}
                <div className="mt-4">
                  <p className="text-xs font-medium text-gray-800 mb-2">
                    Select a book:
                  </p>
                  <div className="grid grid-cols-5 gap-2 max-h-40 overflow-y-auto">
                    {bibleBooks.map((bibleBook) => (
                      <button
                        key={bibleBook.name}
                        type="button"
                        onClick={() => {
                          setBook(
                            bibleBook.name.toLowerCase().replace(/\s+/g, "")
                          );
                          setChapter("1");
                          setVerse("1");
                        }}
                        className={`text-xs p-1 rounded transition-colors ${
                          book ===
                          bibleBook.name.toLowerCase().replace(/\s+/g, "")
                            ? "bg-indigo-600 text-white"
                            : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                        }`}
                      >
                        {bibleBook.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chapter hint */}
                {selectedBookDetails && (
                  <p className="mt-2 text-xs text-gray-600">
                    Available chapters: 1-{selectedBookDetails.chapters}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="chapter"
                  className="block text-sm font-medium text-gray-800 mb-1"
                >
                  Chapter
                </label>
                <input
                  type="number"
                  id="chapter"
                  min="1"
                  value={chapter}
                  onChange={(e) => setChapter(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-400 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white"
                  required
                />
                {/* Verse range hint */}
                {verseRange && (
                  <p className="mt-1 text-xs text-gray-600">
                    Available verses: {verseRange}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="verse"
                  className="block text-sm font-medium text-gray-800 mb-1"
                >
                  Verse (Optional)
                </label>
                <input
                  type="number"
                  id="verse"
                  min="1"
                  value={verse}
                  onChange={(e) => setVerse(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-400 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white"
                  placeholder="Optional"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="translation"
                  className="block text-sm font-medium text-gray-800 mb-1"
                >
                  Translation
                </label>
                <select
                  id="translation"
                  value={translation}
                  onChange={(e) => setTranslation(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-400 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white"
                >
                  {translations.map((trans) => (
                    <option key={trans.id} value={trans.id}>
                      {trans.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-indigo-700 text-white py-3 rounded-lg font-medium hover:bg-indigo-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Fetching...
                    </span>
                  ) : !verse.trim() ? (
                    "Get Full Chapter"
                  ) : (
                    "Get Bible Verse"
                  )}
                </button>
              </div>
            </div>
          </form>

          <div className="mt-6 pt-4 border-t border-gray-200">
            <button
              onClick={() => setShowExamples(!showExamples)}
              className="text-sm text-indigo-700 hover:text-indigo-900 font-medium flex items-center"
            >
              {showExamples ? "Hide Examples" : "Show Example References"}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-4 w-4 ml-1 transition-transform ${
                  showExamples ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {showExamples && (
              <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-2">
                {examples.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => loadExample(example)}
                    className="text-xs bg-gray-100 text-gray-800 px-3 py-2 rounded hover:bg-gray-200 transition-colors text-left"
                  >
                    {example.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {error && (
          <div className="bg-red-100 text-red-800 p-4 rounded-lg mb-6 md:mb-8 border border-red-200">
            <p className="font-medium">Error</p>
            <p>{error}</p>
            <p className="mt-2 text-sm">
              Please check that the book, chapter, and verse exist in your
              selected translation.
            </p>
          </div>
        )}

        {verseData && (
          <div className="bg-white rounded-xl md:rounded-2xl shadow-lg p-6 md:p-8">
            <div className="mb-4 md:mb-6 text-center">
              <h2 className="text-xl md:text-2xl font-semibold text-indigo-900">
                {verseData.book} {verseData.chapter}
                {verseData.verse && `:${verseData.verse}`}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {verseData.translation} Translation
              </p>
            </div>

            <div className="prose prose-lg max-w-none">
              <blockquote className="border-l-4 border-indigo-600 pl-4 md:pl-6 text-gray-900 text-lg md:text-xl leading-relaxed bg-indigo-50 p-4 rounded-r-lg whitespace-pre-line">
                {verseData.text}
              </blockquote>
            </div>

            <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                Want to share this{" "}
                {verseData.verse.includes("-") ? "chapter" : "verse"}? Copy the
                reference: {verseData.book} {verseData.chapter}
                {verseData.verse && `:${verseData.verse}`} (
                {verseData.translation})
              </p>
            </div>
          </div>
        )}

        <footer className="mt-8 md:mt-12 text-center text-gray-600 text-sm">
          <p>Bible data provided by Bible API • Created with Next.js</p>
        </footer>
      </div>
    </div>
  );
}