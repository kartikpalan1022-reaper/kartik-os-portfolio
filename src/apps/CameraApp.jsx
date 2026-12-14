import { useEffect, useRef, useState } from 'react';
import { Camera, Download, RefreshCw, RotateCcw, SwitchCamera, VideoOff } from 'lucide-react';
import { AppBody, Button, Card } from '../components/Ui';

const BLOCKED = 'The camera is blocked for this site. Allow camera access in the browser, then press Try again.';
const START_TIMEOUT = 8000;

function stopStream(stream) {
  stream?.getTracks().forEach((track) => track.stop());
}

function messageFor(caught) {
  const name = caught?.name ?? '';
  if (name === 'NotAllowedError' || name === 'SecurityError') return BLOCKED;
  if (name === 'NotFoundError' || name === 'OverconstrainedError') return 'No camera was found on this device.';
  return 'The camera did not start. Press Try again.';
}

export default function CameraApp() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState(null);
  const [ready, setReady] = useState(false);
  const [facing, setFacing] = useState('user');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    setError(null);

    if (!navigator.mediaDevices?.getUserMedia) {
      setError('This browser does not let the page use a camera.');
      return undefined;
    }

    const timer = window.setTimeout(() => {
      if (!cancelled) setError('The camera did not start. Allow camera access in the browser, then press Try again.');
    }, START_TIMEOUT);

    const start = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: facing },
          audio: false,
        });
        if (cancelled) {
          stopStream(stream);
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
        window.clearTimeout(timer);
        setReady(true);
      } catch (caught) {
        window.clearTimeout(timer);
        if (!cancelled) setError(messageFor(caught));
      }
    };

    start();

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      stopStream(streamRef.current);
      streamRef.current = null;
    };
  }, [facing, attempt]);

  const mirrored = facing === 'user';

  const capture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !ready) return;

    const width = video.videoWidth || 1280;
    const height = video.videoHeight || 720;
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext('2d');
    if (mirrored) {
      context.translate(width, 0);
      context.scale(-1, 1);
    }
    context.drawImage(video, 0, 0, width, height);

    setPhoto(canvas.toDataURL('image/jpeg', 0.92));
  };

  const switchCamera = () => {
    setPhoto(null);
    setFacing(mirrored ? 'environment' : 'user');
  };

  return (
    <AppBody className="space-y-4">
      <div>
        <h1 className="font-display text-xl font-semibold tracking-tight">Camera</h1>
        <p className="mt-0.5 text-[13px] text-black/60 dark:text-white/60">
          Take a photo with this device. The photo stays in this tab until you download it.
        </p>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-black/10 bg-black dark:border-white/10">
        <div className="relative aspect-[4/3] w-full sm:aspect-video">
          <video
            ref={videoRef}
            playsInline
            muted
            autoPlay
            aria-label="Camera preview"
            className="h-full w-full object-cover"
            style={{
              transform: mirrored && !photo ? 'scaleX(-1)' : 'none',
              display: photo ? 'none' : 'block',
            }}
          />
          {photo ? (
            <img src={photo} alt="The photo you just took" className="h-full w-full object-cover" />
          ) : null}

          {!photo && !ready && !error ? (
            <p className="absolute inset-0 grid place-items-center text-[12.5px] text-white/70">
              Starting the camera…
            </p>
          ) : null}

          {error ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/85 px-4 text-center">
              <VideoOff className="h-6 w-6 text-white/70" />
              <p className="max-w-sm text-[12.5px] leading-relaxed text-white/85">{error}</p>
              <Button className="h-8 px-3 text-[12px]" onClick={() => setAttempt((n) => n + 1)}>
                <RefreshCw className="h-3.5 w-3.5" />
                Try again
              </Button>
            </div>
          ) : null}
        </div>
      </div>

      <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {photo ? (
          <>
            <Button as="a" href={photo} download={`photo-${Date.now()}.jpg`} className="h-9 w-full sm:w-auto">
              <Download className="h-3.5 w-3.5" />
              Download
            </Button>
            <Button variant="secondary" className="h-9 w-full sm:w-auto" onClick={() => setPhoto(null)}>
              <RotateCcw className="h-3.5 w-3.5" />
              Take another
            </Button>
          </>
        ) : (
          <Button className="h-9 w-full sm:w-auto" onClick={capture} disabled={!ready}>
            <Camera className="h-3.5 w-3.5" />
            Take photo
          </Button>
        )}

        <Button
          variant="secondary"
          className={`h-9 w-full sm:w-auto ${photo ? 'col-span-2 sm:col-span-1' : ''}`}
          onClick={switchCamera}
        >
          <SwitchCamera className="h-3.5 w-3.5" />
          Switch camera
        </Button>
      </div>

      <Card className="text-[11.5px] leading-relaxed text-black/60 dark:text-white/60">
        If the browser asks for camera access, choose Allow. Close this window to stop the camera.
      </Card>
    </AppBody>
  );
}
