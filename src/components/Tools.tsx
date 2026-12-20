import React, { useMemo, useState } from 'react';
import { Section } from './Section';
import {
  CITIES_DATA,
  CITIES_LIST,
  OFFICIAL_SPERRKONTO_MONTHLY,
  TK_INSURANCE_MONTHLY,
  type CityCostData,
} from '../data/citiesData';

/* ---------------------------------------------------------------------- */
/* Grade converter (modified Bavarian formula)                             */
/* ---------------------------------------------------------------------- */

type ScaleKey = 'cgpa10' | 'percentage' | 'gpa4' | 'custom';

const SCALES: Record<Exclude<ScaleKey, 'custom'>, { label: string; max: number; min: number; sample: number }> = {
  cgpa10: { label: '10-point CGPA', max: 10, min: 4, sample: 8.4 },
  percentage: { label: 'Percentage', max: 100, min: 40, sample: 82 },
  gpa4: { label: '4.0 GPA', max: 4, min: 2, sample: 3.6 },
};

function germanGrade(max: number, min: number, got: number): number | null {
  if (!(max > min)) return null;
  if (got < min) return 5.0;
  if (got >= max) return 1.0;
  return Math.round((1 + 3 * ((max - got) / (max - min))) * 100) / 100;
}

function gradeReading(g: number | null): string {
  if (g === null) return 'The maximum score has to be higher than the passing score.';
  if (g > 4.0) return 'Below the passing mark. Universities and uni-assist need a passed degree to compare.';
  if (g <= 1.5) return 'Very good. Top technical universities are realistic, and your module match will decide the rest.';
  if (g <= 2.0) return 'Good. Competitive at most public research universities, Bremen included.';
  if (g <= 2.5) return 'Satisfactory. Many programmes are open to you, and so are strong universities of applied sciences.';
  return 'Sufficient. Look at programmes without a numerus clausus, or with an aptitude test you can prepare for.';
}

const GradeConverter: React.FC = () => {
  const [scale, setScale] = useState<ScaleKey>('cgpa10');
  const [max, setMax] = useState(10);
  const [min, setMin] = useState(4);
  const [got, setGot] = useState(8.4);

  const pick = (key: Exclude<ScaleKey, 'custom'>) => {
    const s = SCALES[key];
    setScale(key);
    setMax(s.max);
    setMin(s.min);
    setGot(s.sample);
  };

  const result = germanGrade(max, min, got);

  const field =
    'ui w-full bg-paper border border-ink px-3 py-2 text-[1rem] tabular-nums focus:outline-none focus-visible:outline-2 focus-visible:outline-pen';

  return (
    <div id="grade" className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,16rem)] md:gap-12">
      <div>
        <h3 className="display text-[2rem]">Your grade in German</h3>
        <p className="mt-3 max-w-[32rem] text-ink-soft">
          Universities convert foreign grades with the modified Bavarian formula. Enter your scale, the lowest passing
          score and what you got.
        </p>

        <fieldset className="mt-6">
          <legend className="ui text-[0.9rem] font-semibold mb-2">Grading scale</legend>
          <div className="flex flex-wrap gap-2 ui text-[0.92rem]">
            {(Object.keys(SCALES) as Array<Exclude<ScaleKey, 'custom'>>).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={scale === k}
                onClick={() => pick(k)}
                className={`px-3 py-1.5 border border-ink ${scale === k ? 'bg-ink text-paper' : 'hover:bg-paper-deep'}`}
              >
                {SCALES[k].label}
              </button>
            ))}
            <button
              type="button"
              aria-pressed={scale === 'custom'}
              onClick={() => setScale('custom')}
              className={`px-3 py-1.5 border border-ink ${scale === 'custom' ? 'bg-ink text-paper' : 'hover:bg-paper-deep'}`}
            >
              Custom
            </button>
          </div>
        </fieldset>

        <div className="mt-6 grid grid-cols-3 gap-4 max-w-[32rem]">
          <label className="ui text-[0.88rem] font-medium">
            Highest score
            <input
              className={`${field} mt-1`}
              type="number"
              inputMode="decimal"
              value={max}
              onChange={(e) => {
                setScale('custom');
                setMax(Number(e.target.value));
              }}
            />
          </label>
          <label className="ui text-[0.88rem] font-medium">
            Passing score
            <input
              className={`${field} mt-1`}
              type="number"
              inputMode="decimal"
              value={min}
              onChange={(e) => {
                setScale('custom');
                setMin(Number(e.target.value));
              }}
            />
          </label>
          <label className="ui text-[0.88rem] font-medium">
            Your score
            <input
              className={`${field} mt-1`}
              type="number"
              inputMode="decimal"
              value={got}
              onChange={(e) => setGot(Number(e.target.value))}
            />
          </label>
        </div>
      </div>

      <div className="border-t md:border-t-0 md:border-l border-ink pt-6 md:pt-0 md:pl-8" aria-live="polite">
        <p className="ui text-[0.9rem] font-semibold">German grade</p>
        <p className="display text-[5.5rem] mt-1 tabular-nums">{result === null ? '–' : result.toFixed(1)}</p>
        <p className="mt-3 text-[1rem] leading-snug text-ink-soft">{gradeReading(result)}</p>
        <p className="mt-4 ui text-[0.82rem] text-muted leading-snug">
          1.0 is the best grade, 4.0 the lowest pass. Your university makes the final conversion.
        </p>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------------- */
