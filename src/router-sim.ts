/** Two routers get identical traffic. Each replica answers one request at a time, in order. */
export interface Req { size: number; left: number; at: number; x: number }
export type Pick = (lanes: Req[][], n: number) => number;

export const takeTurns: Pick = (lanes, n) => n % lanes.length;
export const shortestLine: Pick = (lanes) => lanes.reduce((best, l, i) => (l.length < lanes[best].length ? i : best), 0);

export class Rack {
  lanes: Req[][] = [[], [], [], []];
  waits: number[] = [];
  private n = 0;
  private now = 0;
  private pick: Pick;
  constructor(pick: Pick) {
    this.pick = pick;
  }

  add(size: number) {
    this.lanes[this.pick(this.lanes, this.n++)].push({ size, left: size, at: this.now, x: NaN });
  }

  step(dt: number) {
    this.now += dt;
    for (const lane of this.lanes) {
      const head = lane[0];
      if (!head) continue;
      if (head.left === head.size) {
        this.waits.push(this.now - head.at);
        if (this.waits.length > 60) this.waits.shift();
      }
      head.left -= dt;
      if (head.left <= 0) lane.shift();
    }
  }

  get averageWait() {
    return this.waits.length ? this.waits.reduce((a, b) => a + b, 0) / this.waits.length : 0;
  }
}

export const LONG = 3;
/** Mostly short answers with some long ones, at about 80% of what four replicas can handle. */
export class Traffic {
  private next = 0;
  size() {
    return Math.random() < 0.8 ? 0.4 + Math.random() * 0.8 : 4 + Math.random() * 3;
  }
  step(dt: number, racks: Rack[]) {
    this.next -= dt;
    while (this.next <= 0) {
      const s = this.size();
      racks.forEach((r) => r.add(s));
      this.next += -Math.log(1 - Math.random()) / 1.85;
    }
  }
}
