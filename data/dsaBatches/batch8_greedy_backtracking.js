/**
 * Batch 8 (sr 349..370, 426..447): Greedy & Backtracking
 * Each problem includes >= 11 verified test cases and a reference solver.
 */

module.exports = [
  // ═══ GREEDY (sr 349..370) ═══
  {
    sr: 349,
    description: 'Assume you are an awesome parent giving cookies to children. Each child `i` has greed factor `g[i]`, and each cookie `j` has size `s[j]`. Return the maximum number of content children (`s[j] >= g[i]`, at most one cookie per child).',
    constraints: ['1 <= g.length <= 3 * 10^4', '0 <= s.length <= 3 * 10^4'],
    hints: ['Sort both `g` and `s` ascending and greedily match the smallest sufficient cookie to each child.'],
    executionSpec: { methodName: 'findContentChildren', params: [{ name: 'g', type: 'int[]' }, { name: 's', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 2, 3], [1, 1]],
      [[1, 2], [1, 2, 3]],
      [[10, 9, 8, 7], [5, 6, 7, 8]],
      [[1, 2, 3], []],
      [[5], [4]],
      [[5], [5]],
      [[2, 3, 4], [1, 2, 3, 4]],
      [[1, 1, 1], [1, 1]],
      [[3, 5, 7], [2, 4, 6, 8]],
      [[10, 20], [5, 15, 25]],
      [[1, 2, 3, 4, 5], [5, 4, 3, 2, 1]]
    ],
    solve: (g, s) => {
      const a = [...g].sort((x, y) => x - y), b = [...s].sort((x, y) => x - y);
      let i = 0, j = 0;
      while (i < a.length && j < b.length) { if (b[j] >= a[i]) i++; j++; }
      return i;
    }
  },
  {
    sr: 350,
    description: 'At a lemonade stand, each lemonade costs `$5`. Customers pay in order with `$5`, `$10`, or `$20` bills (`bills`). Initially you have no change. Return `true` if you can provide every customer with correct change.',
    constraints: ['1 <= bills.length <= 10^5', 'bills[i] is 5, 10, or 20'],
    hints: ['Track counts of `$5` and `$10` bills; for `$20`, greedily give one `$10` + one `$5` before using three `$5`s.'],
    executionSpec: { methodName: 'lemonadeChange', params: [{ name: 'bills', type: 'int[]' }], returnType: 'bool' },
    inputs: [
      [[5, 5, 5, 10, 20]],
      [[5, 5, 10, 10, 20]],
      [[10]],
      [[5, 10, 5, 20]],
      [[5, 5, 5, 20]],
      [[5, 5, 10, 20]],
      [[5]],
      [[5, 10, 10]],
      [[5, 5, 5, 5, 20, 20]],
      [[5, 5, 10, 5, 20, 5, 10]],
      [[20, 5, 5]]
    ],
    solve: (bills) => {
      let f = 0, t = 0;
      for (const b of bills) {
        if (b === 5) f++;
        else if (b === 10) { if (!f) return false; f--; t++; }
        else {
          if (t > 0 && f > 0) { t--; f--; }
          else if (f >= 3) f -= 3;
          else return false;
        }
      }
      return true;
    }
  },
  {
    sr: 351,
    description: 'Given an integer array `nums` and an integer `k`, modify the array `k` times by picking an index `i` and negating `nums[i]` (same index can be chosen multiple times). Return the largest possible sum of the array.',
    constraints: ['1 <= nums.length <= 10^4', '1 <= k <= 10^4'],
    hints: ['Sort `nums`, negate negative numbers from most-negative first while `k > 0`; if `k` remains odd, negate the smallest absolute value.'],
    executionSpec: { methodName: 'largestSumAfterKNegations', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[4, 2, 3], 1],
      [[3, -1, 0, 2], 3],
      [[2, -3, -1, 5, -4], 2],
      [[-8, 3, -5, -3, -5, -2], 6],
      [[5, 6, 9, -3, 3], 2],
      [[-1], 1],
      [[-1], 2],
      [[0, -1, 2], 5],
      [[-4, -2, -1], 4],
      [[1, 2, 3], 2],
      [[-10, -5, 1, 2], 3]
    ],
    solve: (nums, k) => {
      const a = [...nums].sort((x, y) => x - y);
      for (let i = 0; i < a.length && k > 0 && a[i] < 0; i++, k--) a[i] = -a[i];
      if (k % 2 === 1) {
        a.sort((x, y) => x - y);
        a[0] = -a[0];
      }
      return a.reduce((s, x) => s + x, 0);
    }
  },
  {
    sr: 352,
    description: 'Given an array `bt` of burst times of processes in Shortest Job First (non-preemptive) scheduling, return the floor of the average waiting time across all processes.',
    constraints: ['1 <= bt.length <= 10^5', '1 <= bt[i] <= 10^4'],
    hints: ['Sort burst times ascending, accumulate waiting time before each process, and divide by `bt.length` using integer division.'],
    executionSpec: { methodName: 'sjfAverageWait', params: [{ name: 'bt', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[4, 3, 7, 1, 2]],
      [[1, 2, 3, 4]],
      [[10]],
      [[5, 5, 5]],
      [[1, 1, 1, 1]],
      [[6, 2, 8, 3]],
      [[10, 20, 30]],
      [[3, 1]],
      [[7, 2, 5, 1, 9]],
      [[2, 4, 6, 8]],
      [[12, 3, 4]]
    ],
    solve: (bt) => {
      const a = [...bt].sort((x, y) => x - y);
      let wait = 0, cur = 0;
      for (const x of a) { wait += cur; cur += x; }
      return Math.floor(wait / a.length);
    }
  },
  {
    sr: 353,
    description: 'Given `start` and `end` arrays representing start and finish times of `n` meetings in a single room, return the maximum number of non-overlapping meetings (`next.start > prev.end`).',
    constraints: ['1 <= n <= 10^5'],
    hints: ['Sort meetings by `end` time ascending and greedily pick each meeting whose `start > lastEnd`.'],
    executionSpec: { methodName: 'maxMeetings', params: [{ name: 'start', type: 'int[]' }, { name: 'end', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 3, 0, 5, 8, 5], [2, 4, 6, 7, 9, 9]],
      [[10, 12, 20], [20, 25, 30]],
      [[1, 2], [100, 99]],
      [[1, 2, 3], [2, 3, 4]],
      [[5], [10]],
      [[1, 4, 6, 8], [3, 5, 7, 9]],
      [[1, 1, 1], [2, 3, 4]],
      [[0, 2, 4], [1, 3, 5]],
      [[7, 1, 3], [8, 2, 6]],
      [[2, 3, 5, 7], [4, 6, 8, 9]],
      [[1, 5, 9], [4, 8, 12]]
    ],
    solve: (st, en) => {
      const m = st.map((s, i) => [s, en[i]]).sort((a, b) => a[1] - b[1]);
      let cnt = 0, last = -Infinity;
      for (const [s, e] of m) if (s > last) { cnt++; last = e; }
      return cnt;
    }
  },
  {
    sr: 354,
    description: 'Given an array of `intervals` where `intervals[i] = [start_i, end_i]`, merge all overlapping intervals and return an array of the non-overlapping intervals sorted by start.',
    constraints: ['1 <= intervals.length <= 10^4'],
    hints: ['Sort intervals by `start` and merge into the last interval whenever `cur.start <= last.end`.'],
    executionSpec: { methodName: 'mergeIntervals', params: [{ name: 'intervals', type: 'int[][]' }], returnType: 'int[][]' },
    inputs: [
      [[[1, 3], [2, 6], [8, 10], [15, 18]]],
      [[[1, 4], [4, 5]]],
      [[[1, 4], [0, 4]]],
      [[[1, 4], [2, 3]]],
      [[[5, 10]]],
      [[[1, 2], [3, 4], [5, 6]]],
      [[[6, 8], [1, 9], [2, 4], [4, 7]]],
      [[[0, 0], [0, 0]]],
      [[[2, 3], [4, 5], [6, 7], [8, 9], [1, 10]]],
      [[[1, 3], [3, 6], [6, 9]]],
      [[[10, 12], [1, 5], [4, 8]]]
    ],
    solve: (iv) => {
      const a = [...iv].sort((x, y) => x[0] - y[0] || x[1] - y[1]);
      const res = [a[0].slice()];
      for (let i = 1; i < a.length; i++) {
        const last = res[res.length - 1];
        if (a[i][0] <= last[1]) last[1] = Math.max(last[1], a[i][1]);
        else res.push(a[i].slice());
      }
      return res;
    }
  },
  {
    sr: 355,
    description: 'Given sorted non-overlapping `intervals` and a `newInterval = [start, end]`, insert `newInterval` into `intervals` merging any overlaps so the result remains sorted and non-overlapping.',
    constraints: ['0 <= intervals.length <= 10^4'],
    hints: ['Add intervals ending before `newInterval[0]`, merge all overlapping intervals with `newInterval`, then append remaining intervals.'],
    executionSpec: { methodName: 'insertInterval', params: [{ name: 'intervals', type: 'int[][]' }, { name: 'newInterval', type: 'int[]' }], returnType: 'int[][]' },
    inputs: [
      [[[1, 3], [6, 9]], [2, 5]],
      [[[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]],
      [[], [5, 7]],
      [[[1, 5]], [2, 3]],
      [[[1, 5]], [6, 8]],
      [[[3, 5], [8, 10]], [1, 2]],
      [[[1, 2], [5, 6]], [3, 4]],
      [[[1, 2], [3, 4]], [0, 10]],
      [[[1, 5]], [0, 0]],
      [[[2, 4], [6, 8]], [4, 6]],
      [[[1, 3], [4, 6], [8, 10]], [5, 8]]
    ],
    solve: (iv, nw) => {
      const res = [];
      let i = 0, [ns, ne] = nw;
      while (i < iv.length && iv[i][1] < ns) res.push(iv[i++]);
      while (i < iv.length && iv[i][0] <= ne) {
        ns = Math.min(ns, iv[i][0]);
        ne = Math.max(ne, iv[i][1]);
        i++;
      }
      res.push([ns, ne]);
      while (i < iv.length) res.push(iv[i++]);
      return res;
    }
  },
  {
    sr: 356,
    description: 'Given an array of intervals `intervals`, return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping (touching endpoints do not overlap).',
    constraints: ['1 <= intervals.length <= 10^5'],
    hints: ['Sort by end time ascending, count the maximum non-overlapping intervals we can keep, and subtract from total length.'],
    executionSpec: { methodName: 'eraseOverlapIntervals', params: [{ name: 'intervals', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[1, 2], [2, 3], [3, 4], [1, 3]]],
      [[[1, 2], [1, 2], [1, 2]]],
      [[[1, 2], [2, 3]]],
      [[[1, 100], [11, 22], [1, 11], [2, 12]]],
      [[[0, 2], [1, 3], [2, 4], [3, 5], [4, 6]]],
      [[[-52, 31], [-73, -26], [82, 97], [-65, -11], [-62, -49], [95, 99], [58, 95], [-31, 49], [66, 98], [-63, 2], [30, 47], [-40, -26]]],
      [[[1, 5]]],
      [[[1, 4], [2, 3], [3, 4]]],
      [[[1, 3], [2, 4], [3, 5]]],
      [[[1, 10], [2, 3], [4, 5], [6, 7]]],
      [[[0, 1], [1, 2], [2, 3]]]
    ],
    solve: (iv) => {
      const a = [...iv].sort((x, y) => x[1] - y[1]);
      let keep = 0, last = -Infinity;
      for (const [s, e] of a) if (s >= last) { keep++; last = e; }
      return a.length - keep;
    }
  },
  {
    sr: 357,
    description: 'Given `points` where `points[i] = [xstart, xend]` are horizontal balloon spans, an arrow shot vertically at `x` bursts all balloons with `xstart <= x <= xend`. Return the minimum number of arrows needed.',
    constraints: ['1 <= points.length <= 10^5'],
    hints: ['Sort balloons by `xend` ascending; shoot at `xend` and skip all balloons starting at or before `xend`.'],
    executionSpec: { methodName: 'findMinArrowShots', params: [{ name: 'points', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[10, 16], [2, 8], [1, 6], [7, 12]]],
      [[[1, 2], [3, 4], [5, 6], [7, 8]]],
      [[[1, 2], [2, 3], [3, 4], [4, 5]]],
      [[[1, 5]]],
      [[[-2147483646, -2147483645], [2147483646, 2147483647]]],
      [[[3, 9], [7, 12], [3, 8], [6, 8], [9, 10], [2, 9], [0, 9], [3, 9], [0, 6], [2, 8]]],
      [[[1, 10], [2, 3], [4, 5]]],
      [[[1, 2], [1, 2]]],
      [[[0, 9], [1, 8], [7, 8]]],
      [[[-5, 0], [0, 5], [6, 10]]],
      [[[2, 5], [1, 3], [4, 6]]]
    ],
    solve: (pts) => {
      const a = [...pts].sort((x, y) => x[1] - y[1]);
      let arrows = 1, end = a[0][1];
      for (let i = 1; i < a.length; i++) {
        if (a[i][0] > end) { arrows++; end = a[i][1]; }
      }
      return arrows;
    }
  },
  {
    sr: 358,
    description: 'Given `deadlines` and `profits` of `n` jobs (each taking 1 unit of time, 1-based deadline slots), return `[jobsCompleted, maxProfit]` maximizing total profit.',
    constraints: ['1 <= n <= 10^4', '1 <= deadlines[i] <= n'],
    hints: ['Sort jobs by profit descending and assign each job to the latest free slot `<= deadline`.'],
    executionSpec: { methodName: 'jobScheduling', params: [{ name: 'deadlines', type: 'int[]' }, { name: 'profits', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[4, 1, 1, 1], [20, 10, 40, 30]],
      [[2, 1, 2, 1, 1], [100, 19, 27, 25, 15]],
      [[3, 1, 2, 2], [50, 10, 20, 30]],
      [[1], [50]],
      [[1, 1, 1], [10, 20, 30]],
      [[2, 2, 2], [10, 20, 30]],
      [[4, 2, 3, 1], [40, 30, 20, 10]],
      [[3, 3, 3], [100, 200, 300]],
      [[1, 2, 3], [15, 25, 35]],
      [[2, 1, 3, 2], [60, 100, 20, 40]],
      [[1, 2, 2, 3], [20, 60, 50, 40]]
    ],
    solve: (d, p) => {
      const jobs = d.map((dl, i) => [dl, p[i]]).sort((a, b) => b[1] - a[1]);
      const maxD = Math.max(...d);
      const slot = new Array(maxD + 1).fill(false);
      let cnt = 0, prof = 0;
      for (const [dl, pr] of jobs) {
        for (let t = Math.min(maxD, dl); t >= 1; t--) {
          if (!slot[t]) { slot[t] = true; cnt++; prof += pr; break; }
        }
      }
      return [cnt, prof];
    }
  },
  {
    sr: 359,
    description: 'Given arrival times `arr` and departure times `dep` of all trains at a station, find the minimum number of platforms required so no train waits (if `arr[i] <= dep[j]`, they overlap).',
    constraints: ['1 <= n <= 5 * 10^4'],
    hints: ['Sort `arr` and `dep` independently and sweep with two pointers tracking concurrent trains.'],
    executionSpec: { methodName: 'findPlatform', params: [{ name: 'arr', type: 'int[]' }, { name: 'dep', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[900, 940, 950, 1100, 1500, 1800], [910, 1200, 1120, 1130, 1900, 2000]],
      [[900, 1100, 1235], [1000, 1200, 1240]],
      [[1000, 935, 1100], [1200, 1240, 1130]],
      [[900], [1000]],
      [[900, 900, 900], [1000, 1000, 1000]],
      [[900, 910, 920], [905, 915, 925]],
      [[900, 910, 920], [910, 920, 930]],
      [[800, 810, 820, 830], [900, 900, 900, 900]],
      [[100, 200, 300], [150, 250, 350]],
      [[100, 120, 140], [200, 130, 160]],
      [[500, 600, 700, 800], [900, 750, 850, 950]]
    ],
    solve: (arr, dep) => {
      const a = [...arr].sort((x, y) => x - y), d = [...dep].sort((x, y) => x - y);
      let i = 0, j = 0, cur = 0, best = 0;
      while (i < a.length) {
        if (a[i] <= d[j]) { cur++; best = Math.max(best, cur); i++; }
        else { cur--; j++; }
      }
      return best;
    }
  },
  {
    sr: 360,
    description: 'Given `start` and `end` times of `n` meetings (1-indexed `1..n`), select the maximum set of non-overlapping meetings (`start > prevEnd`), and return their 1-based indices sorted in ascending order.',
    constraints: ['1 <= n <= 10^5'],
    hints: ['Sort `(end, idx, start)` ascending by `end` (then `idx`), greedily pick meetings with `start > lastEnd`, and sort picked indices.'],
    executionSpec: { methodName: 'maxMeetingsInOneRoom', params: [{ name: 'start', type: 'int[]' }, { name: 'end', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[1, 3, 0, 5, 8, 5], [2, 4, 6, 7, 9, 9]],
      [[10, 12, 20], [20, 25, 30]],
      [[1], [2]],
      [[1, 2, 3], [2, 3, 4]],
      [[5, 1, 3], [10, 2, 6]],
      [[1, 4, 6, 8], [3, 5, 7, 9]],
      [[1, 1, 1], [5, 2, 4]],
      [[0, 3, 6], [2, 5, 8]],
      [[2, 5, 1], [4, 7, 3]],
      [[10, 1, 4], [12, 3, 9]],
      [[1, 2, 4, 6], [3, 5, 7, 8]]
    ],
    solve: (st, en) => {
      const m = st.map((s, i) => [s, en[i], i + 1]).sort((a, b) => a[1] - b[1] || a[2] - b[2]);
      const res = [];
      let last = -Infinity;
      for (const [s, e, id] of m) {
        if (s > last) { res.push(id); last = e; }
      }
      return res.sort((a, b) => a - b);
    }
  },
  {
    sr: 361,
    description: 'Given CPU `tasks` and cooldown `n`, compute the minimum total intervals using the greedy idle-slot filling formula.',
    constraints: ['1 <= tasks.length <= 10^4', '0 <= n <= 100'],
    hints: ['Compute empty slots `(maxFreq - 1) * (n - (countMax - 1))` and fill with remaining tasks.'],
    executionSpec: { methodName: 'leastIntervalGreedy', params: [{ name: 'tasks', type: 'string[]' }, { name: 'n', type: 'int' }], returnType: 'int' },
    inputs: [
      [['A', 'A', 'A', 'B', 'B', 'B'], 2],
      [['A', 'C', 'A', 'B', 'D', 'B'], 1],
      [['A', 'A', 'A', 'B', 'B', 'B'], 3],
      [['A', 'A', 'A'], 0],
      [['A', 'A', 'A'], 2],
      [['A'], 4],
      [['A', 'B', 'C'], 2],
      [['A', 'A', 'B', 'B'], 2],
      [['A', 'A', 'A', 'A', 'B', 'C'], 2],
      [['X', 'X', 'Y', 'Z'], 1],
      [['A', 'A', 'B', 'C', 'D'], 2]
    ],
    solve: (tasks, n) => {
      const f = new Map(); let mx = 0;
      for (const t of tasks) { const c = (f.get(t) || 0) + 1; f.set(t, c); mx = Math.max(mx, c); }
      let mc = 0; for (const c of f.values()) if (c === mx) mc++;
      return Math.max(tasks.length, (mx - 1) * (n + 1) + mc);
    }
  },
  {
    sr: 362,
    description: 'Given an integer array `nums` where `nums[i]` represents your maximum jump length at index `i`, return `true` if you can reach the last index starting from index `0`.',
    constraints: ['1 <= nums.length <= 10^4', '0 <= nums[i] <= 10^5'],
    hints: ['Track `farthest` reachable index; if `i > farthest` at any index, return `false`.'],
    executionSpec: { methodName: 'canJump', params: [{ name: 'nums', type: 'int[]' }], returnType: 'bool' },
    inputs: [
      [[2, 3, 1, 1, 4]],
      [[3, 2, 1, 0, 4]],
      [[0]],
      [[0, 1]],
      [[2, 0, 0]],
      [[1, 1, 1, 1]],
      [[1, 0, 1, 0]],
      [[5, 0, 0, 0, 0, 0]],
      [[2, 5, 0, 0]],
      [[1, 2, 0, 1]],
      [[4, 0, 0, 0, 1]]
    ],
    solve: (nums) => {
      let far = 0;
      for (let i = 0; i < nums.length; i++) {
        if (i > far) return false;
        far = Math.max(far, i + nums[i]);
      }
      return true;
    }
  },
  {
    sr: 363,
    description: 'Given a string `s` containing `(`, `)`, and `*` (where `*` can be `(`, `)`, or empty), return `true` if `s` can represent a valid parentheses string.',
    constraints: ['1 <= s.length <= 100'],
    hints: ['Maintain `[lo, hi]` range of possible open parenthesis counts; clamp `lo = max(0, lo)` and fail if `hi < 0`.'],
    executionSpec: { methodName: 'checkValidString', params: [{ name: 's', type: 'string' }], returnType: 'bool' },
    inputs: [
      ['()'],
      ['(*)'],
      ['(*))'],
      ['('],
      ['*'],
      [')*'],
      ['((*)'],
      ['(*)))'],
      ['****'],
      ['(((*))'],
      ['*()*']
    ],
    solve: (s) => {
      let lo = 0, hi = 0;
      for (const c of s) {
        if (c === '(') { lo++; hi++; }
        else if (c === ')') { lo--; hi--; }
        else { lo--; hi++; }
        if (hi < 0) return false;
        lo = Math.max(0, lo);
      }
      return lo === 0;
    }
  },
  {
    sr: 364,
    description: 'There are `n` gas stations on a circular route with `gas[i]` fuel and `cost[i]` to reach station `(i+1)%n`. Return the unique starting station index to complete the circuit, or `-1` if impossible.',
    constraints: ['1 <= n <= 10^5'],
    hints: ['If total gas < total cost return `-1`. Otherwise reset start to `i + 1` whenever running tank drops below 0.'],
    executionSpec: { methodName: 'canCompleteCircuit', params: [{ name: 'gas', type: 'int[]' }, { name: 'cost', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 2, 3, 4, 5], [3, 4, 5, 1, 2]],
      [[2, 3, 4], [3, 4, 3]],
      [[5, 1, 2, 3, 4], [4, 4, 1, 5, 1]],
      [[2], [2]],
      [[1], [2]],
      [[3, 1, 1], [1, 2, 2]],
      [[4, 5, 2, 6, 5, 3], [3, 2, 7, 3, 2, 9]],
      [[1, 2, 3], [2, 2, 2]],
      [[5, 8, 2, 8], [6, 5, 6, 6]],
      [[2, 0, 1, 2, 3, 4, 0], [0, 1, 0, 0, 0, 0, 11]],
      [[1, 1, 1, 10], [3, 3, 3, 4]]
    ],
    solve: (gas, cost) => {
      let tot = 0, tank = 0, start = 0;
      for (let i = 0; i < gas.length; i++) {
        const diff = gas[i] - cost[i];
        tot += diff; tank += diff;
        if (tank < 0) { start = i + 1; tank = 0; }
      }
      return tot >= 0 ? start : -1;
    }
  },
  {
    sr: 365,
    description: 'Given a 0-indexed array `nums` of length `n` where `nums[i]` is max jump length from `i`, return the minimum number of jumps to reach `n - 1` (guaranteed reachable).',
    constraints: ['1 <= nums.length <= 10^4'],
    hints: ['Use greedy BFS levels: track `curEnd` and `farthest`; increment jumps whenever `i === curEnd`.'],
    executionSpec: { methodName: 'jump', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[2, 3, 1, 1, 4]],
      [[2, 3, 0, 1, 4]],
      [[0]],
      [[1, 2]],
      [[1, 1, 1, 1]],
      [[5, 1, 1, 1, 1]],
      [[2, 1, 1, 1]],
      [[1, 2, 3]],
      [[3, 4, 3, 2, 5, 4, 3]],
      [[4, 1, 1, 3, 1, 1, 1]],
      [[1, 3, 2]]
    ],
    solve: (nums) => {
      let jumps = 0, end = 0, far = 0;
      for (let i = 0; i < nums.length - 1; i++) {
        far = Math.max(far, i + nums[i]);
        if (i === end) { jumps++; end = far; }
      }
      return jumps;
    }
  },
  {
    sr: 366,
    description: 'Given an array `arr` of tower heights and integer `k`, modify every tower height by either `+k` or `-k` (must remain `>= 0`). Return the minimum possible difference between the tallest and shortest towers.',
    constraints: ['1 <= arr.length <= 10^5', '1 <= k <= 10^4'],
    hints: ['Sort `arr`; for each split `i`, test `minH = min(arr[0]+k, arr[i]-k)` (when `>= 0`) and `maxH = max(arr[n-1]-k, arr[i-1]+k)`.'],
    executionSpec: { methodName: 'getMinDiff', params: [{ name: 'arr', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 5, 8, 10], 2],
      [[3, 9, 12, 16, 20], 3],
      [[1, 10, 14, 14, 14, 15], 6],
      [[5], 3],
      [[2, 6, 3, 4, 7, 2, 10, 3, 2, 1], 5],
      [[1, 2, 3], 2],
      [[10, 10, 10], 5],
      [[4, 8, 12], 3],
      [[1, 15, 10], 6],
      [[7, 12, 20, 30], 5],
      [[2, 4, 8, 16], 3]
    ],
    solve: (arr, k) => {
      const a = [...arr].sort((x, y) => x - y), n = a.length;
      let ans = a[n - 1] - a[0];
      for (let i = 1; i < n; i++) {
        if (a[i] - k < 0) continue;
        const mn = Math.min(a[0] + k, a[i] - k);
        const mx = Math.max(a[n - 1] - k, a[i - 1] + k);
        ans = Math.min(ans, mx - mn);
      }
      return ans;
    }
  },
  {
    sr: 367,
    description: 'There are `n` children standing in a line with `ratings`. Give at least 1 candy to each child such that children with a higher rating get more candies than their neighbors. Return the minimum total candies.',
    constraints: ['1 <= ratings.length <= 2 * 10^4'],
    hints: ['Do a left-to-right pass enforcing `ratings[i] > ratings[i-1]`, then a right-to-left pass taking `max`.'],
    executionSpec: { methodName: 'candy', params: [{ name: 'ratings', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 0, 2]],
      [[1, 2, 2]],
      [[1]],
      [[1, 2, 3, 4]],
      [[4, 3, 2, 1]],
      [[1, 3, 2, 2, 1]],
      [[1, 2, 87, 87, 87, 2, 1]],
      [[5, 5, 5, 5]],
      [[1, 3, 4, 5, 2]],
      [[29, 51, 87, 87, 72, 12]],
      [[1, 6, 10, 8, 7, 3, 2]]
    ],
    solve: (r) => {
      const n = r.length, c = new Array(n).fill(1);
      for (let i = 1; i < n; i++) if (r[i] > r[i - 1]) c[i] = c[i - 1] + 1;
      for (let i = n - 2; i >= 0; i--) if (r[i] > r[i + 1]) c[i] = Math.max(c[i], c[i + 1] + 1);
      return c.reduce((a, b) => a + b, 0);
    }
  },
  {
    sr: 368,
    description: 'Given an array `freqs` of positive symbol frequencies, build a Huffman coding tree and return the minimum total encoded bit length (`sum(freq[i] * codeLength[i])`). For a single symbol, return `freqs[0]`.',
    constraints: ['1 <= freqs.length <= 10^4', '1 <= freqs[i] <= 10^5'],
    hints: ['Repeatedly merge the two smallest frequencies via a min-heap; the total cost is the sum of all merged internal node values.'],
    executionSpec: { methodName: 'huffmanTotalBits', params: [{ name: 'freqs', type: 'int[]' }], returnType: 'long' },
    inputs: [
      [[5, 9, 12, 13, 16, 45]],
      [[10, 20, 30]],
      [[1, 1, 1, 1]],
      [[7]],
      [[4, 5]],
      [[2, 3, 5, 7, 11]],
      [[10, 10, 10]],
      [[1, 2, 3, 4, 5]],
      [[50, 25, 15, 10]],
      [[3, 6, 9, 12]],
      [[1, 1, 2, 3, 5, 8]]
    ],
    solve: (freqs) => {
      if (freqs.length === 1) return freqs[0];
      const a = [...freqs];
      let cost = 0;
      while (a.length > 1) {
        a.sort((x, y) => x - y);
        const s = a.shift() + a.shift();
        cost += s;
        a.push(s);
      }
      return cost;
    }
  },
  {
    sr: 369,
    description: 'A garden of length `n` has `n + 1` taps at `0..n`. Tap `i` waters `[i - ranges[i], i + ranges[i]]`. Return the minimum number of taps to open to water `[0, n]`, or `-1` if impossible.',
    constraints: ['1 <= n <= 10^4', 'ranges.length == n + 1'],
    hints: ['Convert each tap to `[max(0, i - r), min(n, i + r)]` storing `maxReach[left]`, then run Jump Game II greedy coverage.'],
    executionSpec: { methodName: 'minTaps', params: [{ name: 'n', type: 'int' }, { name: 'ranges', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [5, [3, 4, 1, 1, 0, 0]],
      [3, [0, 0, 0, 0]],
      [7, [1, 2, 1, 0, 2, 1, 0, 1]],
      [8, [4, 0, 0, 0, 0, 0, 0, 0, 4]],
      [8, [4, 0, 0, 0, 4, 0, 0, 0, 4]],
      [1, [1, 0]],
      [1, [0, 0]],
      [4, [2, 0, 2, 0, 2]],
      [5, [0, 0, 3, 0, 0, 1]],
      [3, [1, 1, 1, 1]],
      [6, [2, 1, 1, 2, 1, 1, 2]]
    ],
    solve: (n, ranges) => {
      const mx = new Array(n + 1).fill(0);
      for (let i = 0; i <= n; i++) {
        const l = Math.max(0, i - ranges[i]), r = Math.min(n, i + ranges[i]);
        mx[l] = Math.max(mx[l], r);
      }
      let taps = 0, end = 0, far = 0;
      for (let i = 0; i < n; i++) {
        far = Math.max(far, mx[i]);
        if (i === end) {
          if (far <= i) return -1;
          taps++; end = far;
        }
      }
      return taps;
    }
  },
  {
    sr: 370,
    description: 'Given `courses` where `courses[i] = [duration, lastDay]`, starting on day 1 you can take one course at a time. Return the maximum number of courses you can take.',
    constraints: ['1 <= courses.length <= 10^4'],
    hints: ['Sort courses by `lastDay` ascending; maintain running `time` and a max-heap of taken durations, evicting the longest duration when `time > lastDay`.'],
    executionSpec: { methodName: 'scheduleCourse', params: [{ name: 'courses', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[100, 200], [200, 1300], [1000, 1250], [2000, 3200]]],
      [[[1, 2]]],
      [[[3, 2], [4, 3]]],
      [[[5, 5], [4, 6], [2, 6]]],
      [[[1, 2], [2, 3]]],
      [[[5, 15], [3, 19], [6, 7], [2, 10], [5, 16], [8, 14], [10, 11], [2, 19]]],
      [[[2, 5], [2, 19], [1, 8], [1, 3]]],
      [[[10, 10], [10, 10]]],
      [[[1, 1], [2, 2], [3, 3]]],
      [[[4, 4], [1, 4], [2, 5], [1, 5]]],
      [[[7, 17], [3, 12], [10, 20], [9, 10], [5, 20], [10, 19], [4, 18]]]
    ],
    solve: (courses) => {
      const a = [...courses].sort((x, y) => x[1] - y[1]);
      const h = []; let time = 0;
      for (const [d, last] of a) {
        if (time + d <= last) { time += d; h.push(d); }
        else if (h.length) {
          h.sort((x, y) => x - y);
          if (h[h.length - 1] > d) { time += d - h.pop(); h.push(d); }
        }
      }
      return h.length;
    }
  },

  // ═══ BACKTRACKING (sr 426..447) ═══
  {
    sr: 426,
    description: 'Given an array of positive/non-negative integers `arr` and an integer `k`, return `true` if there exists a non-empty subsequence of `arr` whose sum equals `k`.',
    constraints: ['1 <= arr.length <= 20', '1 <= k <= 10^4'],
    hints: ['Explore pick / not-pick recursion with pruning when sum exceeds `k` (or DP).'],
    executionSpec: { methodName: 'checkSubsequenceSum', params: [{ name: 'arr', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'bool' },
    inputs: [
      [[10, 1, 2, 7, 6, 1, 5], 8],
      [[2, 3, 5, 7, 9], 100],
      [[1, 2, 3], 6],
      [[5], 5],
      [[5], 3],
      [[1, 2, 3, 4], 5],
      [[3, 34, 4, 12, 5, 2], 9],
      [[3, 34, 4, 12, 5, 2], 30],
      [[1, 1, 1], 3],
      [[2, 4, 6], 5],
      [[7, 8, 9], 17]
    ],
    solve: (arr, k) => {
      const dfs = (i, s, picked) => {
        if (picked && s === k) return true;
        if (i === arr.length || s > k) return false;
        return dfs(i + 1, s + arr[i], true) || dfs(i + 1, s, picked);
      };
      return dfs(0, 0, false);
    }
  },
  {
    sr: 427,
    description: 'Given an array of positive integers `arr` and an integer `k`, count all non-empty subsequences whose sum equals `k`.',
    constraints: ['1 <= arr.length <= 20', '1 <= k <= 1000'],
    hints: ['Recurse on index `i`: count ways by including `arr[i]` and excluding `arr[i]`.'],
    executionSpec: { methodName: 'countSubsequenceSum', params: [{ name: 'arr', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[5, 2, 3, 10, 6, 8], 10],
      [[2, 5, 1, 4, 3], 10],
      [[1, 1, 1, 1], 2],
      [[1, 2, 3], 7],
      [[5], 5],
      [[1, 2, 3, 4, 5], 5],
      [[2, 2, 2], 4],
      [[3, 3, 3], 6],
      [[1, 2, 1], 2],
      [[4, 1, 2, 3], 6],
      [[10, 20, 30], 30]
    ],
    solve: (arr, k) => {
      const dfs = (i, s) => {
        if (s > k) return 0;
        if (i === arr.length) return s === k ? 1 : 0;
        return dfs(i + 1, s + arr[i]) + dfs(i + 1, s);
      };
      return dfs(0, 0);
    }
  },
  {
    sr: 428,
    description: 'Given an integer array `nums` of unique elements, return all possible subsets (the power set) without duplicate subsets.',
    constraints: ['1 <= nums.length <= 10', '-10 <= nums[i] <= 10'],
    hints: ['Backtrack by choosing whether to include `nums[i]` at each step and recording a copy of `path` at every node.'],
    executionSpec: { methodName: 'subsets', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int[][]', judgeMode: 'unordered_nested' },
    inputs: [
      [[1, 2, 3]],
      [[0]],
      [[1, 2]],
      [[5, 9]],
      [[-1, 0, 1]],
      [[4, 1, 2]],
      [[7]],
      [[1, 2, 3, 4]],
      [[10, 20]],
      [[-5, 5]],
      [[3, 6, 9]]
    ],
    solve: (nums) => {
      const res = [[]];
      for (const x of nums) {
        const len = res.length;
        for (let i = 0; i < len; i++) res.push([...res[i], x]);
      }
      return res;
    }
  },
  {
    sr: 429,
    description: 'Given an integer array `nums` that may contain duplicates, return all possible subsets (the power set) without duplicate subsets.',
    constraints: ['1 <= nums.length <= 10', '-10 <= nums[i] <= 10'],
    hints: ['Sort `nums` first; in backtracking loop, skip `i > start && nums[i] === nums[i - 1]`.'],
    executionSpec: { methodName: 'subsetsWithDup', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int[][]', judgeMode: 'unordered_nested' },
    inputs: [
      [[1, 2, 2]],
      [[0]],
      [[1, 1, 1]],
      [[4, 4, 4, 1, 4]],
      [[1, 2, 3]],
      [[2, 1, 2]],
      [[5, 5]],
      [[1, 1, 2, 2]],
      [[-1, -1, 0]],
      [[3, 3, 1]],
      [[7, 8, 7]]
    ],
    solve: (nums) => {
      const a = [...nums].sort((x, y) => x - y), res = [], path = [];
      const bt = (st) => {
        res.push([...path]);
        for (let i = st; i < a.length; i++) {
          if (i > st && a[i] === a[i - 1]) continue;
          path.push(a[i]); bt(i + 1); path.pop();
        }
      };
      bt(0);
      return res;
    }
  },
  {
    sr: 430,
    description: 'Given an array `arr` of integers, return a list of the sums of all `2^n` subsets in non-decreasing order.',
    constraints: ['1 <= arr.length <= 15'],
    hints: ['Backtrack accumulating `sum` on pick / not-pick, then sort the resulting `2^n` sums.'],
    executionSpec: { methodName: 'subsetSums', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int[]', judgeMode: 'unordered_array' },
    inputs: [
      [[2, 3]],
      [[5, 2, 1]],
      [[0]],
      [[1, 2, 3]],
      [[1, 1]],
      [[4]],
      [[1, 5, 11]],
      [[10, 20]],
      [[2, 4, 6]],
      [[3, 1, 4]],
      [[5, 5, 5]]
    ],
    solve: (arr) => {
      let sums = [0];
      for (const x of arr) sums = [...sums, ...sums.map(s => s + x)];
      return sums.sort((a, b) => a - b);
    }
  },
  {
    sr: 431,
    description: 'Given an array of distinct integers `candidates` and a `target`, return all unique combinations where chosen numbers sum to `target` (each number may be used unlimited times).',
    constraints: ['1 <= candidates.length <= 30', '2 <= candidates[i] <= 40', '1 <= target <= 40'],
    hints: ['Backtrack passing the current index `i` (not `i + 1`) when picking `candidates[i]` so reuse is allowed without duplicate permutations.'],
    executionSpec: { methodName: 'combinationSum', params: [{ name: 'candidates', type: 'int[]' }, { name: 'target', type: 'int' }], returnType: 'int[][]', judgeMode: 'unordered_nested' },
    inputs: [
      [[2, 3, 6, 7], 7],
      [[2, 3, 5], 8],
      [[2], 1],
      [[1], 1],
      [[1], 2],
      [[3, 5, 8], 11],
      [[2, 4, 6], 6],
      [[7, 3, 2], 18],
      [[4, 5], 9],
      [[2, 7, 6, 3], 7],
      [[5, 10], 15]
    ],
    solve: (cands, target) => {
      const a = [...cands].sort((x, y) => x - y), res = [], path = [];
      const bt = (st, rem) => {
        if (rem === 0) { res.push([...path]); return; }
        for (let i = st; i < a.length && a[i] <= rem; i++) {
          path.push(a[i]); bt(i, rem - a[i]); path.pop();
        }
      };
      bt(0, target);
      return res;
    }
  },
  {
    sr: 432,
    description: 'Given `candidates` (may contain duplicates) and `target`, find all unique combinations where each number may only be used once.',
    constraints: ['1 <= candidates.length <= 100', '1 <= candidates[i] <= 50', '1 <= target <= 30'],
    hints: ['Sort `candidates`; skip `i > start && candidates[i] === candidates[i - 1]` and pass `i + 1` on recursion.'],
    executionSpec: { methodName: 'combinationSum2', params: [{ name: 'candidates', type: 'int[]' }, { name: 'target', type: 'int' }], returnType: 'int[][]', judgeMode: 'unordered_nested' },
    inputs: [
      [[10, 1, 2, 7, 6, 1, 5], 8],
      [[2, 5, 2, 1, 2], 5],
      [[1, 1, 1], 2],
      [[1], 2],
      [[3, 1, 3, 5, 1, 1], 8],
      [[4, 4, 2, 1, 4, 2, 2, 1, 3], 6],
      [[1, 2, 3], 6],
      [[5, 5, 5], 10],
      [[2, 3, 5], 8],
      [[1, 1, 2, 5], 7],
      [[2, 2, 2], 4]
    ],
    solve: (cands, target) => {
      const a = [...cands].sort((x, y) => x - y), res = [], path = [];
      const bt = (st, rem) => {
        if (rem === 0) { res.push([...path]); return; }
        for (let i = st; i < a.length && a[i] <= rem; i++) {
          if (i > st && a[i] === a[i - 1]) continue;
          path.push(a[i]); bt(i + 1, rem - a[i]); path.pop();
        }
      };
      bt(0, target);
      return res;
    }
  },
  {
    sr: 433,
    description: 'Find all valid combinations of `k` distinct numbers from `1..9` that sum up to `n`. Each number is used at most once.',
    constraints: ['2 <= k <= 9', '1 <= n <= 60'],
    hints: ['Backtrack with `startDigit = 1..9`, tracking remaining count `k` and remaining sum `n`.'],
    executionSpec: { methodName: 'combinationSum3', params: [{ name: 'k', type: 'int' }, { name: 'n', type: 'int' }], returnType: 'int[][]', judgeMode: 'unordered_nested' },
    inputs: [
      [3, 7],
      [3, 9],
      [4, 1],
      [2, 18],
      [2, 5],
      [3, 15],
      [4, 10],
      [9, 45],
      [2, 17],
      [3, 6],
      [4, 20]
    ],
    solve: (k, n) => {
      const res = [], path = [];
      const bt = (d, rem) => {
        if (path.length === k) { if (rem === 0) res.push([...path]); return; }
        for (let x = d; x <= 9 && x <= rem; x++) {
          path.push(x); bt(x + 1, rem - x); path.pop();
        }
      };
      bt(1, n);
      return res;
    }
  },
  {
    sr: 434,
    description: 'Given an integer `n`, return all `n`-digit non-negative integers (in ascending order) whose digits are strictly increasing (`d0 < d1 < ...`). Note: for `n == 1`, include `0..9`.',
    constraints: ['1 <= n <= 9'],
    hints: ['For `n == 1`, return `[0..9]`. For `n >= 2`, generate strictly increasing digit sequences starting from `1..9`.'],
    executionSpec: { methodName: 'increasingNumbers', params: [{ name: 'n', type: 'int' }], returnType: 'int[]' },
    inputs: [[1], [2], [3], [4], [5], [6], [7], [8], [9], [2], [1]],
    solve: (n) => {
      if (n === 1) return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
      const res = [];
      const bt = (start, cur, len) => {
        if (len === n) { res.push(cur); return; }
        for (let d = start; d <= 9; d++) bt(d + 1, cur * 10 + d, len + 1);
      };
      bt(1, 0, 0);
      return res;
    }
  },
  {
    sr: 435,
    description: 'Given a collection of numbers `nums` that might contain duplicates, return all possible unique permutations in any order.',
    constraints: ['1 <= nums.length <= 8', '-10 <= nums[i] <= 10'],
    hints: ['Sort `nums`; skip `i > 0 && nums[i] === nums[i - 1] && !used[i - 1]` to prevent duplicate permutations.'],
    executionSpec: { methodName: 'permuteUnique', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int[][]', judgeMode: 'unordered_outer' },
    inputs: [
      [[1, 1, 2]],
      [[1, 2, 3]],
      [[1]],
      [[1, 1]],
      [[2, 2, 1, 1]],
      [[0, 1, 0]],
      [[3, 3, 0, 3]],
      [[-1, 2, -1]],
      [[1, 2, 2]],
      [[5, 4]],
      [[1, 1, 1]]
    ],
    solve: (nums) => {
      const a = [...nums].sort((x, y) => x - y), res = [], path = [], used = new Array(a.length).fill(false);
      const bt = () => {
        if (path.length === a.length) { res.push([...path]); return; }
        for (let i = 0; i < a.length; i++) {
          if (used[i] || (i > 0 && a[i] === a[i - 1] && !used[i - 1])) continue;
          used[i] = true; path.push(a[i]); bt(); path.pop(); used[i] = false;
        }
      };
      bt();
      return res;
    }
  },
  {
    sr: 436,
    description: 'Given a string `digits` containing digits from `2-9` inclusive, return all possible letter combinations that the number could represent (phone keypad mapping).',
    constraints: ['0 <= digits.length <= 4'],
    hints: ['Map each digit `2..9` to its letters and backtrack over indices `0..digits.length - 1`.'],
    executionSpec: { methodName: 'letterCombinations', params: [{ name: 'digits', type: 'string' }], returnType: 'list_str', judgeMode: 'unordered_array' },
    inputs: [
      ['23'],
      [''],
      ['2'],
      ['7'],
      ['9'],
      ['79'],
      ['234'],
      ['45'],
      ['8'],
      ['22'],
      ['56']
    ],
    solve: (digits) => {
      if (!digits) return [];
      const mp = { 2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl', 6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz' };
      const res = [];
      const bt = (i, cur) => {
        if (i === digits.length) { res.push(cur); return; }
        for (const c of mp[digits[i]]) bt(i + 1, cur + c);
      };
      bt(0, '');
      return res;
    }
  },
  {
    sr: 437,
    description: 'Given `n` pairs of parentheses, write a function to generate all combinations of well-formed parentheses.',
    constraints: ['1 <= n <= 8'],
    hints: ['Add `(` while `open < n`, and add `)` while `close < open`.'],
    executionSpec: { methodName: 'generateParenthesis', params: [{ name: 'n', type: 'int' }], returnType: 'list_str', judgeMode: 'unordered_array' },
    inputs: [[3], [1], [2], [4], [5], [1], [2], [3], [4], [2], [3]],
    solve: (n) => {
      const res = [];
      const bt = (s, o, c) => {
        if (s.length === 2 * n) { res.push(s); return; }
        if (o < n) bt(s + '(', o + 1, c);
        if (c < o) bt(s + ')', o, c + 1);
      };
      bt('', 0, 0);
      return res;
    }
  },
  {
    sr: 438,
    description: 'Given a string `s`, partition `s` such that every substring of the partition is a palindrome. Return all possible palindrome partitioning of `s`.',
    constraints: ['1 <= s.length <= 16', 'Lowercase English letters'],
    hints: ['At index `start`, try every end `end >= start` where `s[start..end]` is a palindrome and recurse on `end + 1`.'],
    executionSpec: { methodName: 'partition', params: [{ name: 's', type: 'string' }], returnType: 'list_str_arr', judgeMode: 'unordered_outer' },
    inputs: [
      ['aab'],
      ['a'],
      ['aa'],
      ['aba'],
      ['abba'],
      ['abc'],
      ['efe'],
      ['cdd'],
      ['bb'],
      ['racecar'],
      ['aabb']
    ],
    solve: (s) => {
      const res = [], path = [];
      const isP = (l, r) => { while (l < r) if (s[l++] !== s[r--]) return false; return true; };
      const bt = (st) => {
        if (st === s.length) { res.push([...path]); return; }
        for (let e = st; e < s.length; e++) {
          if (isP(st, e)) { path.push(s.slice(st, e + 1)); bt(e + 1); path.pop(); }
        }
      };
      bt(0);
      return res;
    }
  },
  {
    sr: 439,
    description: 'Given a string `s` and a dictionary of strings `wordDict`, return `true` if `s` can be segmented into a space-separated sequence of one or more dictionary words.',
    constraints: ['1 <= s.length <= 300', '1 <= wordDict.length <= 1000'],
    hints: ['Use memoized recursion or bottom-up DP where `dp[i]` is true if `s[0..i-1]` can be segmented.'],
    executionSpec: { methodName: 'wordBreak', params: [{ name: 's', type: 'string' }, { name: 'wordDict', type: 'string[]' }], returnType: 'bool' },
    inputs: [
      ['leetcode', ['leet', 'code']],
      ['applepenapple', ['apple', 'pen']],
      ['catsandog', ['cats', 'dog', 'sand', 'and', 'cat']],
      ['a', ['a']],
      ['ab', ['a', 'b']],
      ['cars', ['car', 'ca', 'rs']],
      ['aaaaaaa', ['aaaa', 'aaa']],
      ['bb', ['a', 'b', 'bbb', 'bbbb']],
      ['abcd', ['a', 'abc', 'b', 'cd']],
      ['goalspecial', ['go', 'goal', 'goals', 'special']],
      ['aaaaaab', ['a', 'aa', 'aaa']]
    ],
    solve: (s, dict) => {
      const set = new Set(dict), dp = new Array(s.length + 1).fill(false);
      dp[0] = true;
      for (let i = 1; i <= s.length; i++) {
        for (let j = 0; j < i; j++) {
          if (dp[j] && set.has(s.slice(j, i))) { dp[i] = true; break; }
        }
      }
      return dp[s.length];
    }
  },
  {
    sr: 440,
    description: 'Given a string `s` containing parentheses and letters, remove the minimum number of invalid parentheses to make the input string valid. Return all possible unique valid results.',
    constraints: ['1 <= s.length <= 25', 's contains at most 20 parentheses'],
    hints: ['Use BFS level by level (guaranteeing minimum removals) or backtracking tracking `remLeft` and `remRight`.'],
    executionSpec: { methodName: 'removeInvalidParentheses', params: [{ name: 's', type: 'string' }], returnType: 'list_str', judgeMode: 'unordered_array' },
    inputs: [
      ['()())()'],
      ['(a)())()'],
      [')('],
      ['('],
      [')'],
      ['abc'],
      ['((()'],
      ['()()'],
      ['(r(()()('],
      ['x('],
      ['())(()']
    ],
    solve: (s) => {
      const valid = (str) => {
        let c = 0;
        for (const ch of str) { if (ch === '(') c++; else if (ch === ')') { if (--c < 0) return false; } }
        return c === 0;
      };
      let q = [s];
      const vis = new Set([s]), res = [];
      let found = false;
      while (q.length && !found) {
        const nxt = [];
        for (const cur of q) {
          if (valid(cur)) { res.push(cur); found = true; }
          if (found) continue;
          for (let i = 0; i < cur.length; i++) {
            if (cur[i] !== '(' && cur[i] !== ')') continue;
            const ns = cur.slice(0, i) + cur.slice(i + 1);
            if (!vis.has(ns)) { vis.add(ns); nxt.push(ns); }
          }
        }
        q = nxt;
      }
      return res;
    }
  },
  {
    sr: 441,
    description: 'Given a string `num` of digits and an integer `target`, return all possibilities to insert binary operators `+`, `-`, or `*` between the digits so the resultant expression evaluates to `target` (no leading zeros in operands).',
    constraints: ['1 <= num.length <= 10', '-2^31 <= target <= 2^31 - 1'],
    hints: ['Backtrack carrying `evalVal` and `prevTerm` so multiplication `*` can undo `prevTerm` and multiply cleanly.'],
    executionSpec: { methodName: 'addOperators', params: [{ name: 'num', type: 'string' }, { name: 'target', type: 'int' }], returnType: 'list_str', judgeMode: 'unordered_array' },
    inputs: [
      ['123', 6],
      ['232', 8],
      ['3456237490', 9191],
      ['105', 5],
      ['00', 0],
      ['12', 3],
      ['123', 24],
      ['9', 9],
      ['1234', 10],
      ['100', 10],
      ['222', 6]
    ],
    solve: (num, target) => {
      const res = [];
      const bt = (idx, path, val, prev) => {
        if (idx === num.length) { if (val === target) res.push(path); return; }
        for (let i = idx; i < num.length; i++) {
          if (i > idx && num[idx] === '0') break;
          const sub = num.slice(idx, i + 1), cur = Number(sub);
          if (idx === 0) bt(i + 1, sub, cur, cur);
          else {
            bt(i + 1, `${path}+${sub}`, val + cur, cur);
            bt(i + 1, `${path}-${sub}`, val - cur, -cur);
            bt(i + 1, `${path}*${sub}`, val - prev + prev * cur, prev * cur);
          }
        }
      };
      bt(0, '', 0, 0);
      return res;
    }
  },
  {
    sr: 442,
    description: 'Given an `n x n` binary grid `maze` (`1` = open, `0` = blocked), find all paths from `(0, 0)` to `(n-1, n-1)` moving `D`, `L`, `R`, `U` without revisiting cells in a path. Return paths sorted lexicographically.',
    constraints: ['1 <= n <= 5', 'maze[i][j] is 0 or 1'],
    hints: ['Backtrack in `D, L, R, U` order marking visited cells temporarily to avoid cycles.'],
    executionSpec: { methodName: 'ratInMaze', params: [{ name: 'maze', type: 'int[][]' }], returnType: 'list_str', judgeMode: 'unordered_array' },
    inputs: [
      [[[1, 0, 0, 0], [1, 1, 0, 1], [1, 1, 0, 0], [0, 1, 1, 1]]],
      [[[1, 0], [1, 0]]],
      [[[1, 1], [1, 1]]],
      [[[0, 1], [1, 1]]],
      [[[1]]],
      [[[0]]],
      [[[1, 1, 1], [1, 0, 1], [1, 1, 1]]],
      [[[1, 0, 0], [1, 1, 0], [0, 1, 1]]],
      [[[1, 1, 0], [0, 1, 0], [0, 1, 1]]],
      [[[1, 1], [0, 1]]],
      [[[1, 0], [0, 1]]]
    ],
    solve: (m) => {
      const n = m.length, res = [];
      if (!m[0][0] || !m[n - 1][n - 1]) return res;
      const vis = Array.from({ length: n }, () => new Array(n).fill(false));
      const dirs = [[1, 0, 'D'], [0, -1, 'L'], [0, 1, 'R'], [-1, 0, 'U']];
      const bt = (r, c, path) => {
        if (r === n - 1 && c === n - 1) { res.push(path); return; }
        vis[r][c] = true;
        for (const [dr, dc, ch] of dirs) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < n && nc >= 0 && nc < n && m[nr][nc] === 1 && !vis[nr][nc]) bt(nr, nc, path + ch);
        }
        vis[r][c] = false;
      };
      bt(0, 0, '');
      return res;
    }
  },
  {
    sr: 443,
    description: 'Given an `m x n` grid of characters `board` and a string `word`, return `true` if `word` exists in the grid via horizontally or vertically neighboring cells without reusing any cell.',
    constraints: ['1 <= m, n <= 6', '1 <= word.length <= 15'],
    hints: ['Start DFS from every cell matching `word[0]`, temporarily marking visited cells in-place.'],
    executionSpec: { methodName: 'exist', params: [{ name: 'board', type: 'char[][]' }, { name: 'word', type: 'string' }], returnType: 'bool' },
    inputs: [
      [[['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']], 'ABCCED'],
      [[['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']], 'SEE'],
      [[['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']], 'ABCB'],
      [[['a']], 'a'],
      [[['a']], 'b'],
      [[['a', 'b'], ['c', 'd']], 'acdb'],
      [[['A', 'B'], ['C', 'D']], 'ABDC'],
      [[['C', 'A', 'A'], ['A', 'A', 'A'], ['B', 'C', 'D']], 'AAB'],
      [[['a', 'a']], 'aaa'],
      [[['A', 'B', 'C'], ['D', 'E', 'F']], 'ABE'],
      [[['A', 'B', 'C'], ['D', 'E', 'F']], 'AEF']
    ],
    solve: (b, word) => {
      const m = b.length, n = b[0].length;
      const g = b.map(r => [...r]);
      const dfs = (r, c, k) => {
        if (k === word.length) return true;
        if (r < 0 || r >= m || c < 0 || c >= n || g[r][c] !== word[k]) return false;
        const tmp = g[r][c]; g[r][c] = '#';
        const ok = dfs(r + 1, c, k + 1) || dfs(r - 1, c, k + 1) || dfs(r, c + 1, k + 1) || dfs(r, c - 1, k + 1);
        g[r][c] = tmp;
        return ok;
      };
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (dfs(i, j, 0)) return true;
      return false;
    }
  },
  {
    sr: 444,
    description: 'Given an undirected graph with `n` vertices (`0..n-1`), an `edges` list, and an integer `m`, return `true` if the graph can be colored with at most `m` colors such that no two adjacent vertices share the same color.',
    constraints: ['1 <= n <= 20', '1 <= m <= n'],
    hints: ['Assign colors `1..m` to vertex `0..n-1` via backtracking, checking neighbor color conflicts before recursing.'],
    executionSpec: { methodName: 'graphColoring', params: [{ name: 'n', type: 'int' }, { name: 'edges', type: 'int[][]' }, { name: 'm', type: 'int' }], returnType: 'bool' },
    inputs: [
      [4, [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]], 3],
      [3, [[0, 1], [1, 2], [0, 2]], 2],
      [3, [[0, 1], [1, 2], [0, 2]], 3],
      [4, [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], 3],
      [4, [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], 4],
      [2, [[0, 1]], 1],
      [2, [[0, 1]], 2],
      [1, [], 1],
      [4, [[0, 1], [1, 2], [2, 3], [3, 0]], 2],
      [5, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]], 2],
      [5, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]], 3]
    ],
    solve: (n, edges, m) => {
      const adj = Array.from({ length: n }, () => []);
      for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
      const col = new Array(n).fill(0);
      const ok = (u, c) => adj[u].every(v => col[v] !== c);
      const bt = (u) => {
        if (u === n) return true;
        for (let c = 1; c <= m; c++) {
          if (ok(u, c)) { col[u] = c; if (bt(u + 1)) return true; col[u] = 0; }
        }
        return false;
      };
      return bt(0);
    }
  },
  {
    sr: 445,
    description: 'The n-queens puzzle is placing `n` queens on an `n x n` chessboard such that no two queens attack each other. Return all distinct solutions (`Q` for queen, `.` for empty).',
    constraints: ['1 <= n <= 9'],
    hints: ['Backtrack row by row using boolean arrays/sets for occupied columns, main diagonals `(r - c)`, and anti-diagonals `(r + c)`.'],
    executionSpec: { methodName: 'solveNQueens', params: [{ name: 'n', type: 'int' }], returnType: 'list_str_arr', judgeMode: 'unordered_outer' },
    inputs: [[4], [1], [2], [3], [5], [6], [1], [2], [3], [4], [5]],
    solve: (n) => {
      const res = [], cols = new Set(), d1 = new Set(), d2 = new Set();
      const board = Array.from({ length: n }, () => new Array(n).fill('.'));
      const bt = (r) => {
        if (r === n) { res.push(board.map(row => row.join(''))); return; }
        for (let c = 0; c < n; c++) {
          if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;
          cols.add(c); d1.add(r - c); d2.add(r + c); board[r][c] = 'Q';
          bt(r + 1);
          board[r][c] = '.'; cols.delete(c); d1.delete(r - c); d2.delete(r + c);
        }
      };
      bt(0);
      return res;
    }
  },
  {
    sr: 446,
    description: 'Given an integer `n`, return the total number of distinct solutions to the `n`-queens puzzle.',
    constraints: ['1 <= n <= 9'],
    hints: ['Count valid placements row by row tracking occupied columns and diagonals.'],
    executionSpec: { methodName: 'totalNQueens', params: [{ name: 'n', type: 'int' }], returnType: 'int' },
    inputs: [[1], [2], [3], [4], [5], [6], [7], [8], [9], [4], [5]],
    solve: (n) => {
      let cnt = 0;
      const cols = new Set(), d1 = new Set(), d2 = new Set();
      const bt = (r) => {
        if (r === n) { cnt++; return; }
        for (let c = 0; c < n; c++) {
          if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;
          cols.add(c); d1.add(r - c); d2.add(r + c);
          bt(r + 1);
          cols.delete(c); d1.delete(r - c); d2.delete(r + c);
        }
      };
      bt(0);
      return cnt;
    }
  },
  {
    sr: 447,
    description: 'Write a program to solve a Sudoku puzzle by filling the empty cells (`.`) in the `9 x 9` `board` in-place.',
    constraints: ['board.length == 9', 'board[i].length == 9', 'Guaranteed unique solution'],
    hints: ['Track used digits in each row, column, and `3x3` box, and backtrack on empty cells.'],
    executionSpec: { mode: 'in_place', methodName: 'solveSudoku', params: [{ name: 'board', type: 'char[][]' }], returnType: 'void' },
    inputs: [
      [[['5','3','.','.','7','.','.','.','.'],['6','.','.','1','9','5','.','.','.'],['.','9','8','.','.','.','.','6','.'],['8','.','.','.','6','.','.','.','3'],['4','.','.','8','.','3','.','.','1'],['7','.','.','.','2','.','.','.','6'],['.','6','.','.','.','.','2','8','.'],['.','.','.','4','1','9','.','.','5'],['.','.','.','.','8','.','.','7','9']]],
      [[['.','.','9','7','4','8','.','.','.'],['7','.','.','.','.','.','.','.','.'],['.','2','.','1','.','9','.','.','.'],['.','.','7','.','.','.','2','4','.'],['.','6','4','.','1','.','5','9','.'],['.','9','8','.','.','.','3','.','.'],['.','.','.','8','.','3','.','2','.'],['.','.','.','.','.','.','.','.','6'],['.','.','.','2','7','5','9','.','.']]],
      [[['1','.','.','4','8','9','.','.','6'],['7','3','.','.','.','.','.','4','.'],['.','.','.','.','.','1','2','9','5'],['.','.','7','1','2','.','6','.','.'],['5','.','.','7','.','3','.','.','8'],['.','.','6','.','9','5','7','.','.'],['9','1','4','6','.','.','.','.','.'],['.','2','.','.','.','.','.','3','7'],['8','.','.','5','1','2','.','.','4']]],
      [[['.','2','.','6','.','8','.','.','.'],['5','8','.','.','.','9','7','.','.'],['.','.','.','.','4','.','.','.','.'],['3','7','.','.','.','.','5','.','.'],['6','.','.','.','.','.','.','.','4'],['.','.','8','.','.','.','.','1','3'],['.','.','.','.','2','.','.','.','.'],['.','.','9','8','.','.','.','3','6'],['.','.','.','3','.','6','.','9','.']]],
      [[['8','.','.','.','.','.','.','.','.'],['.','.','3','6','.','.','.','.','.'],['.','7','.','.','9','.','2','.','.'],['.','5','.','.','.','7','.','.','.'],['.','.','.','.','4','5','7','.','.'],['.','.','.','1','.','.','.','3','.'],['.','.','1','.','.','.','.','6','8'],['.','.','8','5','.','.','.','1','.'],['.','9','.','.','.','.','4','.','.']]],
      [[['.','.','.','2','6','.','7','.','1'],['6','8','.','.','7','.','.','9','.'],['1','9','.','.','.','4','5','.','.'],['8','2','.','1','.','.','.','4','.'],['.','.','4','6','.','2','9','.','.'],['.','5','.','.','.','3','.','2','8'],['.','.','9','3','.','.','.','7','4'],['.','4','.','.','5','.','.','3','6'],['7','.','3','.','1','8','.','.','.']]],
      [[['.','.','.','.','.','.','6','8','.'],['.','.','.','.','7','3','.','.','9'],['3','.','9','.','.','.','.','4','5'],['4','9','.','.','.','.','.','.','.'],['8','.','3','.','5','.','9','.','2'],['.','.','.','.','.','.','.','3','6'],['9','6','.','.','.','.','3','.','8'],['7','.','.','6','8','.','.','.','.'],['.','2','8','.','.','.','.','.','.']]],
      [[['2','.','.','3','.','.','.','.','.'],['8','.','4','.','6','2','.','.','3'],['.','1','3','8','.','.','2','.','.'],['.','.','.','.','2','.','3','9','.'],['5','.','7','.','.','.','6','2','1'],['.','3','2','.','.','6','.','.','.'],['.','2','.','.','.','9','1','4','.'],['6','.','1','2','5','.','8','.','9'],['.','.','.','.','.','1','.','.','2']]],
      [[['.','6','.','1','.','4','.','5','.'],['.','.','8','3','.','5','6','.','.'],['2','.','.','.','.','.','.','.','1'],['8','.','.','4','.','7','.','.','6'],['.','.','6','.','.','.','3','.','.'],['7','.','.','9','.','1','.','.','4'],['5','.','.','.','.','.','.','.','2'],['.','.','7','2','.','6','9','.','.'],['.','4','.','5','.','8','.','7','.']]],
      [[['.','.','3','.','2','.','6','.','.'],['9','.','.','3','.','5','.','.','1'],['.','.','1','8','.','6','4','.','.'],['.','.','8','1','.','2','9','.','.'],['7','.','.','.','.','.','.','.','8'],['.','.','6','7','.','8','2','.','.'],['.','.','2','6','.','9','5','.','.'],['8','.','.','2','.','3','.','.','9'],['.','.','5','.','1','.','3','.','.']]],
      [[['4','.','.','.','.','.','8','.','5'],['.','3','.','.','.','.','.','.','.'],['.','.','.','7','.','.','.','.','.'],['.','2','.','.','.','.','.','6','.'],['.','.','.','.','8','.','4','.','.'],['.','.','.','.','1','.','.','.','.'],['.','.','.','6','.','3','.','7','.'],['5','.','.','2','.','.','.','.','.'],['1','.','4','.','.','.','.','.','.']]]
    ],
    solve: (b) => {
      const ok = (r, c, ch) => {
        const br = Math.floor(r / 3) * 3, bc = Math.floor(c / 3) * 3;
        for (let i = 0; i < 9; i++) {
          if (b[r][i] === ch || b[i][c] === ch || b[br + Math.floor(i / 3)][bc + (i % 3)] === ch) return false;
        }
        return true;
      };
      const bt = () => {
        for (let r = 0; r < 9; r++) {
          for (let c = 0; c < 9; c++) {
            if (b[r][c] === '.') {
              for (let d = 1; d <= 9; d++) {
                const ch = String(d);
                if (ok(r, c, ch)) { b[r][c] = ch; if (bt()) return true; b[r][c] = '.'; }
              }
              return false;
            }
          }
        }
        return true;
      };
      bt();
    }
  }
];
