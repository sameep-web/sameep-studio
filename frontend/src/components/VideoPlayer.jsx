import { useState } from "react";
import { Film, Play } from "lucide-react";

export function VideoPlaceholder({ title, note, aspect = "aspect-video" }) {
    return (
        <div
            data-testid="video-placeholder"
            className={`${aspect} relative border border-line bg-coal/70 flex flex-col items-center justify-center text-center p-6 overflow-hidden`}
        >
            <div className="absolute inset-3 border border-dashed border-linebright/60 pointer-events-none" />
            <span className="size-14 rounded-full border border-ember/60 flex items-center justify-center mb-4 shrink-0">
                <Film className="w-5 h-5 text-ember" />
            </span>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/90">Video placeholder</p>
            {note && <p className="text-xs text-ash mt-2 max-w-sm leading-relaxed normal-case tracking-normal font-inter">{note}</p>}
            {title && <p className="font-mono text-[9px] text-ash/60 mt-3 uppercase tracking-[0.18em]">{title}</p>}
        </div>
    );
}

const PlayOverlay = ({ onClick }) => (
    <button
        onClick={onClick}
        data-testid="video-play-button"
        aria-label="Play film"
        className="group absolute inset-0 flex items-center justify-center"
    >
        <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/20" />
        <span className="relative size-16 md:size-20 rounded-full bg-ember text-ink flex items-center justify-center transition-transform duration-500 group-hover:scale-110 shadow-[0_0_40px_rgba(255,99,56,0.35)]">
            <Play className="w-6 h-6 md:w-7 md:h-7 translate-x-0.5" fill="currentColor" />
        </span>
        <span className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.22em] text-bone/90 bg-ink/60 backdrop-blur border border-linebright/60 px-3 py-1.5">
            Play film
        </span>
    </button>
);

export default function VideoPlayer({ video, title, aspect = "aspect-video", heroPoster, note }) {
    const [playing, setPlaying] = useState(false);
    const [vertical, setVertical] = useState(false);

    if (!video || !video.src) return <VideoPlaceholder title={title} note={note} aspect={aspect} />;

    const onMeta = (e) => setVertical(e.currentTarget.videoHeight > e.currentTarget.videoWidth);
    const frameClass = vertical ? "aspect-[9/16] max-w-[420px] mx-auto" : aspect;

    if (video.kind === "embed") {
        if (playing) {
            return (
                <div className={`${frameClass} border border-line bg-black`}>
                    <iframe
                        src={video.src}
                        title={`${title} — video`}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            );
        }
        return video.poster ? (
            <div className={`${frameClass} relative overflow-hidden`}>
                <img
                    src={video.poster}
                    alt={`${title} — video preview`}
                    className="w-full h-full object-cover"
                />
                <PlayOverlay onClick={() => setPlaying(true)} />
            </div>
        ) : (
            <VideoPlaceholder title={title} note="Add a poster image so this embed shows a preview thumbnail." aspect={aspect} />
        );
    }

    const fileSrc = video.src.startsWith("http") ? video.src : `${process.env.PUBLIC_URL || ""}/${video.src}`;

    if (playing) {
        return (
            <div className={`${frameClass} border border-line bg-black`}>
                <video
                    key="play"
                    src={fileSrc}
                    poster={video.poster}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    onLoadedMetadata={onMeta}
                    className="w-full h-full object-contain"
                />
            </div>
        );
    }
    return (
        <div data-testid="video-preview" className={`${frameClass} relative border border-line bg-surface overflow-hidden`}>
            {vertical ? (
                <>
                    <video
                        src={fileSrc}
                        preload="metadata"
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover scale-125 blur-xl opacity-40"
                        aria-hidden="true"
                    />
                    <video
                        key="preview"
                        src={`${fileSrc}#t=0.1`}
                        preload="metadata"
                        muted
                        playsInline
                        onLoadedMetadata={onMeta}
                        className="relative w-full h-full object-contain"
                    />
                </>
            ) : (
                <video
                    key="preview"
                    src={`${fileSrc}#t=0.1`}
                    preload="metadata"
                    muted
                    playsInline
                    poster={heroPoster || undefined}
                    onLoadedMetadata={onMeta}
                    className="w-full h-full object-cover"
                />
            )}
            <PlayOverlay onClick={() => setPlaying(true)} />
        </div>
    );
}
