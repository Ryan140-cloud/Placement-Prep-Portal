// Sets the browser tab title for a page (the old site had one <title> per
// HTML file). The previous title is put back when the page unmounts.
import { useEffect } from "react";

export default function useDocumentTitle(title) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    return () => {
      document.title = previousTitle;
    };
  }, [title]);
}
