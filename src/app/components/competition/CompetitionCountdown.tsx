import React from 'react';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

interface CompetitionCountdownProps {
  countdown: CountdownState;
  isActive: boolean;
}

export const CompetitionCountdown: React.FC<CompetitionCountdownProps> = ({ countdown, isActive }) => {
  if (!isActive || countdown.expired) return null;

  return (
    <div className="bg-brand-navy rounded-lg p-6 mb-6 text-center">
      <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-3">Tyd oor om in te skryf</p>
      <div className="flex items-center justify-center gap-4 md:gap-6">
        {[
          { value: countdown.days, label: 'Dae' },
          { value: countdown.hours, label: 'Ure' },
          { value: countdown.minutes, label: 'Min' },
        ].map((unit) => (
          <div key={unit.label} className="text-center">
            <div className="bg-white/10 rounded-lg w-16 h-16 md:w-20 md:h-20 flex items-center justify-center mb-1">
              <span className="text-2xl md:text-3xl font-normal text-white font-heading" style={{ fontVariationSettings: "var(--fvs-h3)" }}>
                {String(unit.value).padStart(2, '0')}
              </span>
            </div>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">{unit.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
