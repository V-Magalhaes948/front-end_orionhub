import { useEffect, useState } from "react";

export function RemoteImage({ src, alt, className, style, fallback = null }) {
  const [state, setState] = useState({ url: null, error: false });

  useEffect(() => {
    if (!src) {
      setState({ url: null, error: false });
      return;
    }

    if (src.startsWith("blob:") || src.startsWith("data:")) {
      setState({ url: src, error: false });
      return;
    }

    let active = true;
    let objectUrl = null;

    fetch(src, { headers: { "ngrok-skip-browser-warning": "1" } })
      .then((res) => {
        if (!res.ok) throw new Error("Falha ao carregar imagem");
        return res.blob();
      })
      .then((blob) => {
        if (!active) return;
        objectUrl = URL.createObjectURL(blob);
        setState({ url: objectUrl, error: false });
      })
      .catch(() => {
        if (active) setState({ url: null, error: true });
      });

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src]);

  if (!src || state.error || !state.url) {
    return fallback;
  }

  return <img src={state.url} alt={alt} className={className} style={style} />;
}
