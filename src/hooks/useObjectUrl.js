import { useState, useEffect } from 'react';

// Turns a File into a temporary preview URL and cleans it up afterwards
export default function useObjectUrl(file) {
  const [url, setUrl] = useState(null);

  useEffect(() => {
    if (!file) {
      setUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl); // cleanup
  }, [file]);

  return url;
}
