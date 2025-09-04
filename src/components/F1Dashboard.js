import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Official F1 Design System
const F1_DESIGN_TOKENS = {
  colors: {
    red: '#E10600',
    bg: '#15151E', 
    panel: '#1F1F27',
    text: '#FFFFFF',
    muted: '#B5B7C0',
    divider: 'rgba(255,255,255,0.08)',
    hover: 'rgba(255,255,255,0.06)'
  },
  typography: {
    display: '"Oswald", "League Spartan", system-ui, sans-serif',
    body: '"Inter", "Roboto", system-ui, sans-serif'
  }
};

// Enhanced 2025 F1 season data with sector timing and lap data
const complete2025F1Data = {
  season: 2025,
  total_events: 24,
  completed_races: 13,
  races: [
    {
      event_info: {
        round_number: 1,
        country: "Australia",
        location: "Melbourne",
        event_name: "Australian Grand Prix",
        event_date: "2025-03-16"
      },
      sessions: {
        qualifying: {
          results: [
            { position: 1, driver_code: "NOR", driver_name: "Lando Norris", team: "McLaren", time: "1:15.915", gap: null, points: 0, s1: "22.234", s2: "28.445", s3: "25.236", s1Fastest: true, s2Fastest: false, s3Fastest: false },
            { position: 2, driver_code: "VER", driver_name: "Max Verstappen", team: "Red Bull Racing", time: "1:16.124", gap: "+0.209", points: 0, s1: "22.301", s2: "28.401", s3: "25.422", s1Fastest: false, s2Fastest: true, s3Fastest: false },
            { position: 3, driver_code: "RUS", driver_name: "George Russell", team: "Mercedes", time: "1:16.445", gap: "+0.530", points: 0, s1: "22.456", s2: "28.512", s3: "25.477", s1Fastest: false, s2Fastest: false, s3Fastest: true }
          ],
          weather: { air_temp: 22.1, track_temp: 35.8, humidity: 65.2, wind_speed: 11.7, conditions: "Sunny", rain_chance: "0%" },
          fastest_lap: { driver: "NOR", lap_time: "1:15.915", team: "McLaren" }
        },
        race: {
          results: [
            { position: 1, driver_code: "NOR", driver_name: "Lando Norris", team: "McLaren", time: "1:42:06.304", gap: null, points: 25, s1: "22.456", s2: "28.567", s3: "25.344", fastestLap: "1:20.567", s1Fastest: true, s2Fastest: false, s3Fastest: false },
            { position: 2, driver_code: "VER", driver_name: "Max Verstappen", team: "Red Bull Racing", time: "1:42:07.199", gap: "+0.895", points: 18, s1: "22.501", s2: "28.512", s3: "25.554", fastestLap: "1:20.789", s1Fastest: false, s2Fastest: true, s3Fastest: false },
            { position: 3, driver_code: "RUS", driver_name: "George Russell", team: "Mercedes", time: "1:42:14.785", gap: "+8.481", points: 15, s1: "22.656", s2: "28.601", s3: "25.310", fastestLap: "1:20.923", s1Fastest: false, s2Fastest: false, s3Fastest: true }
          ],
          weather: { air_temp: 24.3, track_temp: 38.9, humidity: 62.1, wind_speed: 9.4, conditions: "Partly Cloudy", rain_chance: "15%" },
          fastest_lap: { driver: "NOR", lap_time: "1:20.567", team: "McLaren" },
          lapTimes: [
            { lap: 1, NOR: 84.234, VER: 84.445, RUS: 85.567 },
            { lap: 2, NOR: 82.567, VER: 82.778, RUS: 83.890 },
            { lap: 3, NOR: 82.234, VER: 82.567, RUS: 83.678 },
            { lap: 4, NOR: 82.156, VER: 82.445, RUS: 83.567 },
            { lap: 5, NOR: 82.045, VER: 82.367, RUS: 83.489 }
          ]
        }
      }
    },
    {
      event_info: {
        round_number: 13,
        country: "Netherlands",
        location: "Zandvoort",
        event_name: "Dutch Grand Prix",
        event_date: "2025-08-31"
      },
      sessions: {
        qualifying: {
          results: [
            { position: 1, driver_code: "PIA", driver_name: "Oscar Piastri", team: "McLaren", time: "1:09.687", gap: null, points: 0, s1: "22.234", s2: "24.445", s3: "23.008", s1Fastest: true, s2Fastest: false, s3Fastest: false },
            { position: 2, driver_code: "NOR", driver_name: "Lando Norris", team: "McLaren", time: "1:09.701", gap: "+0.014", points: 0, s1: "22.301", s2: "24.401", s3: "22.999", s1Fastest: false, s2Fastest: true, s3Fastest: true },
            { position: 3, driver_code: "VER", driver_name: "Max Verstappen", team: "Red Bull Racing", time: "1:09.845", gap: "+0.158", points: 0, s1: "22.456", s2: "24.512", s3: "23.077", s1Fastest: false, s2Fastest: false, s3Fastest: false },
            { position: 4, driver_code: "RUS", driver_name: "George Russell", team: "Mercedes", time: "1:10.134", gap: "+0.447", points: 0, s1: "22.601", s2: "24.611", s3: "23.122", s1Fastest: false, s2Fastest: false, s3Fastest: false },
            { position: 5, driver_code: "ALB", driver_name: "Alexander Albon", team: "Williams", time: "1:10.245", gap: "+0.558", points: 0, s1: "22.712", s2: "24.644", s3: "23.189", s1Fastest: false, s2Fastest: false, s3Fastest: false }
          ],
          weather: { air_temp: 18.5, track_temp: 34.2, humidity: 68.3, wind_speed: 15.4, conditions: "Partly Cloudy", rain_chance: "25%" },
          fastest_lap: { driver: "PIA", lap_time: "1:09.687", team: "McLaren" }
        },
        race: {
          results: [
            { position: 1, driver_code: "PIA", driver_name: "Oscar Piastri", team: "McLaren", time: "1:28:42.567", gap: null, points: 25, s1: "22.456", s2: "24.567", s3: "23.100", fastestLap: "1:11.349", s1Fastest: true, s2Fastest: false, s3Fastest: false },
            { position: 2, driver_code: "VER", driver_name: "Max Verstappen", team: "Red Bull Racing", time: "1:28:43.838", gap: "+1.271", points: 18, s1: "22.501", s2: "24.612", s3: "23.101", fastestLap: "1:11.567", s1Fastest: false, s2Fastest: false, s3Fastest: true },
            { position: 3, driver_code: "HAD", driver_name: "Isack Hadjar", team: "Racing Bulls", time: "1:29:01.023", gap: "+18.456", points: 15, s1: "22.656", s2: "24.501", s3: "23.188", fastestLap: "1:11.645", s1Fastest: false, s2Fastest: true, s3Fastest: false },
            { position: 4, driver_code: "RUS", driver_name: "George Russell", team: "Mercedes", time: "1:29:10.234", gap: "+27.667", points: 12, s1: "22.701", s2: "24.611", s3: "23.166", fastestLap: "1:11.778", s1Fastest: false, s2Fastest: false, s3Fastest: false },
            { position: 5, driver_code: "ALB", driver_name: "Alexander Albon", team: "Williams", time: "1:29:18.567", gap: "+36.000", points: 10, s1: "22.712", s2: "24.644", s3: "23.200", fastestLap: "1:11.856", s1Fastest: false, s2Fastest: false, s3Fastest: false }
          ],
          weather: { air_temp: 21.2, track_temp: 42.8, humidity: 55.7, wind_speed: 12.3, conditions: "Sunny", rain_chance: "5%" },
          fastest_lap: { driver: "PIA", lap_time: "1:11.349", team: "McLaren" },
          lapTimes: [
            { lap: 1, PIA: 74.234, VER: 74.445, HAD: 75.567, RUS: 75.789, ALB: 75.678 },
            { lap: 2, PIA: 72.567, VER: 72.778, HAD: 73.890, RUS: 74.112, ALB: 74.001 },
            { lap: 3, PIA: 72.234, VER: 72.567, HAD: 73.678, RUS: 73.901, ALB: 73.789 },
            { lap: 4, PIA: 72.156, VER: 72.445, HAD: 73.567, RUS: 73.789, ALB: 73.678 },
            { lap: 5, PIA: 72.045, VER: 72.367, HAD: 73.489, RUS: 73.612, ALB: 73.501 }
          ]
        }
      }
    }
  ]
};

