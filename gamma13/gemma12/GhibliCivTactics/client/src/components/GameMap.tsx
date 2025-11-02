import { useStrategyGame, type City } from "@/lib/stores/useStrategyGame";
import { useMemo } from "react";
import { playSound } from "@/lib/sounds";

const cityColors: Record<string, string> = {
  player: "#4ade80",
  independent1: "#60a5fa",
  independent2: "#a78bfa",
  empire: "#ef4444",
  neutral: "#94a3b8",
};

const cityNames: Record<string, string> = {
  player: "Your Realm",
  independent1: "Aria",
  independent2: "Luna",
  empire: "The Empire",
  neutral: "Unclaimed",
};

export function GameMap() {
  const { cities, selectCity, selectedCity } = useStrategyGame();

  const pathData = useMemo(() => {
    const paths = [];
    for (let i = 0; i < cities.length - 1; i++) {
      for (let j = i + 1; j < cities.length; j++) {
        const city1 = cities[i];
        const city2 = cities[j];
        const distance = Math.sqrt(
          Math.pow(city1.position.x - city2.position.x, 2) +
          Math.pow(city1.position.y - city2.position.y, 2)
        );
        
        if (distance < 400) {
          paths.push({
            x1: city1.position.x,
            y1: city1.position.y,
            x2: city2.position.x,
            y2: city2.position.y,
          });
        }
      }
    }
    return paths;
  }, [cities]);

  const decorations = useMemo(() => {
    return [
      { type: 'tree', x: 150, y: 100 },
      { type: 'tree', x: 300, y: 450 },
      { type: 'tree', x: 550, y: 520 },
      { type: 'tree', x: 800, y: 150 },
      { type: 'tree', x: 950, y: 450 },
      { type: 'tree', x: 200, y: 350 },
      { type: 'tree', x: 650, y: 180 },
      { type: 'tree', x: 1050, y: 280 },
      { type: 'hill', x: 450, y: 300 },
      { type: 'hill', x: 750, y: 280 },
      { type: 'hill', x: 250, y: 200 },
      { type: 'flower', x: 100, y: 250 },
      { type: 'flower', x: 400, y: 150 },
      { type: 'flower', x: 700, y: 450 },
      { type: 'flower', x: 900, y: 350 },
      { type: 'flower', x: 1100, y: 200 },
      { type: 'flower', x: 350, y: 520 },
      { type: 'flower', x: 180, y: 480 },
      { type: 'cloud', x: 200, y: 50 },
      { type: 'cloud', x: 600, y: 30 },
      { type: 'cloud', x: 950, y: 60 },
      { type: 'bird', x: 500, y: 100 },
      { type: 'bird', x: 800, y: 80 },
      { type: 'butterfly', x: 250, y: 300 },
      { type: 'butterfly', x: 850, y: 400 },
    ];
  }, []);

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-amber-50 via-emerald-50 to-sky-50 overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid meet"
        style={{
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))",
        }}
      >
        <defs>
          <filter id="ghibli-shadow">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
            <feOffset dx="2" dy="2" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.3" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          
          <pattern id="terrain" patternUnits="userSpaceOnUse" width="100" height="100">
            <circle cx="20" cy="20" r="1" fill="#86efac" opacity="0.3" />
            <circle cx="60" cy="40" r="1" fill="#86efac" opacity="0.3" />
            <circle cx="35" cy="70" r="1" fill="#86efac" opacity="0.3" />
            <circle cx="80" cy="85" r="1" fill="#86efac" opacity="0.3" />
          </pattern>
        </defs>

        <rect width="1200" height="600" fill="url(#terrain)" />

        <g className="decorations">
          {decorations.map((dec, i) => {
            if (dec.type === 'tree') {
              return (
                <g key={i} transform={`translate(${dec.x}, ${dec.y})`} opacity="0.6">
                  <ellipse cx="0" cy="5" rx="8" ry="4" fill="#2d5016" />
                  <polygon
                    points="0,-20 -12,0 12,0"
                    fill="#22c55e"
                  />
                  <polygon
                    points="0,-15 -10,5 10,5"
                    fill="#16a34a"
                  />
                  <polygon
                    points="0,-10 -8,10 8,10"
                    fill="#15803d"
                  />
                </g>
              );
            } else if (dec.type === 'hill') {
              return (
                <g key={i} transform={`translate(${dec.x}, ${dec.y})`}>
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="40"
                    ry="25"
                    fill="#a8a29e"
                    opacity="0.4"
                  />
                  <ellipse
                    cx="-15"
                    cy="5"
                    rx="30"
                    ry="20"
                    fill="#78716c"
                    opacity="0.3"
                  />
                </g>
              );
            } else if (dec.type === 'flower') {
              return (
                <g key={i} transform={`translate(${dec.x}, ${dec.y})`} opacity="0.7">
                  <circle cx="0" cy="0" r="3" fill="#fbbf24" />
                  <circle cx="-4" cy="0" r="3" fill="#f87171" />
                  <circle cx="4" cy="0" r="3" fill="#f87171" />
                  <circle cx="0" cy="-4" r="3" fill="#f87171" />
                  <circle cx="0" cy="4" r="3" fill="#f87171" />
                  <circle cx="0" cy="0" r="2" fill="#fde047" />
                </g>
              );
            } else if (dec.type === 'cloud') {
              return (
                <g key={i} transform={`translate(${dec.x}, ${dec.y})`} opacity="0.5">
                  <ellipse cx="0" cy="0" rx="30" ry="12" fill="#ffffff" />
                  <ellipse cx="-15" cy="-3" rx="18" ry="10" fill="#ffffff" />
                  <ellipse cx="15" cy="-3" rx="18" ry="10" fill="#ffffff" />
                </g>
              );
            } else if (dec.type === 'bird') {
              return (
                <g key={i} transform={`translate(${dec.x}, ${dec.y})`} opacity="0.6">
                  <path d="M-8,0 Q-4,-3 0,0 Q4,-3 8,0" stroke="#374151" strokeWidth="1.5" fill="none" />
                </g>
              );
            } else if (dec.type === 'butterfly') {
              return (
                <g key={i} transform={`translate(${dec.x}, ${dec.y})`} opacity="0.6">
                  <ellipse cx="-3" cy="0" rx="4" ry="6" fill="#c084fc" />
                  <ellipse cx="3" cy="0" rx="4" ry="6" fill="#c084fc" />
                  <ellipse cx="-3" cy="0" rx="2" ry="3" fill="#e9d5ff" />
                  <ellipse cx="3" cy="0" rx="2" ry="3" fill="#e9d5ff" />
                  <line x1="0" y1="-2" x2="0" y2="6" stroke="#581c87" strokeWidth="1" />
                </g>
              );
            }
            return null;
          })}
        </g>

        <g className="roads">
          {pathData.map((path, i) => (
            <line
              key={i}
              x1={path.x1}
              y1={path.y1}
              x2={path.x2}
              y2={path.y2}
              stroke="#d4d4d8"
              strokeWidth="3"
              strokeDasharray="8,8"
              opacity="0.4"
            />
          ))}
        </g>

        {cities.map((city) => {
          const isSelected = selectedCity?.id === city.id;
          const color = cityColors[city.owner];
          const size = city.isVillage ? 25 : 35;

          return (
            <g
              key={city.id}
              transform={`translate(${city.position.x}, ${city.position.y})`}
              onClick={() => {
                playSound('cityClick');
                selectCity(city);
              }}
              className="cursor-pointer"
              filter="url(#ghibli-shadow)"
              style={{ transition: 'opacity 0.2s' }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
            >
              {city.isVillage ? (
                <>
                  <rect
                    x={-size / 2}
                    y={-size / 2}
                    width={size}
                    height={size}
                    fill={color}
                    stroke="#fff"
                    strokeWidth="2.5"
                    rx="4"
                  />
                  <rect
                    x={-size / 3}
                    y={-size / 2.5}
                    width={size * 0.66}
                    height={size * 0.4}
                    fill="#8b4513"
                    opacity="0.8"
                  />
                </>
              ) : (
                <>
                  <polygon
                    points={`0,${-size} ${size * 0.8},${-size * 0.3} ${size * 0.5},${size * 0.8} ${-size * 0.5},${size * 0.8} ${-size * 0.8},${-size * 0.3}`}
                    fill={color}
                    stroke="#fff"
                    strokeWidth="3"
                  />
                  <circle cx="0" cy="-5" r="8" fill="#fbbf24" opacity="0.9" />
                </>
              )}

              {isSelected && (
                <circle
                  cx="0"
                  cy="0"
                  r={size + 8}
                  fill="none"
                  stroke={color}
                  strokeWidth="3"
                  opacity="0.6"
                  className="animate-pulse"
                />
              )}

              <text
                x="0"
                y={size + 20}
                textAnchor="middle"
                className="text-xs font-bold pointer-events-none select-none"
                fill="#374151"
                style={{
                  textShadow: "1px 1px 2px rgba(255,255,255,0.8)",
                  fontFamily: "'Inter', sans-serif",
                  userSelect: "none",
                }}
              >
                {city.name}
              </text>
              
              <text
                x="0"
                y={size + 35}
                textAnchor="middle"
                className="text-[10px] pointer-events-none select-none"
                fill="#6b7280"
                style={{
                  textShadow: "1px 1px 2px rgba(255,255,255,0.8)",
                  fontFamily: "'Inter', sans-serif",
                  userSelect: "none",
                }}
              >
                {cityNames[city.owner]}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm rounded-lg p-4 shadow-lg border-2 border-amber-200">
        <h3 className="text-sm font-bold text-gray-800 mb-2">Map Legend</h3>
        <div className="space-y-1 text-xs">
          {Object.entries(cityNames).map(([owner, name]) => (
            <div key={owner} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded"
                style={{ backgroundColor: cityColors[owner] }}
              />
              <span className="text-gray-700">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
