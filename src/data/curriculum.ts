export type TrackLength = '4-week' | '6-week'

export interface SafetyRule {
  id: 'usb' | 'unplug' | 'resistor' | 'servo'
  title: string
  detail: string
}

export interface AgendaItem {
  minutes: number
  title: string
  detail: string
}

export interface CodeSnippet {
  label: string
  source: string
}

export interface StepItem {
  text: string
  code?: CodeSnippet | null
}

export interface TrackItem {
  name: string
  detail: string
}

export interface MissionCard {
  id: string
  name: string
  concept: string
  objective: string
}

export interface WeekItem {
  id: string
  number: number
  slug: string
  title: string
  minutes: number
  coreConcept: string
  takeaway: string
  bigIdea: string
  materials: string[]
  agenda: AgendaItem[]
  steps: StepItem[]
  tracks?: TrackItem[] | null
  missionCards?: MissionCard[] | null
  v1Rule?: string | null
  pitchFrame?: boolean
  mentorTip: string
}

export interface TrackSummary {
  id: TrackLength
  label: string
  badge: string
  pages: number
  summary: string
  sessionIds: string[]
}

export const trackSummaries: TrackSummary[] = [
  {
    id: '4-week',
    label: '4-week core',
    badge: '4-Week Core Track · 4 Sessions',
    pages: 5,
    summary: 'Four weekly sessions covering LEDs, buttons, light sensors, and a Demo Day remix.',
    sessionIds: ['blink', 'buzzer', 'tripwire', 'demo-day'],
  },
  {
    id: '6-week',
    label: '6-week full',
    badge: '6-Week Full Track · 6 Sessions',
    pages: 7,
    summary: 'Adds the servo Secret Knock Vault Gate and Arcade Reflex game before Demo Day.',
    sessionIds: ['blink', 'buzzer', 'tripwire', 'vault', 'arcade', 'demo-day'],
  },
]

export const safetyRules: SafetyRule[] = [
  {
    id: 'usb',
    title: 'USB power only',
    detail: 'Use the USB cable from your laptop. No wall outlets or 9V batteries.',
  },
  {
    id: 'unplug',
    title: 'Unplug before you wire',
    detail: 'Unplug USB before moving wires. Never connect 5V straight to GND.',
  },
  {
    id: 'resistor',
    title: 'Every LED needs a resistor',
    detail: 'Put one 220Ω resistor in series with every LED.',
  },
  {
    id: 'servo',
    title: 'One servo, quiet buzzers',
    detail: 'Run only 1 micro servo on 5V, and unplug pin 8 while listening.',
  },
]

