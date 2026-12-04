// The nine services — one list for the diagram, ticker, services page and quote form.
// `slot` places the card on the xl service diagram (L = left column, B = bottom
// row, R = right column, 1–3 top→bottom / left→right); `pt` is where its leader
// line meets the car, as a fraction of the diagram photo (diagram-car.jpg).

export type Service = {
  id: string;
  name: string;
  short: string;
  body: string;
  includes: string[];
  slot: 'L1' | 'L2' | 'L3' | 'B1' | 'B2' | 'B3' | 'R1' | 'R2' | 'R3';
  pt: [number, number];
};

export const SERVICES: Service[] = [
  {
    id: 'diagnostics',
    name: 'Diagnostics & check-engine',
    short: 'Scan, test, find the real cause',
    body: 'A code is a symptom, not an answer. We scan it, then test the circuit, sensor or part it points at, so you pay to fix the fault, not to swap parts until the light goes out.',
    includes: ['Full-system scan', 'Pin-point electrical testing', 'Written findings with photos'],
    slot: 'L1',
    pt: [0.19, 0.4],
  },
  {
    id: 'suspension',
    name: 'Suspension & steering',
    short: 'Shocks, struts, links, tie rods',
    body: 'Clunks over Toronto potholes, a wandering wheel, uneven tire wear. We find the worn joint on the lift and show it to you moving.',
    includes: ['Shocks & struts', 'Control arms & ball joints', 'Tie rods & sway-bar links'],
    slot: 'L2',
    pt: [0.24, 0.47],
  },
  {
    id: 'brakes',
    name: 'Brakes',
    short: 'Pads, rotors, calipers, fluid',
    body: 'We measure pad and rotor thickness and text you the numbers. Quality pads, coated rotors, and caliper slides cleaned and greased so they last through salt season.',
    includes: ['Pads & rotors', 'Calipers & brake lines', 'Brake fluid flush'],
    slot: 'L3',
    pt: [0.256, 0.59],
  },
  {
    id: 'engine',
    name: 'Engine & transmission',
    short: 'Leaks, repairs, replacements',
    body: 'Oil leaks, timing chains, head gaskets, slipping shifts. We quote the repair and the realistic alternative, and tell you plainly if the car is worth it.',
    includes: ['Leak diagnosis & reseals', 'Timing belts & chains', 'Transmission service & repair'],
    slot: 'B1',
    pt: [0.38, 0.62],
  },
  {
    id: 'pre-purchase',
    name: 'Pre-purchase inspection',
    short: '150-point check before you buy',
    body: 'Buying used? Bring it in before you pay. We put it on the lift, scan every module and road-test it, then send you a report you can negotiate with.',
    includes: ['Lift inspection & scan', 'Road test', 'Photo report the same day'],
    slot: 'B2',
    pt: [0.52, 0.49],
  },
  {
    id: 'tires',
    name: 'Tires & alignment',
    short: 'Seasonal swaps, balance, alignment',
    body: 'Winter and summer changeovers, road-force balancing and four-wheel alignment, with a printout of the before and after numbers.',
    includes: ['Changeovers & storage', 'Balancing & flat repair', '4-wheel alignment'],
    slot: 'B3',
    pt: [0.78, 0.59],
  },
  {
    id: 'maintenance',
    name: 'Oil & scheduled maintenance',
    short: 'Synthetic oil, factory schedules',
    body: 'Maintenance to your maker’s schedule, stamped and recorded, so your new-car warranty stays intact. Every visit includes a lift check and a note of what is coming up.',
    includes: ['Synthetic oil & filter', 'Factory service intervals', 'Fluids, filters & plugs'],
    slot: 'R1',
    pt: [0.56, 0.28],
  },
  {
    id: 'ac',
    name: 'A/C & heating',
    short: 'Recharge, leaks, heater cores',
    body: 'We leak-test before we recharge, so the cold air lasts past July. Heater cores, blend doors and blower motors fixed before winter.',
    includes: ['Leak test & recharge', 'Compressors & condensers', 'Heater & blower repair'],
    slot: 'R2',
    pt: [0.45, 0.36],
  },
  {
    id: 'hybrid',
    name: 'Hybrid & EV service',
    short: 'Batteries, cooling, brakes',
    body: 'Trained, equipped technicians for hybrid and electric cars: battery health checks, inverter coolant, regenerative-brake service and the 12-volt systems that strand most EVs.',
    includes: ['Battery health report', 'Inverter & battery cooling', 'Brake & 12 V service'],
    slot: 'R3',
    pt: [0.9, 0.55],
  },
];
