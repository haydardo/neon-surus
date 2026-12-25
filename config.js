// PROTOTYPE - NOT FOR PRODUCTION
// Question: Bu şehirde drift atıp nitro basmak on dakika boyunca keyifli mi?
// Date: 2026-12-25
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  // Driving
  top_speed: { value: 46, min: 25, max: 80, step: 1 },          // m/s without nitro
  accel: { value: 21, min: 8, max: 45, step: 1 },               // m/s2 from standstill
  brake: { value: 46, min: 15, max: 90, step: 1 },              // m/s2
  reverse_speed: { value: 13, min: 4, max: 25, step: 1 },       // m/s
  coast_drag: { value: 5, min: 0, max: 20, step: 0.5 },         // m/s2 with no pedal
  turn_slow: { value: 2.3, min: 1, max: 4, step: 0.05 },        // rad/s at low speed
  turn_fast: { value: 1.25, min: 0.5, max: 3, step: 0.05 },     // rad/s at top speed
  brake_turn: { value: 1.35, min: 1, max: 2, step: 0.05 },      // turn multiplier while braking
  steer_smooth: { value: 9, min: 2, max: 25, step: 0.5 },       // how fast the wheel follows the key, 1/s
  grip: { value: 9, min: 3, max: 20, step: 0.5 },               // how fast travel follows the nose, 1/s
  // Drift
  drift_grip: { value: 2.1, min: 0.8, max: 6, step: 0.1 },      // grip while Space is held, 1/s
  drift_turn: { value: 2.0, min: 1, max: 4, step: 0.05 },       // rad/s while drifting
  drift_max_slip: { value: 0.8, min: 0.3, max: 1.3, step: 0.05 }, // rad; the car never spins past it
  drift_scrub: { value: 0.22, min: 0, max: 1, step: 0.02 },     // speed lost to the slide, 1/s
  drift_chain_gap: { value: 1.1, min: 0.3, max: 3, step: 0.1 }, // s before a chain is banked
  // Nitro
  nitro_speed: { value: 64, min: 40, max: 110, step: 1 },       // m/s
  nitro_accel: { value: 34, min: 10, max: 80, step: 1 },        // m/s2
  nitro_use: { value: 0.34, min: 0.1, max: 1, step: 0.02 },     // tank per second
  nitro_regen: { value: 0.04, min: 0, max: 0.3, step: 0.01 },   // tank per second
  nitro_drift: { value: 0.3, min: 0, max: 1, step: 0.02 },      // tank per second of full slide
  gravity: { value: 24, min: 9, max: 50, step: 1 },             // m/s2
  ramp_height: { value: 3.2, min: 1, max: 5, step: 0.1 },       // m; read when the city is built too
  // The rivals, by lap: easy, faster, hard with nitro
  laps: { value: 3, min: 1, max: 6, step: 1 },
  rival_speed_1: { value: 37, min: 20, max: 60, step: 0.5 },    // m/s on a straight
  rival_speed_2: { value: 41, min: 20, max: 60, step: 0.5 },
  rival_speed_3: { value: 44.5, min: 20, max: 70, step: 0.5 },
  rival_corner: { value: 0.76, min: 0.4, max: 1, step: 0.02 },  // share of that speed kept in a bend
  rival_nitro: { value: 56, min: 40, max: 80, step: 1 },        // m/s, last lap only
  rival_catchup: { value: 0.09, min: 0, max: 0.3, step: 0.01 }, // speed given to whoever trails the player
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
  pixels_touch: { value: 0.7, min: 0.3, max: 1.5, step: 0.05 }, // a phone's share of those
  slow_frame: { value: 20.5, min: 12, max: 50, step: 0.5 },     // ms a frame; slower than this steps a level down
  // Light and sound
  bloom: { value: 0.55, min: 0, max: 2, step: 0.05 },
  volume: { value: 0.35, min: 0, max: 1, step: 0.05 },          // engine and effects
  music_volume: { value: 60, min: 0, max: 100, step: 5 },       // the YouTube player's own scale
};
