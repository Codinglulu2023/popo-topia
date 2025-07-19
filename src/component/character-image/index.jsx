import { useMemo, useRef, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { useStore } from "@store";

import characterImage from "@utils/character-image";
import { formatHairId, getHairColorId } from "@utils/group-hair";
import { changeFaceColorId, getFaceColorId } from "@utils/group-face";
import transparentifyCharacter from "@utils/transparentify-character";
import loadImage from "@utils/load-image";
import { clone, isEmpty, isNil, identity } from "ramda";
// Use native Promise instead of Bluebird

const notEmpty = (str) => str !== "" && str !== undefined;

const renderCharacter = (
  canvas,
  images,
  {
    frame = 0,
    mixedCharacter,
    hairOpacity,
    faceOpacity,
    resize = 1.0,
    square = false,
  }
) => {
  images.forEach(({ image, frames }, index) => {
    const ctx = canvas.getContext("2d");
    const _image = frames ? frames[frame].image : image;
    const imageRatio = _image.height / _image.width;
    let renderHeight, renderWidth;

    // Calculate dimensions to fit in square while maintaining aspect ratio
    if (square) {
      const maxDimension = Math.min(canvas.width, canvas.height) * 0.95;
      if (imageRatio > 1) {
        renderHeight = maxDimension;
        renderWidth = maxDimension / imageRatio;
      } else {
        renderWidth = maxDimension;
        renderHeight = maxDimension * imageRatio;
      }
    } else {
      const dpr = window.devicePixelRatio || 1;
      const baseWidth = _image.width * dpr;
      const baseHeight = _image.height * dpr;
      renderWidth = baseWidth * resize;
      renderHeight = baseHeight * resize;
      console.log("Rendering character with dimensions:", {
        baseWidth,
        baseHeight,
        renderWidth,
        renderHeight,
        resize,
        dpr,
      });
    }

    // Center the image
    const x = (canvas.width - renderWidth) / 2;
    const y = (canvas.height - renderHeight) / 2;

    ctx.save();
    ctx.globalAlpha =
      index === 1
        ? mixedCharacter
          ? hairOpacity
          : faceOpacity
        : index === 2
        ? faceOpacity
        : 1;

    ctx.drawImage(_image, x, y, renderWidth, renderHeight);
    ctx.restore();
  });
};

const useCanvas = (square) => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      if (square) {
        // For square layouts, make the canvas exactly square
        const size = Math.min(rect.width, rect.height);
        canvas.width = size * dpr;
        canvas.height = size * dpr;
        canvas.style.width = size + "px";
        canvas.style.height = size + "px";
      } else {
        const minWidth = 200;
        const minHeight = 300;
        canvas.width = Math.max(rect.width, minWidth) * dpr;
        canvas.height = Math.max(rect.height, minHeight) * dpr;
        canvas.style.width = Math.max(rect.width, minWidth) + "px";
        canvas.style.height = Math.max(rect.height, minHeight) + "px";
      }
    }
  }, [square]);
  return canvasRef;
};

// 使用 dynamic import 避免服务端渲染
const Canvas = dynamic(
  () =>
    Promise.resolve(({ children, width, height, className }) => (
      <canvas
        ref={children}
        width={width}
        height={height}
        className={className}
      />
    )),
  {
    ssr: false,
  }
);