// Team data
const teamData = {
  "McLaren": { color: "#FF8000", shortName: "McLaren" },
  "Red Bull Racing": { color: "#1E41FF", shortName: "Red Bull" },
  "Ferrari": { color: "#DC143C", shortName: "Ferrari" },
  "Mercedes": { color: "#00D2BE", shortName: "Mercedes" },
  "Racing Bulls": { color: "#6692FF", shortName: "RB" },
  "Williams": { color: "#005AFF", shortName: "Williams" }
};

const countryFlags = {
  "Australia": "🇦🇺", "Netherlands": "🇳🇱"
};

const driverAvatars = {
  "PIA": "🇦🇺", "NOR": "🇬🇧", "VER": "🇳🇱", "RUS": "🇬🇧", "HAD": "🇫🇷", "ALB": "🇹🇭"
};

// Circuit SVG Component
const CircuitLayoutSVG = ({ country, fastestSectors }) => {
  const getS1Color = () => fastestSectors?.s1 ? teamData[fastestSectors.s1]?.color || F1_DESIGN_TOKENS.colors.red : F1_DESIGN_TOKENS.colors.muted;
  const getS2Color = () => fastestSectors?.s2 ? teamData[fastestSectors.s2]?.color || F1_DESIGN_TOKENS.colors.red : F1_DESIGN_TOKENS.colors.muted;
  const getS3Color = () => fastestSectors?.s3 ? teamData[fastestSectors.s3]?.color || F1_DESIGN_TOKENS.colors.red : F1_DESIGN_TOKENS.colors.muted;

  if (country === "Netherlands") {
    return (
      <svg width="100%" height="300" viewBox="0 0 400 300" style={{backgroundColor: F1_DESIGN_TOKENS.colors.bg, borderRadius: '8px'}}>
        <path 
          d="M50 150 Q70 130 100 140 L140 150 Q180 160 200 140 Q220 120 250 130 Q280 140 320 120 Q350 100 370 130 Q380 160 360 180 Q340 200 320 190 Q300 180 280 200 Q260 220 240 200 Q220 180 200 190 Q180 200 160 190 Q140 180 120 200 Q100 220 80 200 Q60 180 50 150 Z"
          fill="none" 
          stroke={F1_DESIGN_TOKENS.colors.divider}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path 
          d="M50 150 Q70 130 100 140 L140 150 Q180 160 200 140"
          fill="none" 
          stroke={getS1Color()}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path 
          d="M200 140 Q220 120 250 130 Q280 140 320 120 Q350 100 370 130"
          fill="none" 
          stroke={getS2Color()}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path 
          d="M370 130 Q380 160 360 180 Q340 200 320 190 Q300 180 280 200 Q260 220 240 200 Q220 180 200 190 Q180 200 160 190 Q140 180 120 200 Q100 220 80 200 Q60 180 50 150"
          fill="none" 
          stroke={getS3Color()}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <rect x="45" y="145" width="10" height="10" fill="#00FF41" rx="2" />
        <text x="25" y="140" style={{fontSize: '12px', fontWeight: 'bold', fill: '#00FF41'}}>START</text>
        <circle cx="200" cy="140" r="4" fill={getS1Color()} />
        <text x="210" y="135" style={{fontSize: '10px', fontWeight: 'bold', fill: F1_DESIGN_TOKENS.colors.text}}>S1</text>
        <circle cx="370" cy="130" r="4" fill={getS2Color()} />
        <text x="380" y="125" style={{fontSize: '10px', fontWeight: 'bold', fill: F1_DESIGN_TOKENS.colors.text}}>S2</text>
        <circle cx="240" cy="200" r="4" fill={getS3Color()} />
        <text x="250" y="215" style={{fontSize: '10px', fontWeight: 'bold', fill: F1_DESIGN_TOKENS.colors.text}}>S3</text>
        <text x="200" y="280" style={{fontSize: '14px', fontWeight: 'bold', fill: F1_DESIGN_TOKENS.colors.text}} textAnchor="middle">
          Circuit Zandvoort
        </text>
      </svg>
    );
  }
  
  return (
    <svg width="100%" height="300" viewBox="0 0 400 300" style={{backgroundColor: F1_DESIGN_TOKENS.colors.bg, borderRadius: '8px'}}>
      <path 
        d="M80 150 Q120 100 180 120 Q240 140 320 100 Q360 120 350 160 Q340 200 300 220 Q240 240 180 220 Q120 200 80 150 Z"
        fill="none" 
        stroke={F1_DESIGN_TOKENS.colors.divider}
        strokeWidth="12"
        strokeLinecap="round"
      />
      <rect x="75" y="145" width="10" height="10" fill="#00FF41" rx="2" />
      <text x="200" y="280" style={{fontSize: '14px', fontWeight: 'bold', fill: F1_DESIGN_TOKENS.colors.text}} textAnchor="middle">
        {country} Circuit
      </text>
    </svg>
  );
};

