"use client";

import { useEffect, useRef, useState } from "react";
import { assetPath } from "../asset-path";
import type { PortfolioProject } from "../portfolio-data";

type MediaDialogProps = {
  project: PortfolioProject;
  onClose: () => void;
};

export function MediaDialog({ project, onClose }: MediaDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const media = project.media[index] ?? project.media[0];

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- Project changes must reset dialog navigation and its load error. */
    setIndex(0);
    setFailed(false);
    /* eslint-enable react-hooks/set-state-in-effect */
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  }, [project]);

  useEffect(() => {
    if (project.kind !== "series" || project.media.length < 2) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        setFailed(false);
        setIndex((current) => (current + 1) % project.media.length);
      } else if (event.key === "ArrowLeft") {
        setFailed(false);
        setIndex(
          (current) =>
            (current - 1 + project.media.length) % project.media.length,
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [project.kind, project.media.length]);

  const close = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    dialogRef.current?.close();
    onClose();
  };

  const showPrevious = () => {
    setFailed(false);
    setIndex(
      (current) =>
        (current - 1 + project.media.length) % project.media.length,
    );
  };

  const showNext = () => {
    setFailed(false);
    setIndex((current) => (current + 1) % project.media.length);
  };

  return (
    <dialog
      ref={dialogRef}
      className="media-dialog"
      aria-labelledby={`media-dialog-title-${project.id}`}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <article className="media-dialog-content">
        <header>
          <div>
            <p>{project.tag}</p>
            <h2 id={`media-dialog-title-${project.id}`}>{project.title}</h2>
          </div>
          <button type="button" onClick={close} aria-label="关闭作品预览">
            关闭
          </button>
        </header>

        <div className="media-dialog-stage">
          {failed ? (
            <div role="alert">
              <p>媒体加载失败，请稍后重试。</p>
              <button type="button" onClick={() => setFailed(false)}>
                重试
              </button>
            </div>
          ) : project.kind === "video" ? (
            <video
              ref={videoRef}
              src={assetPath(media.src)}
              aria-label={media.alt}
              width={media.width}
              height={media.height}
              controls
              preload="metadata"
              onError={() => setFailed(true)}
            />
          ) : (
            <img
              src={assetPath(media.src)}
              alt={media.alt}
              width={media.width}
              height={media.height}
              onError={() => setFailed(true)}
            />
          )}
        </div>

        {project.kind === "series" && project.media.length > 1 ? (
          <footer>
            <button type="button" onClick={showPrevious}>
              上一张
            </button>
            <span aria-live="polite">
              {index + 1} / {project.media.length}
            </span>
            <button type="button" onClick={showNext}>
              下一张
            </button>
          </footer>
        ) : null}
      </article>
    </dialog>
  );
}