const sessionCatalog: Record<string, Omit<WeekItem, 'number'>> = {
  blink: {
    id: 'blink',
    slug: 'blink-and-traffic-light',
    title: 'Blink & Traffic Light',
    minutes: 60,
    coreConcept: 'Closed loops, polarity, digitalWrite',
    takeaway: 'Build a blinking LED, then upgrade to a 3-LED traffic light or SOS beacon.',
    bigIdea:
      'Electricity flows only in a closed loop. The Arduino works like a fast switch that opens and closes that loop whenever your code tells it to.',
    materials: [
      'Arduino Uno + USB cable',
      'Breadboard',
      '6–8 jumper wires',
      '3 LEDs (red, yellow, green)',
      '3 × 220Ω resistors',
    ],
    agenda: [
      {
        minutes: 10,
        title: 'Safety & kit tour',
        detail: 'Cover the Four Safety Rules and how breadboard 5-hole rows connect underneath.',
      },
      {
        minutes: 15,
        title: 'Wire first LED',
        detail: 'Connect red LED on pin 9, pick Arduino Uno + port in IDE, and run Blink.',
      },
      {
        minutes: 25,
        title: 'Traffic light or SOS',
        detail: 'Pick Track A (3-LED traffic light) or Track B (custom Morse/SOS beacon).',
      },
      {
        minutes: 10,
        title: 'Demo & cleanup',
        detail: 'Test a partner’s circuit, explain why 220Ω resistors matter, and pack kits.',
      },
    ],
    steps: [
      { text: 'Jumper Arduino GND to the blue (−) ground rail on the breadboard.' },
      { text: 'Place the red LED: long leg (+) in row 12, short leg (−) in row 15.' },
      { text: 'Bridge a 220Ω resistor from row 12 to row 20.' },
      {
        text: 'Jumper row 20 to pin 9 and row 15 to GND. Open Arduino IDE and upload:',
        code: {
          label: 'blink_starter.ino',
          source: `void setup() {
  pinMode(9, OUTPUT);
}

void loop() {
  digitalWrite(9, HIGH);
  delay(1000);
  digitalWrite(9, LOW);
  delay(1000);
}`,
        },
      },
    ],
    tracks: [
      {
        name: 'Track A: Traffic Light',
        detail: 'Add yellow (pin 10) and green (pin 11), each with a 220Ω resistor. Loop Red 3s, Green 2.5s, Yellow 1s.',
      },
      {
        name: 'Track B: SOS Beacon',
        detail: 'Code three 200ms flashes, three 600ms flashes, and three 200ms flashes on pin 9.',
      },
    ],
    mentorTip:
      'Keep 2 tested spare USB cables at the front desk. Bad data cables cause most upload errors on Day 1.',
  },
  buzzer: {
    id: 'buzzer',
    slug: 'two-player-trivia-buzzer',
    title: 'Two-Player Trivia Buzzer',
    minutes: 60,
    coreConcept: 'INPUT_PULLUP, if/else, state lock',
    takeaway: 'Compete in a live trivia round using student-built lockout buzzers.',
    bigIdea:
      'A timer only repeats one pattern. Inputs let your circuit react to real button presses using if/else rules and a lock variable.',
    materials: [
      'Arduino Uno + USB cable',
      'Breadboard',
      '8–10 jumper wires',
      '2 pushbuttons',
      '2 LEDs + 2 × 220Ω resistors',
      '1 passive piezo buzzer',
    ],
    agenda: [
      {
        minutes: 8,
        title: 'Demo & pull-up rule',
        detail: 'With INPUT_PULLUP, an unpressed button reads HIGH and a pressed one reads LOW.',
      },
      {
        minutes: 17,
        title: 'Wire buttons & buzzer',
        detail: 'Buttons on pins 2 and 3, LEDs on pins 4 and 5, passive buzzer on pin 8.',
      },
      {
        minutes: 22,
        title: 'Lockout code',
        detail: 'Upload the sketch so only the first player lights up and plays a tone.',
      },
      {
        minutes: 13,
        title: 'Trivia round & cleanup',
        detail: 'Run 8 quick trivia questions using both buttons together to reset.',
      },
    ],
    steps: [
      { text: 'Jumper Arduino GND to the blue (−) rail. No 5V rail is needed with INPUT_PULLUP.' },
      { text: 'Straddle both pushbuttons over the middle gap: one leg to pin 2 / pin 3, opposite leg to GND.' },
      { text: 'Wire LED A (pin 4) and LED B (pin 5) through 220Ω resistors to GND.' },
      {
        text: 'Wire passive buzzer (+) to pin 8 and (−) to GND, then upload:',
        code: {
          label: 'trivia_buzzer.ino',
          source: `const int BA = 2, BB = 3, LA = 4, LB = 5, BZ = 8;
bool locked = false;

void setup() {
  pinMode(BA, INPUT_PULLUP); pinMode(BB, INPUT_PULLUP);
  pinMode(LA, OUTPUT); pinMode(LB, OUTPUT); pinMode(BZ, OUTPUT);
}

void loop() {
  if (!locked && digitalRead(BA) == LOW) {
    locked = true; digitalWrite(LA, HIGH); tone(BZ, 880, 150);
  } else if (!locked && digitalRead(BB) == LOW) {
    locked = true; digitalWrite(LB, HIGH); tone(BZ, 587, 150);
  }
  if (digitalRead(BA) == LOW && digitalRead(BB) == LOW) {
    locked = false; digitalWrite(LA, LOW); digitalWrite(LB, LOW);
    delay(300);
  }
}`,
        },
      },
    ],
    mentorTip:
      'Use passive buzzers (not active). Both button legs must cross the center gap or the button stays shorted.',
  },
  tripwire: {
    id: 'tripwire',
    slug: 'light-tripwire-alarm',
    title: 'Light Tripwire Alarm',
    minutes: 60,
    coreConcept: 'Voltage divider, analogRead, thresholds',
    takeaway: 'Build a shadow beam alarm tuned to your desk lighting.',
    bigIdea:
      'Analog pins read any number from 0 to 1023 instead of just ON or OFF. With a light sensor and a resistor, the Arduino can tell when a hand blocks the light.',
    materials: [
      'Arduino Uno + USB cable',
      'Breadboard',
      '8 jumper wires',
      '1 photoresistor (LDR)',
      '1 × 10kΩ resistor',
      '1 LED + 220Ω resistor',
      '1 passive buzzer + phone light',
    ],
    agenda: [
      {
        minutes: 8,
        title: 'Sensor lesson',
        detail: 'See how a voltage divider turns light levels into numbers from 0 to 1023.',
      },
      {
        minutes: 15,
        title: 'Wire sensor & alarm',
        detail: '5V and GND rails, LDR + 10kΩ to A0, LED to pin 9, buzzer to pin 8.',
      },
      {
        minutes: 15,
        title: 'Calibrate threshold',
        detail: 'Read bright vs. blocked values in Serial Monitor (9600) and pick the midpoint.',
      },
      {
        minutes: 22,
        title: 'Alarm & sneak test',
        detail: 'Add the siren rule and try sneaking a pencil past another pair’s beam.',
      },
    ],
    steps: [
      { text: 'Connect Arduino 5V to the red (+) rail and GND to the blue (−) rail.' },
      { text: 'LDR from 5V to row 10. 10kΩ resistor from row 10 to GND. Jumper row 10 to A0.' },
      { text: 'Wire LED through 220Ω to pin 9 and passive buzzer (+) to pin 8, both to GND.' },
      {
        text: 'Check numbers in Serial Monitor (Serial.println(analogRead(A0));), then pick midpoint = (bright + dark) / 2 and upload:',
        code: {
          label: 'tripwire_alarm.ino',
          source: `int threshold = 550; // replace with your midpoint

void setup() {
  pinMode(9, OUTPUT); pinMode(8, OUTPUT);
}

void loop() {
  if (analogRead(A0) < threshold) {
    digitalWrite(9, HIGH);
    tone(8, 900, 140); delay(150);
    tone(8, 600, 140); delay(150);
  } else {
    digitalWrite(9, LOW);
    noTone(8);
  }
}`,
        },
      },
    ],
    mentorTip:
      'Double-check the 10kΩ resistor (brown-black-orange). A 220Ω resistor will barely shift the sensor reading.',
  },
  vault: {
    id: 'vault',
    slug: 'secret-knock-vault-gate',
    title: 'Secret Knock Vault Gate',
    minutes: 60,
    coreConcept: 'Servo angles, millis() window',
    takeaway: 'Open a cardboard gate only when the right knock count is tapped.',
    bigIdea:
      'Unlike spinning motors, servos turn to an exact angle (10°–170°) and hold it. Pairing a servo with millis() lets you count taps without freezing the code.',
    materials: [
      'Arduino Uno + USB cable',
      'Breadboard + 6–8 wires',
      '1 SG90 micro servo + horn',
      '1 pushbutton',
      'Pre-cut cardboard base & arm',
      'Masking tape',
    ],
    agenda: [
      {
        minutes: 8,
        title: 'Servo safety demo',
        detail: 'Show why angles stay inside 10°–170° and confirm the 1-servo power rule.',
      },
      {
        minutes: 15,
        title: 'Wire & mount gate',
        detail: 'Servo signal to pin 9, button to pin 2, tape servo and craft arm to base.',
      },
      {
        minutes: 25,
        title: 'Code secret knock',
        detail: 'Set OPEN/CLOSED angles, TARGET count, and add the wrong-knock shake.',
      },
      {
        minutes: 12,
        title: 'Vault test & pack up',
        detail: 'Test another pair’s knock count, unplug USB, and remove horns gently.',
      },
    ],
    steps: [
      { text: 'Connect 5V to red (+) rail and GND to blue (−) rail.' },
      { text: 'SG90 servo: orange/yellow to pin 9, red to 5V, brown/black to GND.' },
      { text: 'Wire button across center gap (pin 2 and GND). Tape the gate arm to the horn.' },
      {
        text: 'Upload the starter sketch and customize TARGET:',
        code: {
          label: 'secret_knock.ino',
          source: `#include <Servo.h>
Servo gate;
const int BTN = 2, CLOSED = 15, OPEN = 105, TARGET = 3;
int knocks = 0; unsigned long t0 = 0; bool last = HIGH;

void setup() { pinMode(BTN, INPUT_PULLUP); gate.attach(9); gate.write(CLOSED); }

void loop() {
  bool cur = digitalRead(BTN);
  if (last == HIGH && cur == LOW) {
    if (knocks == 0) t0 = millis();
    knocks++; delay(50);
  }
  last = cur;
  if (knocks > 0 && millis() - t0 > 2500) {
    if (knocks == TARGET) { gate.write(OPEN); delay(1800); gate.write(CLOSED); }
    else for (int i = 0; i < 3; i++) { gate.write(35); delay(80); gate.write(CLOSED); delay(80); }
    knocks = 0;
  }
}`,
        },
      },
    ],
    mentorTip:
      'Pre-cut cardboard bases before class. Never command 0° or 180° — hard stops can stall and reset the Uno.',
  },
  arcade: {
    id: 'arcade',
    slug: 'arcade-reflex-game',
    title: 'Arcade Reflex: Stop the Light',
    minutes: 60,
    coreConcept: 'Arrays, millis() polling, speed loop',
    takeaway: 'Build and play a fast 4-LED reflex timing game.',
    bigIdea:
      'Games combine moving state, button checks, and rising speed. Four LEDs, one button, and a buzzer are enough to build a working arcade cabinet on a breadboard.',
    materials: [
      'Arduino Uno + USB cable',
      'Breadboard + 8–10 wires',
      '4 LEDs (green target on pin 5)',
      '4 × 220Ω resistors',
      '1 pushbutton',
      '1 passive buzzer',
    ],
    agenda: [
      {
        minutes: 8,
        title: 'Live game demo',
        detail: 'Hit the button when the green LED lights up to score and speed up.',
      },
      {
        minutes: 15,
        title: 'Wire LEDs & button',
        detail: 'LEDs on pins 4–7 (green on 5), button on pin 2, buzzer on pin 8.',
      },
      {
        minutes: 25,
        title: 'Code game loop',
        detail: 'Add hit chime, score counter, speed-up delay, and miss reset.',
      },
      {
        minutes: 12,
        title: 'High-score bracket',
        detail: 'Run a quick room tournament and pack kits cleanly.',
      },
    ],
    steps: [
      { text: 'Jumper Arduino GND to the blue (−) ground rail.' },
      { text: 'Wire 4 LEDs in a row to pins 4, 5 (green), 6, and 7 through 220Ω resistors.' },
      { text: 'Wire pushbutton across the middle gap (pin 2 to GND) and buzzer to pin 8.' },
      {
        text: 'Upload the reflex game sketch and try tuning spd:',
        code: {
          label: 'arcade_reflex.ino',
          source: `const int leds[] = {4, 5, 6, 7}, TARGET = 5, BTN = 2, BZ = 8;
int cur = 0, dir = 1, spd = 250, score = 0;

void setup() {
  for (int i = 0; i < 4; i++) pinMode(leds[i], OUTPUT);
  pinMode(BTN, INPUT_PULLUP); pinMode(BZ, OUTPUT);
}

void loop() {
  for (int i = 0; i < 4; i++) digitalWrite(leds[i], i == cur);
  unsigned long t = millis();
  while (millis() - t < spd) {
    if (digitalRead(BTN) == LOW) {
      if (leds[cur] == TARGET) { score++; tone(BZ, 1046, 100); spd = max(60, spd - 35); }
      else { score = 0; spd = 250; tone(BZ, 180, 350); }
      while (digitalRead(BTN) == LOW); break;
    }
  }
  cur += dir; if (cur == 3 || cur == 0) dir = -dir;
}`,
        },
      },
    ],
    mentorTip:
      'Keep jumper wires flat against the board so players can clearly see the green target LED during fast rounds.',
  },
  'demo-day': {
    id: 'demo-day',
    slug: 'remix-and-demo-day',
    title: 'Remix Build & Demo Day',
    minutes: 75,
    coreConcept: 'Combining inputs + outputs, live pitching',
    takeaway: 'Ship one working V1 remix, film a 10s backup clip, and pitch it live.',
    bigIdea:
      'Real engineers rarely start from scratch. Remixing circuits you already know works lets your team ship something original in 30 minutes and share it with pride.',
    materials: [
      'Full Uno kit from earlier weeks',
      '1 printed Mission Card per pair',
      'Cardboard scraps & masking tape',
      'Phone for 10s backup video',
      'Completion certificates',
    ],
    agenda: [
      {
        minutes: 10,
        title: 'Pick mission & V1 plan',
        detail: 'Choose one Mission Card, list pins, and get a quick mentor OK.',
      },
      {
        minutes: 30,
        title: 'Remix build sprint',
        detail: 'Build the working breadboard circuit first before adding any cardboard.',
      },
      {
        minutes: 10,
        title: 'Backup clip & pitch prep',
        detail: 'Film a 10s working clip and fill in the 60-second pitch prompts.',
      },
      {
        minutes: 25,
        title: 'Live demos & awards',
        detail: '60s pitch + 1 Glow & 1 Grow per pair, open play, and group photo.',
      },
    ],
    steps: [],
    missionCards: [
      {
        id: 'desk-guardian',
        name: 'Desk Guardian',
        concept: 'LDR or Button + Buzzer + LED',
        objective: 'Trips a flashing alarm when a notebook, drawer, or backpack opens.',
      },
      {
        id: 'vault-gate',
        name: 'Mini Vault / Safe',
        concept: 'Button + Servo or LED Lock',
        objective: 'Unlocks only after a secret button tap count; flashes or shakes on wrong tries.',
      },
      {
        id: 'reflex-duel',
        name: 'Reflex Duel Arena',
        concept: '2 Buttons + 2 LEDs + Buzzer',
        objective: 'Plays a random start tone; first player to slap their button wins.',
      },
      {
        id: 'study-timer',
        name: 'Smart Study Timer',
        concept: 'Button + 3 LEDs + Buzzer',
        objective: 'Steps through 3 countdown LEDs and chimes when break time starts.',
      },
    ],
    v1Rule:
      'Build the simplest working version first (one input + one output) before touching cardboard or tape.',
    pitchFrame: true,
    mentorTip:
      'Collect each pair’s 10-second backup video before demos start so a loose wire never steals a team’s moment.',
  },
}

export const pitchFrame: string[] = [
  'Our project is called [Project Name], built for [Who it helps].',
  'When [Input happens], the Arduino [Output / Action].',
  'The hardest bug we hit was [Problem], and we fixed it by [Fix].',
  'Watch it run.',
]

export const pitchNote = 'Run live on the table, or play the 10-second backup video if a wire slips.'

export function getTrackWeeks(track: TrackLength): WeekItem[] {
  const summary = trackSummaries.find((t) => t.id === track) ?? trackSummaries[0]
  return summary.sessionIds.map((id, idx) => ({
    ...sessionCatalog[id],
    number: idx + 1,
  }))
}
