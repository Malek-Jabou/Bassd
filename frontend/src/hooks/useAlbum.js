import { useState, useEffect } from "react";

export default function useAlbum(idAlbum) {
  const [album, setAlbum] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("Fetching album with ID:", idAlbum);
    fetch(`http://localhost:8000/album/${idAlbum}/obtenir_album/`, {
      method: "GET",
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        setAlbum(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [idAlbum]);

  return { album, loading };
}