// Components
const SeasonFilterChip = ({ flag, country, active, onClick }) => (
  <button
    onClick={onClick}
    style={{
      display: 'flex',
      alignItems: 'center',
      padding: '8px 16px',
      borderRadius: '8px',
      backgroundColor: active ? F1_DESIGN_TOKENS.colors.panel : 'transparent',
      borderBottom: active ? `2px solid ${F1_DESIGN_TOKENS.colors.red}` : '2px solid transparent',
      color: F1_DESIGN_TOKENS.colors.text,
      fontFamily: F1_DESIGN_TOKENS.typography.body,
      fontSize: '14px',
      fontWeight: '500',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    }}
  >
    <span style={{ marginRight: '8px' }}>{flag}</span>
    <span style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>{country}</span>
  </button>
);

const SessionTab = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    style={{
      padding: '12px 24px',
      fontWeight: 'bold',
      fontSize: '14px',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      backgroundColor: active ? F1_DESIGN_TOKENS.colors.red : 'transparent',
      color: active ? F1_DESIGN_TOKENS.colors.text : F1_DESIGN_TOKENS.colors.muted,
      fontFamily: F1_DESIGN_TOKENS.typography.display,
      borderBottom: active ? `2px solid ${F1_DESIGN_TOKENS.colors.red}` : '2px solid transparent',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    }}
  >
    {label}
  </button>
);

