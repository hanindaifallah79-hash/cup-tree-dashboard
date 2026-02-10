import { useEffect, useState } from "react";

function InspirationApi() {
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [search, setSearch] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const [showDropDown, setShowDropDown] = useState(false);
  const [showPrototype, setShowPrototype] = useState(false);
  const [patternOpacity, setPatternOpacity] = useState(0.6);
  const [patternSize, setPatternSize] = useState(100);

  useEffect(() => {
    if (search.length < 1) {
      setImages([]);
      setShowDropDown(false);
      return;
    }

    setSearchLoading(true);

    const timer = setTimeout(() => {
      fetch(
        `https://api.openverse.org/v1/images?q=${encodeURIComponent(
          search
        )}+arabic+pattern`
      )
        .then((res) => res.json())
        .then((data) => {
          if (data?.results?.length > 0) {
            setImages(data.results);
            setShowDropDown(true);
          } else {
            setImages([]);
            setShowDropDown(false);
          }
          setSearchLoading(false);
        })
        .catch(() => {
          setImages([]);
          setShowDropDown(false);
          setSearchLoading(false);
        });
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="main-content inspiration-page">
      <div className="page-header">
        <h2>Inspiration</h2>
      </div>
      <p className="inspo-subtitle">
        ابحثي عن نقوش/باترن عربي للإلهام، ثم جرّبيه على الكوب
      </p>

      <div className="inspo-grid">
        {/* Search Panel */}
        <div className="inspo-panel">
          <h3 className="inspo-title">Find your inspiration</h3>

          <div className="inspo-search">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search patterns..."
              className="inspo-input"
            />
            {searchLoading && <div className="inspo-spinner" />}

            {showDropDown && images.length > 0 && (
              <div className="inspo-dropdown">
                <div className="inspo-results">
                  {images.slice(0, 12).map((img, i) => (
                    <button
                      key={img.id || i}
                      className="inspo-thumb"
                      onClick={() => {
                        setSelectedImage(img);
                        setShowDropDown(false);
                      }}
                    >
                      <img
                        src={img.thumbnail || img.url}
                        alt={img.title || "pattern"}
                        className="inspo-thumb-img"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {selectedImage ? (
            <div className="inspo-card inspo-selected">
              <div className="inspo-card-header">
                <h4>Your Inspiration</h4>
                <button
                  className="inspo-close"
                  onClick={() => setSelectedImage(null)}
                >
                  ×
                </button>
              </div>

              <img
                src={selectedImage.url}
                alt="selected"
                className="inspo-selected-img"
              />

              <button
                className="primary-btn"
                onClick={() => setShowPrototype(true)}
              >
                Try on Cup
              </button>
            </div>
          ) : (
            <div className="inspo-empty">
              🔍 ابدئي بالبحث (مثال: sadu – arabic geometric)
            </div>
          )}
        </div>

        {/* Preview Panel */}
        <div className="inspo-panel">
          <h3 className="inspo-title">Cup Preview</h3>

          {showPrototype && selectedImage ? (
            <>
              <div className="cup-preview">
                <svg viewBox="0 0 240 200" className="cup-svg">
                  <defs>
                    {/* شكل كوب إسبريسو عريض */}
                    <path
                      id="espressoBody"
                      d="
                        M 55 40
                        Q 120 30 185 40
                        L 170 160
                        Q 165 175 120 178
                        Q 75 175 70 160
                        Z
                      "
                    />
                    <clipPath id="cupClip">
                      <use href="#espressoBody" />
                    </clipPath>
                  </defs>

                  {/* الباترِن داخل الكوب */}
                  <g clipPath="url(#cupClip)">
                    <image
                      href={selectedImage.url}
                      x="30"
                      y="30"
                      width="180"
                      height="160"
                      preserveAspectRatio="xMidYMid slice"
                      opacity={patternOpacity}
                      transform={`scale(${patternSize / 100})`}
                      style={{ transformOrigin: "120px 110px" }}
                    />
                  </g>

                  {/* جسم الكوب - شفاف مع حدود فقط */}
                  <use
                    href="#espressoBody"
                    fill="none"
                    stroke="#d1d5db"
                    strokeWidth="2"
                  />
                  
                  {/* حافة الكوب العلوية (rim) للواقعية */}
                  <ellipse
                    cx="120"
                    cy="40"
                    rx="65"
                    ry="10"
                    fill="rgba(255,255,255,0.3)"
                    stroke="#d1d5db"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              <div className="inspo-controls">
                <label>
                  Opacity {Math.round(patternOpacity * 100)}%
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={patternOpacity}
                    onChange={(e) =>
                      setPatternOpacity(parseFloat(e.target.value))
                    }
                  />
                </label>

                <label>
                  Size {patternSize}%
                  <input
                    type="range"
                    min="50"
                    max="200"
                    step="10"
                    value={patternSize}
                    onChange={(e) =>
                      setPatternSize(parseInt(e.target.value))
                    }
                  />
                </label>

                <button
                  className="secondary-btn"
                  onClick={() => setShowPrototype(false)}
                >
                  Choose different pattern
                </button>
              </div>
            </>
          ) : (
            <div className="inspo-empty">☕ لم يتم اختيار باترن بعد</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default InspirationApi;