// PROTOTYPE - NOT FOR PRODUCTION
// Question: Bu şehirde drift atıp nitro basmak on dakika boyunca keyifli mi?
// Date: 2026-12-25
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  // Driving
  top_speed: { value: 53, min: 25, max: 80, step: 1 },          // m/s without nitro
  accel: { value: 26, min: 8, max: 45, step: 1 },               // m/s2 from standstill
  brake: { value: 46, min: 15, max: 90, step: 1 },              // m/s2
  reverse_speed: { value: 13, min: 4, max: 25, step: 1 },       // m/s
  coast_drag: { value: 5, min: 0, max: 20, step: 0.5 },         // m/s2 with no pedal
  turn_slow: { value: 2.3, min: 1, max: 4, step: 0.05 },        // rad/s at low speed
  turn_fast: { value: 1.25, min: 0.5, max: 3, step: 0.05 },     // rad/s at top speed
  brake_turn: { value: 1.35, min: 1, max: 2, step: 0.05 },      // turn multiplier while braking
  steer_smooth: { value: 9, min: 2, max: 25, step: 0.5 },       // how fast the wheel follows the key, 1/s
  wheel_lock: { value: 75, min: 45, max: 180, step: 5 },        // degrees of the wheel on the screen for full lock
  wheel_travel: { value: 62, min: 25, max: 140, step: 1 },      // pixels the thumb slides for full lock, a third more on a tablet
  wheel_curve: { value: 1.5, min: 1, max: 3, step: 0.1 },       // above 1: small movements turn the car gently, full lock stays full
  wheel_turn: { value: 1.5, min: 1, max: 2, step: 0.05 },       // times sharper than with keys at full lock, so that a corner fits in the street
  wheel_smooth: { value: 14, min: 4, max: 40, step: 1 },        // how fast the car follows that wheel, 1/s
  wheel_assist: { value: 5, min: 0, max: 12, step: 0.5 },       // how fast the nose lines up with the street as the wheel comes back, 1/s
  wheel_ease: { value: 40, min: 0, max: 60, step: 1 },          // m/s2 the car slows by itself at full lock, so that it makes the corner
  wheel_ease_speed: { value: 16, min: 10, max: 60, step: 1 },   // down to this speed, m/s
  wheel_hold: { value: 0.7, min: 0, max: 2, step: 0.05 },      // s the nose waits in line with the new street when the thumb is late; hold on for a U-turn
  arrow_tap: { value: 0.4, min: 0.1, max: 0.49, step: 0.01 },   // an arrow counts as the wheel turned this far at once: a tap changes lanes
  arrow_hold: { value: 0.2, min: 0.05, max: 0.8, step: 0.01 },  // s after which it counts as fully turned: held, it takes the next corner
  help_on: { value: 1, min: 0, max: 1, step: 1 },               // 1: on a phone the car keeps to its street and takes the corner the wheel asks for; 0: the wheel alone
  help_lean: { value: 0.42, min: 0.1, max: 0.8, step: 0.02 },   // rad the nose turns off the street at most between corners
  help_follow: { value: 7, min: 2, max: 15, step: 0.5 },        // how fast the nose goes where the wheel points, 1/s
  help_ask: { value: 0.5, min: 0.2, max: 0.95, step: 0.05 },    // turned past this part of the lock, the wheel asks for the next corner
  help_turn: { value: 2.3, min: 1, max: 4, step: 0.1 },         // rad/s in that corner
  help_speed: { value: 19, min: 10, max: 40, step: 1 },         // m/s it takes the corner at
  help_wait: { value: 2, min: 0.3, max: 5, step: 0.1 },       // s the wheel must be held on after a corner before it asks for another
  help_late: { value: 9, min: 0, max: 14, step: 1 },            // m past the middle of the crossing where a late thumb is still heard
  help_far: { value: 60, min: 15, max: 90, step: 1 },           // m before the corner where it starts to slow down for it
  wheel_slide: { value: 0.55, min: 0.1, max: 1, step: 0.05 },   // turned past this part of the lock, the brake makes the car slide
  wheel_slide_brake: { value: 0.6, min: 0, max: 1, step: 0.05 }, // part of the brake that still works in that slide
  wheel_slide_speed: { value: 14, min: 9, max: 40, step: 1 },   // m/s it needs for that
  grip: { value: 9, min: 3, max: 20, step: 0.5 },               // how fast travel follows the nose, 1/s
  // Drift
  drift_grip: { value: 2.1, min: 0.8, max: 6, step: 0.1 },      // grip while Space is held, 1/s
  drift_turn: { value: 2.0, min: 1, max: 4, step: 0.05 },       // rad/s while drifting
  drift_max_slip: { value: 0.8, min: 0.3, max: 1.3, step: 0.05 }, // rad; the car never spins past it
  drift_scrub: { value: 0.22, min: 0, max: 1, step: 0.02 },     // speed lost to the slide, 1/s
  drift_chain_gap: { value: 1.1, min: 0.3, max: 3, step: 0.1 }, // s before a chain is banked
  // Nitro
  nitro_speed: { value: 74, min: 40, max: 110, step: 1 },       // m/s
  nitro_accel: { value: 40, min: 10, max: 80, step: 1 },        // m/s2
  nitro_use: { value: 0.34, min: 0.1, max: 1, step: 0.02 },     // tank per second
  nitro_regen: { value: 0.04, min: 0, max: 0.3, step: 0.01 },   // tank per second
  nitro_drift: { value: 0.3, min: 0, max: 1, step: 0.02 },      // tank per second of full slide
  gravity: { value: 24, min: 9, max: 50, step: 1 },             // m/s2
  ramp_height: { value: 3.2, min: 1, max: 5, step: 0.1 },       // m; read when the city is built too
  // The rivals: one speed on every lap, faster with nitro on the last
  rival_speed: { value: 45, min: 20, max: 60, step: 0.5 },      // m/s on a straight
  rival_speed_last: { value: 51.5, min: 20, max: 70, step: 0.5 },
  rival_accel: { value: 22, min: 8, max: 45, step: 1 },         // m/s2, when not chasing
  rival_nitro: { value: 65, min: 40, max: 80, step: 1 },        // m/s, last lap only
  rival_catchup: { value: 0.09, min: 0, max: 0.3, step: 0.01 }, // speed given to whoever trails the player
  rival_per_win: { value: 0.02, min: 0, max: 0.05, step: 0.005 }, // speed added for each win in hand; a loss takes one back
  rival_win_cap: { value: 6, min: 0, max: 20, step: 1 },        // wins that count
  rival_car_share: { value: 0.75, min: 0, max: 1, step: 0.05 }, // how much of the player's faster car the rivals match
  rival_upgrade_share: { value: 0.35, min: 0, max: 1, step: 0.05 }, // the same for the speed bought as upgrades: most of it stays the player's
  easy_win: { value: 200, min: 20, max: 1000, step: 10 },       // m ahead at the line: such a win counts twice
  turn_warn: { value: 130, min: 40, max: 250, step: 5 },        // m before a corner its sign comes up
  // Delivery
  job_clock: { value: 45, min: 15, max: 200, step: 1 },         // s of a shift at the start
  job_clock_max: { value: 60, min: 15, max: 300, step: 5 },     // and the most the clock can hold
  job_offers: { value: 6, min: 2, max: 8, step: 1 },            // orders to pick from
  job_pace: { value: 34, min: 15, max: 70, step: 1 },           // m/s the time for a delivery is worked out with
  job_cool: { value: 1.7, min: 0.8, max: 4, step: 0.1 },        // times that until a kebab is cold
  job_ahead: { value: 65, min: 0, max: 200, step: 5 },         // m of road wanted before the first turn to a customer
  job_extra: { value: 3, min: 0, max: 30, step: 1 },            // s added to every delivery's time
  job_shift: { value: 120, min: 20, max: 900, step: 10 },       // s of work after which nothing adds time: a shift lasts at most this and job_clock_max
  job_pay: { value: 20, min: 0, max: 500, step: 5 },            // for an order, and more by the metre
  job_rate: { value: 0.17, min: 0, max: 2, step: 0.01 },
  job_black: { value: 1.8, min: 1, max: 6, step: 0.1 },           // times that for a black-market one
  duel_each: { value: 3, min: 3, max: 12, step: 1 },            // every how many orders a rival goes for the same customer
  duel_pay: { value: 2, min: 1, max: 5, step: 0.5 },            // times the pay for the first one there
  duel_speed: { value: 47, min: 20, max: 70, step: 1 },         // m/s of the rival
  duel_new: { value: 6, min: 0, max: 20, step: 1 },             // m/s less until the player has once earned the first rank
  duel_harder: { value: 2, min: 0, max: 8, step: 0.5 },         // m/s more after each win in a row
  duel_hang: { value: 0.004, min: 0, max: 0.02, step: 0.001 },  // how much it slows down for each metre it leads, or hurries when behind
  kebab_time: { value: 1, min: 0, max: 10, step: 1 },           // s for a kebab on the road, and for one over a ramp
  kebab_air_time: { value: 3, min: 0, max: 20, step: 1 },
  cop_speed: { value: 45, min: 20, max: 80, step: 1 },          // m/s of a patrol car, before it speeds up with the run
  cop_max: { value: 5, min: 0, max: 8, step: 1 },               // patrol cars at once
  cop_spill: { value: 0.12, min: 0, max: 1, step: 0.02 },       // share of the heat lost when one hits the player
  cop_fine: { value: 5, min: 0, max: 30, step: 1 },             // s off the shift when caught
  cop_calm: { value: 2, min: 0, max: 10, step: 0.1 },           // s after a hit in which no other counts
  cop_hold: { value: 1.3, min: 0.5, max: 5, step: 0.1 },        // s next to one, nearly standing, until it has the player
  // The shops
  branch_hours: { value: 8, min: 1, max: 48, step: 1 },         // h a branch goes on earning while nobody collects
  branch_bonus: { value: 0.05, min: 0, max: 0.5, step: 0.01 },  // more pay for every order, for each branch
  streak_pay: { value: 200, min: 0, max: 5000, step: 50 },      // for all three daily jobs, times the days in a row, up to 7
  // Money
  upgrade_dearer: { value: 0.3, min: 0, max: 1, step: 0.05 },   // how much more an upgrade costs for each car further on in the garage
  prize_1: { value: 800, min: 0, max: 5000, step: 10 },
  prize_2: { value: 400, min: 0, max: 5000, step: 10 },
  prize_3: { value: 240, min: 0, max: 5000, step: 10 },
  prize_4: { value: 130, min: 0, max: 5000, step: 10 },
  cash_per_point: { value: 0.1, min: 0, max: 1, step: 0.01 },   // drift and air points turned into money
  kebab_cash: { value: 5, min: 0, max: 200, step: 1 },          // a doner on the street
  kebab_air_cash: { value: 20, min: 0, max: 500, step: 5 },     // one hanging over a ramp
  kebab_back: { value: 30, min: 3, max: 300, step: 1 },         // s until it is there again
  // Camera
  cam_dist: { value: 7.6, min: 4, max: 16, step: 0.2 },         // m behind
  cam_height: { value: 3.1, min: 1.5, max: 9, step: 0.1 },      // m
  fov: { value: 62, min: 45, max: 90, step: 1 },                // degrees at rest
  fov_speed: { value: 24, min: 0, max: 45, step: 1 },           // degrees added at nitro speed
  // Graphics levels: how many million pixels each draws at most
  pixels_low: { value: 0.55, min: 0.2, max: 2, step: 0.05 },
  pixels_mid: { value: 0.95, min: 0.3, max: 3, step: 0.05 },
  pixels_high: { value: 1.6, min: 0.5, max: 4, step: 0.1 },
  pixels_max: { value: 2.9, min: 1, max: 8, step: 0.1 },
  pixels_touch: { value: 1.1, min: 0.3, max: 1.5, step: 0.05 }, // a phone's share of those
  slow_frame: { value: 20.5, min: 12, max: 50, step: 0.5 },     // ms a frame; slower than this steps a level down
  // Sound
  volume: { value: 0.35, min: 0, max: 1, step: 0.05 },          // engine and effects
  engine_volume: { value: 1, min: 0, max: 2, step: 0.05 },      // the engine and its exhaust alone
  engine_top: { value: 430, min: 250, max: 800, step: 10 },     // Hz of the firing at the red line; the recording itself reaches about 430
  music_volume: { value: 60, min: 0, max: 100, step: 5 },       // the YouTube player's own scale
};
// How rivals left behind chase the player, by the difficulty picked in the menu. notice: how fast they answer a change of the player's speed, 1/s.
// hang, step: m they stay behind, and how much more for each next one; swing: m they fall back and pull ahead in turn.
// extra: how much faster than the player they drive, in full from reach metres behind; accel: m/s2 while chasing.
window.CHASE = {
  easy: { notice: 0.9, hang: 6, step: 6, swing: 8, extra: 0.28, reach: 45, accel: 26 },
  hard: { notice: 1.5, hang: 2.4, step: 0, swing: 8, extra: 0.4, reach: 30, accel: 34 },
};
// The garage. top, accel, drift (nitro filled by a slide) and nitro (how long a tank lasts) multiply the values above; lift raises the camera behind a tall car.
window.GARAGE = [
  { kind: 'coupe',  color: 0xe03a2f, price: 0,     top: 1,    accel: 1,    drift: 1,   nitro: 1,    tr: 'Kıvılcım', en: 'Spark' },
  { kind: 'dolmus', color: 0xf2ede0, price: 1200,  top: 1.01, accel: 0.96, drift: 1.6, nitro: 1.1,  lift: 1.3, tr: 'Dönerci', en: 'Kebab Van' },
  { kind: 'pikap',  color: 0x2b6fd6, price: 3000,  top: 1.03, accel: 1.08, drift: 1.1, nitro: 1.45, tr: 'Yük', en: 'Heavy Load' },
  { kind: 'sedan',  color: 0x20262d, price: 6000,  top: 1.07, accel: 1.2,  drift: 1.2, nitro: 1.15, tr: 'Kara Gece', en: 'Black Night' },
  { kind: 'wedge',  color: 0xffc21a, price: 12000, top: 1.12, accel: 1.35, drift: 1.4, nitro: 1.35, tr: 'Şafak', en: 'Daybreak' },
];
// Upgrades, bought one level at a time for each car: a level adds step to that figure of the car. The prices are for the first car.
window.UPGRADES = [
  { key: 'top', step: 0.02, tr: 'Hız', en: 'Speed' },
  { key: 'accel', step: 0.08, tr: 'Hızlanma', en: 'Acceleration' },
  { key: 'nitro', step: 0.14, tr: 'Nitro süresi', en: 'Nitro time' },
  { key: 'drift', step: 0.12, tr: 'Driftle nitro', en: 'Drift nitro' },
];
window.UPGRADE_COST = [300, 600, 1000, 1600, 2500];
// Branches, opened in this order. hour: what each earns in an hour, also while the game is closed.
window.BRANCHES = [
  { tr: 'Köşe Büfe', en: 'Corner Stand', price: 500, hour: 40 },
  { tr: 'Çarşı Dönercisi', en: 'Market Grill', price: 1800, hour: 90 },
  { tr: 'Sahil Şubesi', en: 'Seaside Branch', price: 5000, hour: 200 },
  { tr: 'Plaza Şubesi', en: 'Tower Branch', price: 12000, hour: 420 },
  { tr: 'Döner Sarayı', en: 'Kebab Palace', price: 30000, hour: 900 },
];
// The daily jobs: three of these each day. #: the goal; money: written as money.
window.DAILY = [
  { key: 'deliver', goal: 12, pay: 300, tr: '# teslimat yap', en: 'Make # deliveries' },
  { key: 'hot', goal: 8, pay: 350, tr: '# döneri sıcak teslim et', en: 'Deliver # kebabs hot' },
  { key: 'black', goal: 2, pay: 400, tr: '# kaçak döner teslim et', en: 'Deliver # black-market kebabs' },
  { key: 'shift', goal: 800, money: true, pay: 400, tr: 'Bir mesaide # kazan', en: 'Earn # in one shift' },
  { key: 'kebab', goal: 25, pay: 250, tr: 'Yoldan # döner topla', en: 'Pick up # kebabs on the road' },
  { key: 'drift', goal: 3000, pay: 300, tr: '# drift puanı yap', en: 'Score # drift points' },
  { key: 'duel', goal: 1, pay: 400, tr: 'Rakip dönerciyi # kez geç', en: 'Beat the rival car # time' },
];
// The race routes: corners as street numbers on the 6 by 6 grid, driven in this order and back to the first.
// gate: metres from the first corner to the arch; lead: how far before it a cruise starts. corner: share of their speed the rivals keep in a bend. Winning one opens the next.
window.TRACKS = [
  { tr: 'Merkez', en: 'Downtown', laps: 3, prize: 1, corner: 0.76, gate: 78, lead: 292, route: [[0, 0], [3, 0], [3, 2], [5, 2], [5, 5], [2, 5], [2, 3], [0, 3]] },
  { tr: 'Ara Sokaklar', en: 'Back Alleys', laps: 3, prize: 1.2, corner: 0.83, gate: 100, lead: 200, route: [[2, 1], [4, 1], [4, 2], [3, 2], [3, 3], [4, 3], [4, 5], [2, 5], [2, 4], [1, 4], [1, 3], [2, 3]] },
  { tr: 'Rampa Hattı', en: 'Ramp Run', laps: 3, prize: 1.5, corner: 0.76, gate: 78, lead: 292, route: [[0, 0], [5, 0], [5, 5], [4, 5], [4, 1], [2, 1], [2, 4], [0, 4]] },
];