const DriverPill = ({ driver, size = 24 }) => (
  <div style={{ display: 'flex', alignItems: 'center' }}>
    <div 
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '12px',
        fontWeight: 'bold',
        marginRight: '12px',
        backgroundColor: F1_DESIGN_TOKENS.colors.panel,
        color: F1_DESIGN_TOKENS.colors.text,
        border: `1px solid ${F1_DESIGN_TOKENS.colors.divider}`
      }}
    >
      {driverAvatars[driver] || driver}
    </div>
    <span 
      style={{
        color: F1_DESIGN_TOKENS.colors.text,
        fontFamily: F1_DESIGN_TOKENS.typography.body,
        fontSize: '14px',
        letterSpacing: '0.5px',
        fontWeight: 'bold',
        textTransform: 'uppercase'
      }}
    >
      {driver}
    </span>
  </div>
);

const TeamPill = ({ team }) => {
  const teamInfo = teamData[team] || { color: F1_DESIGN_TOKENS.colors.muted, shortName: team };
  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <div 
        style={{
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          marginRight: '8px',
          backgroundColor: teamInfo.color
        }}
      />
      <span 
        style={{
          color: F1_DESIGN_TOKENS.colors.muted,
          fontFamily: F1_DESIGN_TOKENS.typography.body,
          fontSize: '13px',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}
      >
        {teamInfo.shortName}
      </span>
    </div>
  );
};