/* Monthly budget vs. blocked account                                      */
/* ---------------------------------------------------------------------- */

type Housing = 'wg' | 'studio' | 'dorm';

const HOUSING_LABEL: Record<Housing, string> = { wg: 'Shared flat (WG)', studio: 'Own studio', dorm: 'Student dorm' };

function monthly(city: CityCostData, housing: Housing) {
  const rent = housing === 'wg' ? city.rentWg : housing === 'studio' ? city.rentStudio : city.rentDorm;
  const semester = Math.round(city.semesterContribution / 6);
  const total = rent + TK_INSURANCE_MONTHLY + city.groceries + city.leisure + city.phoneWifiMisc + semester;
  return { rent, semester, total, gap: OFFICIAL_SPERRKONTO_MONTHLY - total };
}

const euro = (n: number) => `€${Math.abs(Math.round(n)).toLocaleString('en-US')}`;

const BudgetPlanner: React.FC = () => {
  const [city, setCity] = useState('Bremen');
  const [housing, setHousing] = useState<Housing>('wg');
  const data = CITIES_DATA[city];
  const calc = useMemo(() => monthly(data, housing), [data, housing]);
  const covered = calc.gap >= 0;

  const rows: Array<[string, number]> = [
    ['Rent', calc.rent],
    ['Health insurance (public, student rate)', TK_INSURANCE_MONTHLY],
    ['Groceries', data.groceries],
    ['Leisure', data.leisure],
    ['Phone, internet and extras', data.phoneWifiMisc],
    ['Semester contribution, per month', calc.semester],
  ];

  const sel =
    'ui w-full bg-paper border border-ink px-3 py-2 text-[1rem] focus:outline-none focus-visible:outline-2 focus-visible:outline-pen';

  return (
    <div id="budget" className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:gap-12">
      <div>
        <h3 className="display text-[2rem]">Monthly budget against the blocked account</h3>
        <p className="mt-3 max-w-[32rem] text-ink-soft">
          The blocked account (Sperrkonto) releases <span className="marker">{euro(OFFICIAL_SPERRKONTO_MONTHLY)} a month</span>.
          Pick a city and see whether that covers a typical student month.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 max-w-[32rem]">
          <label className="ui text-[0.88rem] font-medium">
            City
            <select className={`${sel} mt-1`} value={city} onChange={(e) => setCity(e.target.value)}>
              {CITIES_LIST.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="ui text-[0.88rem] font-medium">
            Where you live
            <select className={`${sel} mt-1`} value={housing} onChange={(e) => setHousing(e.target.value as Housing)}>
              {(Object.keys(HOUSING_LABEL) as Housing[]).map((h) => (
                <option key={h} value={h}>
                  {HOUSING_LABEL[h]}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p className="mt-6 max-w-[32rem] text-ink-soft">{data.description}</p>
        <p className="mt-2 ui text-[0.88rem] text-muted">
          Semester ticket: {data.semesterTicketStatus}. Universities: {data.notableUnis.join(', ')}.
        </p>
      </div>

      <div aria-live="polite">
        <table className="w-full ui text-[0.95rem]">
          <caption className="sr-only">Estimated monthly costs in {city}</caption>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label} className="border-b border-rule">
                <th scope="row" className="py-2 pr-3 text-left font-normal">
                  {label}
                </th>
                <td className="py-2 text-right tabular-nums">{euro(value)}</td>
              </tr>
            ))}
            <tr className="border-b-2 border-ink font-semibold">
              <th scope="row" className="py-3 pr-3 text-left">
                Total
              </th>
              <td className="py-3 text-right tabular-nums">{euro(calc.total)}</td>
            </tr>
          </tbody>
        </table>
        <p className="mt-4 text-[1.05rem] leading-snug">
          {covered
            ? `The blocked account covers this with ${euro(calc.gap)} to spare each month.`
            : `You would be ${euro(calc.gap)} short each month, so plan for savings or a part-time job.`}
        </p>
        <p className="mt-3 ui text-[0.82rem] text-muted leading-snug">
          Estimates from my own research. Check the current blocked account requirement before you apply.
        </p>
      </div>
    </div>
  );
};

export const Tools: React.FC = () => (
  <Section
    id="tools"
    title="Tools"
    note="Free to use. Both run in your browser and nothing you type is sent anywhere."
  >
    <div className="space-y-16">
      <BudgetPlanner />
      <div className="border-t border-rule pt-16">
        <GradeConverter />
      </div>
    </div>
  </Section>
);