const CharacterImage = ({ characterData, resize = 1.0, square }) => {
  // Early return with a placeholder if characterData is invalid
  if (!characterData || typeof characterData !== "object") {
    console.warn(
      "CharacterImage received invalid characterData:",
      characterData
    );
    return (
      <div
        style={{
          width: square ? "200px" : "200px",
          height: square ? "200px" : "300px",
          background: "F0F0F0_1F0F0F0_1",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span>No character data</span>
      </div>
    );
  }

  const [regionData] = useStore("meta.region", {});
  const [isLoading, updateState] = useState(true);
  const [isClient, setIsClient] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 100, height: 150 });
  const canvasRef = useRef(null);

  useEffect(() => {
    setIsClient(true);

    // 计算画布尺寸
    const calculateDimensions = () => {
      const dpr = window.devicePixelRatio || 1;
      if (square) {
        const size = 200 * dpr;
        setDimensions({ width: size, height: size });
      } else {
        setDimensions({
          width: 200 * dpr,
          height: 300 * dpr,
        });
      }
    };

    calculateDimensions();
    window.addEventListener("resize", calculateDimensions);

    return () => {
      window.removeEventListener("resize", calculateDimensions);
    };
  }, [square]);

  const {
    character,
    mixedCharacter,
    mixedFaceCharacter,
    hairOpacity,
    faceOpacity,
  } = useMemo(() => {
    let mixedCharacter;
    let mixedFaceCharacter;
    let hairOpacity = 1;
    let faceOpacity = 1;

    // Additional safety check for characterData and its properties
    const hasCharacter =
      !isEmpty(characterData) &&
      !isNil(characterData) &&
      characterData.skin &&
      characterData.selectedItems;

    console.log("CharacterImage useMemo with data:", {
      hasCharacter,
      skin: characterData.skin,
      selectedItems: characterData.selectedItems
        ? Object.keys(characterData.selectedItems)
        : null,
    });
    const dataInformation = {
      ...regionData,
      square,
      resize,
    };
    if (
      hasCharacter &&
      characterData.mixDye &&
      characterData.mixDye.hairColorId &&
      characterData.selectedItems.Hair
    ) {
      const currentHairColorId = getHairColorId(
        characterData.selectedItems.Hair?.id
      );
      const targetHairColorId = +characterData.mixDye.hairColorId;

      if (
        currentHairColorId !== null &&
        currentHairColorId !== targetHairColorId
      ) {
        const copyCharacter = clone(characterData);
        const newHairId = formatHairId(characterData.selectedItems.Hair?.id);

        if (newHairId !== null) {
          copyCharacter.selectedItems.Hair.id =
            newHairId * 10 + targetHairColorId;
          mixedCharacter = characterImage(copyCharacter, dataInformation);
          hairOpacity = characterData.mixDye.hairOpacity;
        }
      }
    }
    if (
      hasCharacter &&
      characterData.mixDye &&
      characterData.mixDye.faceColorId &&
      characterData.selectedItems.Face
    ) {
      const currentFaceColorId = getFaceColorId(
        characterData.selectedItems.Face?.id
      );
      const targetFaceColorId = +characterData.mixDye.faceColorId;

      if (
        currentFaceColorId !== null &&
        currentFaceColorId !== targetFaceColorId
      ) {
        const transparentCharacter = transparentifyCharacter(characterData);
        const newFaceId = changeFaceColorId(
          characterData.selectedItems.Face.id,
          characterData.mixDye.faceColorId
        );

        if (newFaceId !== null) {
          transparentCharacter.selectedItems.Face.id = newFaceId;
          mixedFaceCharacter = characterImage(
            transparentCharacter,
            dataInformation
          );
          faceOpacity = characterData.mixDye.faceOpacity;
        }
      }
    }
    return {
      character: hasCharacter
        ? characterImage(characterData, dataInformation)
        : "",
      mixedCharacter,
      mixedFaceCharacter,
      hairOpacity,
      faceOpacity,
    };
  }, [characterData, square, resize]);

  useEffect(() => {
    if (!isClient || !canvasRef.current) return;

    updateState(true);
    let _timer;
    let _promise = {};
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    cancelAnimationFrame(_timer);

    // Create an AbortController to handle cancellation
    const controller = new AbortController();
    const signal = controller.signal;

    _promise = Promise.all(
      [character, mixedCharacter, mixedFaceCharacter]
        .filter(notEmpty)
        .map((url) => loadImage(url, { signal }))
    ).then((successes) => {
      if (successes.length && successes.every(identity)) {
        updateState(false);
        if (successes[0].frames) {
          let start = null;
          let currentFrame = 0;
          const frameCount = successes[0].frames.length;

          const renderGif = (timestamp) => {
            if (!canvasRef.current) return;

            const ms = timestamp - start;
            const currentFrameDelay =
              successes[0].frames[currentFrame].delay * 10;

            if (ms > currentFrameDelay || !start) {
              currentFrame =
                start && currentFrame + 1 < frameCount ? currentFrame + 1 : 0;
              start = timestamp;

              ctx.clearRect(0, 0, canvas.width, canvas.height);
              renderCharacter(canvas, successes, {
                frame: currentFrame,
                mixedCharacter,
                hairOpacity,
                faceOpacity,
                resize,
                square,
              });
            }
            _timer = requestAnimationFrame(renderGif);
          };

          _timer = requestAnimationFrame(renderGif);
        } else {
          renderCharacter(canvas, successes, {
            mixedCharacter,
            hairOpacity,
            faceOpacity,
            resize,
            square,
          });
        }
      }
      updateState(false);
    });

    return () => {
      cancelAnimationFrame(_timer);
      // Use AbortController for cancellation
      controller.abort();
    };
  }, [
    isClient,
    character,
    mixedCharacter,
    mixedFaceCharacter,
    resize,
    square,
    hairOpacity,
    faceOpacity,
  ]);

  if (!isClient) {
    return (
      <div
        style={{
          width: square ? "200px" : "200px",
          height: square ? "200px" : "300px",
          background: "F0F0F0_1F0F0F0_1",
        }}
      />
    );
  }

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        transform: `scale(${resize})`,
        transformOrigin: "center center",
      }}
    >
      <Canvas
        width={dimensions.width}
        height={dimensions.height}
        className="character-canvas"
      >
        {(ref) => {
          canvasRef.current = ref;
          return null;
        }}
      </Canvas>
      {isLoading && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(255, 255, 255, 0.8)",
          }}
        >
          <div className="loading-spinner" />
        </div>
      )}
      <style jsx global>{`
        .character-canvas {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .loading-spinner {
          width: 30px;
          height: 30px;
          border: 3px solid F3F3F3_1F3F3F3_1;
          border-top: 3px solid 3498DB_13498DB_1;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default CharacterImage;