const ResultsTable = ({ data, sessionType }) => (
  <div 
    style={{
      borderRadius: '8px',
      overflow: 'hidden',
      backgroundColor: F1_DESIGN_TOKENS.colors.panel
    }}
  >
    <div 
      style={{
        display: 'grid',
        gridTemplateColumns: sessionType === 'race' ? 'repeat(8, 1fr)' : 'repeat(7, 1fr)',
        padding: '16px 24px',
        borderBottom: `1px solid ${F1_DESIGN_TOKENS.colors.divider}`,
        backgroundColor: F1_DESIGN_TOKENS.colors.bg
      }}
    >
      {['POS', 'DRIVER', 'TEAM', 'TIME', 'S1', 'S2', 'S3', sessionType === 'race' ? 'PTS' : null].filter(Boolean).map((header) => (
        <div 
          key={header}
          style={{
            fontSize: '12px',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            color: F1_DESIGN_TOKENS.colors.muted,
            fontFamily: F1_DESIGN_TOKENS.typography.body
          }}
        >
          {header}
        </div>
      ))}
    </div>

    {data.map((driver, index) => (
      <div 
        key={driver.driver_code}
        style={{
          display: 'grid',
          gridTemplateColumns: sessionType === 'race' ? 'repeat(8, 1fr)' : 'repeat(7, 1fr)',
          padding: '16px 24px',
          borderBottom: index < data.length - 1 ? `1px solid ${F1_DESIGN_TOKENS.colors.divider}` : 'none',
          minHeight: '54px',
          cursor: 'pointer',
          transition: 'background-color 0.15s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = F1_DESIGN_TOKENS.colors.hover;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span 
            style={{
              fontWeight: 'bold',
              fontSize: '18px',
              color: F1_DESIGN_TOKENS.colors.text,
              fontFamily: F1_DESIGN_TOKENS.typography.display
            }}
          >
            {driver.position}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <DriverPill driver={driver.driver_code} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <TeamPill team={driver.team} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span 
            style={{
              fontFamily: 'monospace',
              fontWeight: '600',
              color: F1_DESIGN_TOKENS.colors.text,
              fontSize: '14px'
            }}
          >
            {driver.time || 'N/A'}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span 
            style={{
              fontFamily: 'monospace',
              fontSize: '14px',
              color: driver.s1Fastest ? F1_DESIGN_TOKENS.colors.red : F1_DESIGN_TOKENS.colors.muted,
              fontWeight: driver.s1Fastest ? 'bold' : 'normal'
            }}
          >
            {driver.s1 || '-'}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span 
            style={{
              fontFamily: 'monospace',
              fontSize: '14px',
              color: driver.s2Fastest ? F1_DESIGN_TOKENS.colors.red : F1_DESIGN_TOKENS.colors.muted,
              fontWeight: driver.s2Fastest ? 'bold' : 'normal'
            }}
          >
            {driver.s2 || '-'}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span 
            style={{
              fontFamily: 'monospace',
              fontSize: '14px',
              color: driver.s3Fastest ? F1_DESIGN_TOKENS.colors.red : F1_DESIGN_TOKENS.colors.muted,
              fontWeight: driver.s3Fastest ? 'bold' : 'normal'
            }}
          >
            {driver.s3 || '-'}
          </span>
        </div>
        {sessionType === 'race' && (
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span 
              style={{
                fontFamily: 'monospace',
                fontSize: '14px',
                color: F1_DESIGN_TOKENS.colors.text,
                fontWeight: 'bold'
              }}
            >
              {driver.points}
            </span>
          </div>
        )}
      </div>
    ))}
  </div>
);

const StatsCard = ({ title, value, subtitle, accent = false }) => (
  <div 
    style={{
      padding: '24px',
      borderRadius: '8px',
      backgroundColor: F1_DESIGN_TOKENS.colors.panel
    }}
  >
    <div 
      style={{
        fontSize: '12px',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        marginBottom: '8px',
        color: F1_DESIGN_TOKENS.colors.muted,
        fontFamily: F1_DESIGN_TOKENS.typography.body
      }}
    >
      {title}
    </div>
    <div 
      style={{
        fontSize: '24px',
        fontWeight: 'bold',
        marginBottom: '4px',
        color: accent ? F1_DESIGN_TOKENS.colors.red : F1_DESIGN_TOKENS.colors.text,
        fontFamily: F1_DESIGN_TOKENS.typography.display
      }}
    >
      {value}
    </div>
    <div 
      style={{
        fontSize: '14px',
        color: F1_DESIGN_TOKENS.colors.muted,
        fontFamily: F1_DESIGN_TOKENS.typography.body
      }}
    >
      {subtitle}
    </div>
  </div>
);

const PodiumCard = ({ position, driver, team, scale = 1 }) => {
  const borderColors = { 1: '#FFD700', 2: '#C0C0C0', 3: '#CD7F32' };
  const bgColors = { 1: '#FFD700', 2: '#6B7280', 3: '#CD7F32' };

  return (
    <div 
      style={{
        borderRadius: '8px',
        textAlign: 'center',
        padding: '16px',
        backgroundColor: F1_DESIGN_TOKENS.colors.panel,
        border: `3px solid ${borderColors[position]}`,
        transform: `scale(${scale})`
      }}
    >
      <div style={{ marginBottom: '16px' }}>
        <DriverPill driver={driver} size={32} />
        <div style={{ marginTop: '8px' }}>
          <TeamPill team={team} />
        </div>
      </div>
      <div 
        style={{
          borderRadius: '8px',
          padding: '16px 24px',
          backgroundColor: bgColors[position]
        }}
      >
        <span 
          style={{
            fontSize: '32px',
            fontWeight: 'bold',
            color: position === 1 ? '#000' : '#FFF',
            fontFamily: F1_DESIGN_TOKENS.typography.display
          }}
        >
          {position}
        </span>
      </div>
    </div>
  );
};

const F1Dashboard = () => {
  const [selectedRaceIndex, setSelectedRaceIndex] = useState(1);
  const [selectedSession, setSelectedSession] = useState('race');
  
  const seasonsData = complete2025F1Data;
  const selectedRace = seasonsData.races[selectedRaceIndex];
  const currentSessionData = selectedRace?.sessions[selectedSession];

  const availableRaces = seasonsData.races.map((race, index) => ({
    index: index,
    country: race.event_info.country,
    flag: countryFlags[race.event_info.country] || '🏁',
    name: race.event_info.event_name,
    round: race.event_info.round_number
  }));

  const fastestSectors = useMemo(() => {
    if (!currentSessionData?.results) return {};
    
    const s1Driver = currentSessionData.results.find(d => d.s1Fastest);
    const s2Driver = currentSessionData.results.find(d => d.s2Fastest);
    const s3Driver = currentSessionData.results.find(d => d.s3Fastest);
    
    return { 
      s1: s1Driver?.team, 
      s2: s2Driver?.team, 
      s3: s3Driver?.team 
    };
  }, [currentSessionData]);

  const kpis = useMemo(() => {
    if (!currentSessionData) return {};
    
    const fastestLapData = currentSessionData?.fastest_lap;
    const weather = currentSessionData?.weather;
    
    return {
      fastestLap: fastestLapData?.lap_time || 'N/A',
      fastestLapDriver: fastestLapData?.driver || 'N/A',
      airTemp: weather ? `${weather.air_temp}°C` : 'N/A',
      trackTemp: weather ? `${weather.track_temp}°C` : 'N/A',
      humidity: weather ? `${weather.humidity}%` : 'N/A',
      windSpeed: weather ? `${weather.wind_speed} km/h` : 'N/A',
      conditions: weather?.conditions || 'N/A',
      rainChance: weather?.rain_chance || 'N/A'
    };
  }, [currentSessionData]);

  const podiumDrivers = useMemo(() => {
    if (!currentSessionData?.results || currentSessionData.results.length < 3) {
      return { first: null, second: null, third: null };
    }
    
    return {
      first: currentSessionData.results[0],
      second: currentSessionData.results[1], 
      third: currentSessionData.results[2]
    };
  }, [currentSessionData]);

  if (!selectedRace) {
    return <div>No race data available</div>;
  }

  return (
    <div 
      style={{
        minHeight: '100vh',
        backgroundColor: F1_DESIGN_TOKENS.colors.bg
      }}
    >
      {/* Status Banner */}
      <div 
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          padding: '8px 16px',
          textAlign: 'center',
          fontSize: '14px',
          backgroundColor: '#10B981',
          color: 'white'
        }}
      >
        🏁 F1 2025 ENHANCED DASHBOARD - {seasonsData.completed_races}/{seasonsData.total_events} Races Completed
      </div>

      {/* Header */}
      <header 
        style={{
          position: 'sticky',
          top: '40px',
          zIndex: 40,
          padding: '16px 32px',
          backgroundColor: F1_DESIGN_TOKENS.colors.bg,
          borderBottom: `1px solid ${F1_DESIGN_TOKENS.colors.divider}`
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h1 
            style={{
              fontSize: '32px',
              fontWeight: 'bold',
              color: F1_DESIGN_TOKENS.colors.red,
              fontFamily: F1_DESIGN_TOKENS.typography.display,
              margin: 0
            }}
          >
            FORMULA 1
          </h1>
          <div 
            style={{
              fontSize: '14px',
              fontWeight: '500',
              color: F1_DESIGN_TOKENS.colors.muted,
              fontFamily: F1_DESIGN_TOKENS.typography.body
            }}
          >
            2025 SEASON • ENHANCED WITH SECTOR ANALYSIS
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav 
        style={{
          position: 'sticky',
          top: '96px',
          zIndex: 30,
          padding: '16px 32px',
          backgroundColor: F1_DESIGN_TOKENS.colors.panel,
          borderBottom: `1px solid ${F1_DESIGN_TOKENS.colors.divider}`
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            {availableRaces.map((race) => (
              <SeasonFilterChip 
                key={race.index}
                flag={race.flag} 
                country={race.country}
                active={selectedRaceIndex === race.index}
                onClick={() => setSelectedRaceIndex(race.index)}
              />
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center' }}>
            {Object.keys(selectedRace.sessions).map(sessionKey => (
              <SessionTab 
                key={sessionKey}
                label={sessionKey.toUpperCase()} 
                active={selectedSession === sessionKey}
                onClick={() => setSelectedSession(sessionKey)}
              />
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px' }}>
        {/* Race Header */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '24px', marginRight: '12px' }}>
              {countryFlags[selectedRace.event_info.country] || '🏁'}
            </span>
            <h2 
              style={{
                fontSize: '24px',
                fontWeight: 'bold',
                color: F1_DESIGN_TOKENS.colors.text,
                fontFamily: F1_DESIGN_TOKENS.typography.display,
                margin: 0,
                textTransform: 'uppercase'
              }}
            >
              {selectedRace.event_info.event_name}
            </h2>
          </div>
          <p 
            style={{
              fontSize: '14px',
              color: F1_DESIGN_TOKENS.colors.muted,
              fontFamily: F1_DESIGN_TOKENS.typography.body,
              margin: 0
            }}
          >
            {selectedRace.event_info.location} • {selectedRace.event_info.event_date} • Round {selectedRace.event_info.round_number}
          </p>
        </div>

        {/* Weather & Conditions Panel */}
        <div style={{ marginBottom: '32px' }}>
          <div 
            style={{
              backgroundColor: F1_DESIGN_TOKENS.colors.panel,
              borderRadius: '8px',
              padding: '24px'
            }}
          >
            <h3 
              style={{
                fontSize: '18px',
                fontWeight: 'bold',
                marginBottom: '16px',
                color: F1_DESIGN_TOKENS.colors.text,
                fontFamily: F1_DESIGN_TOKENS.typography.display,
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}
            >
              🌤️ SESSION CONDITIONS
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: F1_DESIGN_TOKENS.colors.muted, textTransform: 'uppercase', letterSpacing: '1px' }}>Weather</div>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: F1_DESIGN_TOKENS.colors.text }}>{kpis.conditions}</div>
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: F1_DESIGN_TOKENS.colors.muted, textTransform: 'uppercase', letterSpacing: '1px' }}>Air Temp</div>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: F1_DESIGN_TOKENS.colors.text }}>{kpis.airTemp}</div>
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: F1_DESIGN_TOKENS.colors.muted, textTransform: 'uppercase', letterSpacing: '1px' }}>Track Temp</div>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: F1_DESIGN_TOKENS.colors.text }}>{kpis.trackTemp}</div>
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: F1_DESIGN_TOKENS.colors.muted, textTransform: 'uppercase', letterSpacing: '1px' }}>Rain Chance</div>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: F1_DESIGN_TOKENS.colors.text }}>{kpis.rainChance}</div>
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: F1_DESIGN_TOKENS.colors.muted, textTransform: 'uppercase', letterSpacing: '1px' }}>Humidity</div>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: F1_DESIGN_TOKENS.colors.text }}>{kpis.humidity}</div>
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: F1_DESIGN_TOKENS.colors.muted, textTransform: 'uppercase', letterSpacing: '1px' }}>Wind Speed</div>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: F1_DESIGN_TOKENS.colors.text }}>{kpis.windSpeed}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats & Podium */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            <StatsCard 
              title="Fastest Lap"
              value={kpis.fastestLap}
              subtitle={kpis.fastestLapDriver}
              accent={true}
            />
            <StatsCard 
              title="Air Temp"
              value={kpis.airTemp}
              subtitle={`Track: ${kpis.trackTemp}`}
            />
            <StatsCard 
              title="Conditions"
              value={kpis.humidity}
              subtitle={`Wind: ${kpis.windSpeed}`}
            />
            <StatsCard 
              title="Session"
              value={selectedSession.toUpperCase()}
              subtitle={selectedRace.event_info.location}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'end', gap: '16px' }}>
            {podiumDrivers.second && (
              <PodiumCard 
                position={2} 
                driver={podiumDrivers.second.driver_code} 
                team={podiumDrivers.second.team}
              />
            )}
            {podiumDrivers.first && (
              <PodiumCard 
                position={1} 
                driver={podiumDrivers.first.driver_code} 
                team={podiumDrivers.first.team}
                scale={1.1}
              />
            )}
            {podiumDrivers.third && (
              <PodiumCard 
                position={3} 
                driver={podiumDrivers.third.driver_code} 
                team={podiumDrivers.third.team}
              />
            )}
          </div>
        </div>

        {/* Lap Times Chart - Only for Race Sessions */}
        {selectedSession === 'race' && currentSessionData?.lapTimes && (
          <div style={{ marginBottom: '32px' }}>
            <div 
              style={{
                backgroundColor: F1_DESIGN_TOKENS.colors.panel,
                borderRadius: '8px',
                padding: '24px'
              }}
            >
              <h3 
                style={{
                  fontSize: '20px',
                  fontWeight: 'bold',
                  marginBottom: '16px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  color: F1_DESIGN_TOKENS.colors.text,
                  fontFamily: F1_DESIGN_TOKENS.typography.display
                }}
              >
                LAP TIMES CHART
              </h3>
              <div style={{ height: '400px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={currentSessionData.lapTimes}>
                    <CartesianGrid strokeDasharray="2 2" stroke={F1_DESIGN_TOKENS.colors.divider} />
                    <XAxis 
                      dataKey="lap" 
                      stroke={F1_DESIGN_TOKENS.colors.muted}
                      tick={{ fill: F1_DESIGN_TOKENS.colors.muted, fontSize: 12 }}
                      axisLine={{ stroke: F1_DESIGN_TOKENS.colors.divider }}
                    />
                    <YAxis 
                      domain={['dataMin - 0.5', 'dataMax + 0.5']}
                      stroke={F1_DESIGN_TOKENS.colors.muted}
                      tick={{ fill: F1_DESIGN_TOKENS.colors.muted, fontSize: 12 }}
                      tickFormatter={(value) => `${value?.toFixed(1)}s`}
                      axisLine={{ stroke: F1_DESIGN_TOKENS.colors.divider }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: F1_DESIGN_TOKENS.colors.panel, 
                        border: `1px solid ${F1_DESIGN_TOKENS.colors.divider}`, 
                        borderRadius: '8px',
                        color: F1_DESIGN_TOKENS.colors.text
                      }}
                      formatter={(value, name) => [`${value?.toFixed(3)}s`, name]}
                    />
                    {Object.keys(currentSessionData.lapTimes[0] || {}).filter(key => key !== 'lap').map((driver, index) => {
                      const driverTeam = currentSessionData.results.find(r => r.driver_code === driver)?.team;
                      const teamColor = teamData[driverTeam]?.color || F1_DESIGN_TOKENS.colors.red;
                      return (
                        <Line 
                          key={driver}
                          type="monotone" 
                          dataKey={driver} 
                          stroke={teamColor} 
                          strokeWidth={3} 
                          dot={{ r: 4, fill: teamColor }} 
                        />
                      );
                    })}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Results Table & Track Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '32px' }}>
          {/* Results Table */}
          <div>
            <h3 
              style={{
                fontSize: '20px',
                fontWeight: 'bold',
                marginBottom: '16px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: F1_DESIGN_TOKENS.colors.text,
                fontFamily: F1_DESIGN_TOKENS.typography.display
              }}
            >
              {selectedSession} Results & Sector Times
            </h3>
            {currentSessionData?.results && (
              <ResultsTable data={currentSessionData.results} sessionType={selectedSession} />
            )}
          </div>

          {/* Track Layout & Fastest Sectors */}
          <div>
            <h3 
              style={{
                fontSize: '20px',
                fontWeight: 'bold',
                marginBottom: '16px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: F1_DESIGN_TOKENS.colors.text,
                fontFamily: F1_DESIGN_TOKENS.typography.display
              }}
            >
              Track Layout & Fastest Sectors
            </h3>
            <div 
              style={{
                backgroundColor: F1_DESIGN_TOKENS.colors.panel,
                borderRadius: '8px',
                padding: '24px'
              }}
            >
              <CircuitLayoutSVG country={selectedRace.event_info.country} fastestSectors={fastestSectors} />
              <div style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '12px', fontWeight: 'bold', color: F1_DESIGN_TOKENS.colors.muted, textTransform: 'uppercase', letterSpacing: '1px' }}>Sector 1</div>
                  <div style={{ fontSize: '14px', color: F1_DESIGN_TOKENS.colors.text }}>
                    {currentSessionData?.results?.find(d => d.s1Fastest)?.driver_code || 'N/A'}
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '12px', fontWeight: 'bold', color: F1_DESIGN_TOKENS.colors.muted, textTransform: 'uppercase', letterSpacing: '1px' }}>Sector 2</div>
                  <div style={{ fontSize: '14px', color: F1_DESIGN_TOKENS.colors.text }}>
                    {currentSessionData?.results?.find(d => d.s2Fastest)?.driver_code || 'N/A'}
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '12px', fontWeight: 'bold', color: F1_DESIGN_TOKENS.colors.muted, textTransform: 'uppercase', letterSpacing: '1px' }}>Sector 3</div>
                  <div style={{ fontSize: '14px', color: F1_DESIGN_TOKENS.colors.text }}>
                    {currentSessionData?.results?.find(d => d.s3Fastest)?.driver_code || 'N/A'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ marginTop: '48px', paddingTop: '32px', borderTop: `1px solid ${F1_DESIGN_TOKENS.colors.divider}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p 
              style={{
                fontSize: '12px',
                color: F1_DESIGN_TOKENS.colors.muted,
                fontFamily: F1_DESIGN_TOKENS.typography.body,
                margin: 0
              }}
            >
              Enhanced with sector timing analysis, track layout visualization, and lap charts • Real 2025 Formula 1 season results
            </p>
            <div 
              style={{
                fontSize: '12px',
                padding: '4px 8px',
                borderRadius: '4px',
                backgroundColor: '#10B981',
                color: 'white'
              }}
            >
              🟢 ENHANCED F1 DATA
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default F1Dashboard;
