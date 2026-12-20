import { frameLoop, QRCanvas, rearCamera } from "qr/dom.js";
import { useEffect, useEffectEvent, useRef, useState } from "react";

export function useQrScanner(onRead: (content: string) => void) {
  const video = useRef<HTMLVideoElement>(null);
  const [isCameraBlocked, setIsCameraBlocked] = useState(false);
  const handleRead = useEffectEvent(onRead);

  useEffect(() => {
    const player = video.current;
    if (!player) {
      return;
    }

    const canvas = new QRCanvas();

    function openCamera(player: HTMLVideoElement) {
      let lastContent: unknown;
      let isClosed = false;
      let close = () => {};

      rearCamera(player).then(
        (camera) => {
          const stopReading = frameLoop(async () => {
            const content = await camera.readFrame(canvas, true);
            if (!isClosed && typeof content === "string" && content !== lastContent) {
              lastContent = content;
              handleRead(content);
            }
          }, player);
          close = () => {
            stopReading();
            camera.stop();
          };
          if (isClosed) {
            close();
          }
        },
        () => setIsCameraBlocked(!isClosed),
      );

      return () => {
        isClosed = true;
        close();
      };
    }

    let closeCamera = openCamera(player);

    const reopenCameraWhenVisible = () => {
      closeCamera();
      closeCamera = document.hidden ? () => {} : openCamera(player);
    };

    document.addEventListener("visibilitychange", reopenCameraWhenVisible);

    return () => {
      document.removeEventListener("visibilitychange", reopenCameraWhenVisible);
      closeCamera();
    };
  }, []);

  return { video, isCameraBlocked };
}
