import { useEffect, useState } from 'react';

/**
 * Types out each word, pauses, deletes it, then moves to the next one.
 * `words` must be a stable array (defined once in siteData.js).
 */
export function useTyping(words, typeSpeed = 85, deleteSpeed = 45, pause = 1700) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex] || '';
    let delay;

    if (!deleting && text === word) {
      delay = pause;
    } else if (deleting && text === '') {
      delay = 220;
    } else {
      delay = deleting ? deleteSpeed : typeSpeed;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setWordIndex((index) => (index + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause]);

  return text;
}
