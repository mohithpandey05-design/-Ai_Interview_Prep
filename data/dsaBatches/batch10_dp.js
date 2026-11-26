/**
 * Batch 10 (sr 448..502): Dynamic Programming (1D, Grids, Knapsack, LCS/Edit, Stocks, LIS, Partition)
 * Each problem includes >= 11 verified test cases and a reference solver.
 */

module.exports = [
  {
    sr: 448,
    description: 'Given an integer `n`, return the `n`-th Fibonacci number (`F(0) = 0`, `F(1) = 1`, `F(n) = F(n - 1) + F(n - 2)`).',
    constraints: ['0 <= n <= 40'],
    hints: ['Use iterative DP with two state variables `a = 0, b = 1`.'],
    executionSpec: { methodName: 'fib', params: [{ name: 'n', type: 'int' }], returnType: 'int' },
    inputs: [[0], [1], [2], [3], [4], [5], [6], [10], [15], [20], [30]],
    solve: (n) => {
      if (n <= 1) return n;
      let a = 0, b = 1;
      for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
      return b;
    }
  },
  {
    sr: 449,
    description: 'You are climbing a staircase of `n` steps. Each time you can climb `1` or `2` steps. Return the number of distinct ways to reach the top.',
    constraints: ['1 <= n <= 45'],
    hints: ['`ways[i] = ways[i - 1] + ways[i - 2]`.'],
    executionSpec: { methodName: 'climbStairs', params: [{ name: 'n', type: 'int' }], returnType: 'int' },
    inputs: [[1], [2], [3], [4], [5], [6], [7], [10], [15], [20], [35]],
    solve: (n) => {
      let a = 1, b = 1;
      for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
      return b;
    }
  },
  {
    sr: 450,
    description: 'Given an integer array `cost` where `cost[i]` is the cost of the `i`-th step, you can climb `1` or `2` steps after paying `cost[i]` starting from index `0` or `1`. Return the minimum cost to reach past the last step.',
    constraints: ['2 <= cost.length <= 1000', '0 <= cost[i] <= 999'],
    hints: ['`dp[i] = cost[i] + min(dp[i - 1], dp[i - 2])`, answer is `min(dp[n - 1], dp[n - 2])`.'],
    executionSpec: { methodName: 'minCostClimbingStairs', params: [{ name: 'cost', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[10, 15, 20]],
      [[1, 100, 1, 1, 1, 100, 1, 1, 100, 1]],
      [[0, 0]],
      [[5, 10]],
      [[1, 2, 3, 4]],
      [[10, 1, 10, 1, 10]],
      [[3, 4, 1, 2]],
      [[100, 1]],
      [[2, 2, 2, 2]],
      [[5, 2, 8, 1, 6]],
      [[1, 1, 1, 1, 1]]
    ],
    solve: (cost) => {
      let a = cost[0], b = cost[1];
      for (let i = 2; i < cost.length; i++) [a, b] = [b, cost[i] + Math.min(a, b)];
      return Math.min(a, b);
    }
  },
  {
    sr: 451,
    description: 'A frog starts at stone `0` and wants to reach stone `n - 1` with heights `heights`. From stone `i`, it can jump to `i + 1` or `i + 2` incurring energy `|heights[j] - heights[i]|`. Return the minimum total energy.',
    constraints: ['1 <= heights.length <= 10^5'],
    hints: ['`dp[i] = min(dp[i-1] + |h[i]-h[i-1]|, dp[i-2] + |h[i]-h[i-2]|)`.'],
    executionSpec: { methodName: 'frogJump', params: [{ name: 'heights', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[10, 20, 30, 10]],
      [[10, 50, 10]],
      [[30, 10, 60, 10, 60, 50]],
      [[5]],
      [[5, 10]],
      [[1, 2, 3, 4, 5]],
      [[10, 10, 10, 10]],
      [[20, 30, 40, 20]],
      [[7, 4, 4, 2, 6, 6, 3, 4]],
      [[100, 1, 100, 1, 100]],
      [[4, 8, 3, 10, 4, 4]]
    ],
    solve: (h) => {
      const n = h.length;
      if (n <= 1) return 0;
      let a = 0, b = Math.abs(h[1] - h[0]);
      for (let i = 2; i < n; i++) {
        const c = Math.min(b + Math.abs(h[i] - h[i - 1]), a + Math.abs(h[i] - h[i - 2]));
        a = b; b = c;
      }
      return b;
    }
  },
  {
    sr: 452,
    description: 'A frog starts at stone `0` and can jump up to `k` stones ahead (`i + 1 .. i + k`) with cost `|heights[j] - heights[i]|`. Return the minimum total energy to reach stone `n - 1`.',
    constraints: ['1 <= heights.length <= 10^4', '1 <= k <= 100'],
    hints: ['For each `i`, transition from `j = max(0, i - k) .. i - 1`.'],
    executionSpec: { methodName: 'frogJumpK', params: [{ name: 'heights', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[10, 30, 40, 50, 20], 3],
      [[10, 20, 10], 1],
      [[10, 10], 100],
      [[40, 10, 20, 70, 80, 10, 20, 70, 80, 60], 4],
      [[5], 2],
      [[1, 100, 1, 100, 1], 2],
      [[1, 100, 1, 100, 1], 4],
      [[10, 20, 30, 40], 2],
      [[5, 2, 9, 1, 7], 3],
      [[100, 50, 10], 2],
      [[3, 3, 3, 3], 2]
    ],
    solve: (h, k) => {
      const n = h.length, dp = new Array(n).fill(Infinity);
      dp[0] = 0;
      for (let i = 1; i < n; i++) {
        for (let j = Math.max(0, i - k); j < i; j++) {
          dp[i] = Math.min(dp[i], dp[j] + Math.abs(h[i] - h[j]));
        }
      }
      return dp[n - 1];
    }
  },
  {
    sr: 453,
    description: 'Given an integer array `nums` representing the amount of money of each house along a street, return the maximum amount you can rob without robbing two adjacent houses.',
    constraints: ['1 <= nums.length <= 100', '0 <= nums[i] <= 400'],
    hints: ['`dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])`.'],
    executionSpec: { methodName: 'rob', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 2, 3, 1]],
      [[2, 7, 9, 3, 1]],
      [[2, 1, 1, 2]],
      [[5]],
      [[1, 2]],
      [[0, 0, 0]],
      [[10, 1, 1, 10]],
      [[5, 5, 10, 100, 10, 5]],
      [[4, 1, 2, 7, 5, 3, 1]],
      [[100, 200, 100]],
      [[3, 2, 7, 10]]
    ],
    solve: (nums) => {
      let a = 0, b = 0;
      for (const x of nums) [a, b] = [b, Math.max(b, a + x)];
      return b;
    }
  },
  {
    sr: 454,
    description: 'Houses are arranged in a circle (the first and last houses are adjacent). Given `nums`, return the maximum amount of money you can rob without alerting the police.',
    constraints: ['1 <= nums.length <= 100', '0 <= nums[i] <= 1000'],
    hints: ['If `n === 1` return `nums[0]`; otherwise return `max(robLinear(nums[0..n-2]), robLinear(nums[1..n-1]))`.'],
    executionSpec: { methodName: 'robII', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[2, 3, 2]],
      [[1, 2, 3, 1]],
      [[1, 2, 3]],
      [[5]],
      [[1, 2]],
      [[0, 0, 0]],
      [[200, 3, 140, 20, 10]],
      [[1, 3, 1, 3, 100]],
      [[6, 7, 1, 3, 8, 2, 4]],
      [[10, 1, 10, 1]],
      [[4, 1, 2, 7, 5, 3, 1]]
    ],
    solve: (nums) => {
      if (nums.length === 1) return nums[0];
      const lin = (l, r) => { let a = 0, b = 0; for (let i = l; i <= r; i++) [a, b] = [b, Math.max(b, a + nums[i])]; return b; };
      return Math.max(lin(0, nums.length - 2), lin(1, nums.length - 1));
    }
  },
  {
    sr: 455,
    description: 'A message containing letters `A-Z` is encoded to numbers `1-26`. Given a string `s` containing only digits, return the total number of ways to decode it.',
    constraints: ['1 <= s.length <= 100'],
    hints: ['At index `i`: add `dp[i-1]` if `s[i-1] != "0"`, and add `dp[i-2]` if `10 <= int(s[i-2..i-1]) <= 26`.'],
    executionSpec: { methodName: 'numDecodings', params: [{ name: 's', type: 'string' }], returnType: 'int' },
    inputs: [
      ['12'],
      ['226'],
      ['06'],
      ['0'],
      ['10'],
      ['27'],
      ['11106'],
      ['2101'],
      ['1111'],
      ['2611055971756562'],
      ['1201234']
    ],
    solve: (s) => {
      if (!s || s[0] === '0') return 0;
      const n = s.length, dp = new Array(n + 1).fill(0);
      dp[0] = 1; dp[1] = 1;
      for (let i = 2; i <= n; i++) {
        if (s[i - 1] !== '0') dp[i] += dp[i - 1];
        const two = Number(s.slice(i - 2, i));
        if (two >= 10 && two <= 26) dp[i] += dp[i - 2];
      }
      return dp[n];
    }
  },
  {
    sr: 456,
    description: 'A robot is at the top-left corner of an `m x n` grid and can only move down or right. Return the number of possible unique paths to reach the bottom-right corner.',
    constraints: ['1 <= m, n <= 100'],
    hints: ['`dp[r][c] = dp[r - 1][c] + dp[r][c - 1]` (or combinatorics `C(m + n - 2, m - 1)`).'],
    executionSpec: { methodName: 'uniquePaths', params: [{ name: 'm', type: 'int' }, { name: 'n', type: 'int' }], returnType: 'int' },
    inputs: [
      [3, 7],
      [3, 2],
      [1, 1],
      [1, 10],
      [10, 1],
      [2, 2],
      [3, 3],
      [4, 4],
      [5, 5],
      [7, 3],
      [6, 4]
    ],
    solve: (m, n) => {
      const dp = new Array(n).fill(1);
      for (let i = 1; i < m; i++) for (let j = 1; j < n; j++) dp[j] += dp[j - 1];
      return dp[n - 1];
    }
  },
  {
    sr: 457,
    description: 'Given an `m x n` `obstacleGrid` where `1` marks an obstacle and `0` is space, return the number of unique paths from `(0, 0)` to `(m-1, n-1)` moving only down or right.',
    constraints: ['1 <= m, n <= 100'],
    hints: ['If `obstacleGrid[i][j] == 1`, set `dp[j] = 0`; otherwise `dp[j] += dp[j - 1]`.'],
    executionSpec: { methodName: 'uniquePathsWithObstacles', params: [{ name: 'obstacleGrid', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]],
      [[[0, 1], [0, 0]]],
      [[[1]]],
      [[[0]]],
      [[[1, 0], [0, 0]]],
      [[[0, 0], [0, 1]]],
      [[[0, 0, 0], [0, 0, 0], [0, 0, 0]]],
      [[[0, 1, 0], [1, 0, 0], [0, 0, 0]]],
      [[[0, 0], [1, 1], [0, 0]]],
      [[[0, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 0]]],
      [[[0, 0, 1], [0, 0, 0], [1, 0, 0]]]
    ],
    solve: (g) => {
      const m = g.length, n = g[0].length;
      if (g[0][0] === 1 || g[m - 1][n - 1] === 1) return 0;
      const dp = new Array(n).fill(0); dp[0] = 1;
      for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
          if (g[i][j] === 1) dp[j] = 0;
          else if (j > 0) dp[j] += dp[j - 1];
        }
      }
      return dp[n - 1];
    }
  },
  {
    sr: 458,
    description: 'Given an `m x n` grid filled with non-negative numbers, find a path from top-left to bottom-right (moving only down or right) which minimizes the sum of all numbers along its path.',
    constraints: ['1 <= m, n <= 200', '0 <= grid[i][j] <= 200'],
    hints: ['`dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])`.'],
    executionSpec: { methodName: 'minPathSum', params: [{ name: 'grid', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[1, 3, 1], [1, 5, 1], [4, 2, 1]]],
      [[[1, 2, 3], [4, 5, 6]]],
      [[[5]]],
      [[[1, 2], [1, 1]]],
      [[[0, 0], [0, 0]]],
      [[[1], [2], [3]]],
      [[[1, 2, 3]]],
      [[[5, 9, 6], [11, 5, 2]]],
      [[[1, 4, 8, 6], [2, 3, 1, 2], [9, 2, 1, 1]]],
      [[[3, 1, 2], [4, 5, 1], [1, 1, 1]]],
      [[[2, 2], [2, 2]]]
    ],
    solve: (grid) => {
      const m = grid.length, n = grid[0].length;
      const dp = new Array(n).fill(Infinity); dp[0] = 0;
      for (let i = 0; i < m; i++) {
        dp[0] += grid[i][0];
        for (let j = 1; j < n; j++) dp[j] = grid[i][j] + Math.min(dp[j], dp[j - 1]);
      }
      return dp[n - 1];
    }
  },
  {
    sr: 459,
    description: 'Given a `triangle` array, return the minimum path sum from top to bottom. At each step you may move to adjacent index `i` or `i + 1` in the row below.',
    constraints: ['1 <= triangle.length <= 200'],
    hints: ['Do bottom-up DP from row `n - 2` up to `0`: `dp[i] = triangle[r][i] + min(dp[i], dp[i + 1])`.'],
    executionSpec: { methodName: 'minimumTotal', params: [{ name: 'triangle', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]],
      [[[-10]]],
      [[[-1], [2, 3], [1, -1, -3]]],
      [[[1], [2, 3]]],
      [[[1], [2, 3], [4, 5, 6]]],
      [[[5], [1, 2], [3, 4, 5], [6, 7, 8, 9]]],
      [[[-1], [-2, -3]]],
      [[[2], [3, 4], [6, 5, 9], [4, 4, 8, 0]]],
      [[[0], [0, 0], [0, 0, 0]]],
      [[[10], [1, 100], [100, 1, 100]]],
      [[[1], [10, 2], [10, 10, 3]]]
    ],
    solve: (tri) => {
      const dp = [...tri[tri.length - 1]];
      for (let r = tri.length - 2; r >= 0; r--) {
        for (let c = 0; c <= r; c++) dp[c] = tri[r][c] + Math.min(dp[c], dp[c + 1]);
      }
      return dp[0];
    }
  },
  {
    sr: 460,
    description: 'Given an `n x n` array `matrix`, return the minimum sum of any falling path through `matrix` (from row `0` to `n - 1`, moving to `(r+1, c-1)`, `(r+1, c)`, or `(r+1, c+1)`).',
    constraints: ['1 <= n <= 100', '-100 <= matrix[i][j] <= 100'],
    hints: ['Compute `dp[r][c] = matrix[r][c] + min(dp[r-1][c-1], dp[r-1][c], dp[r-1][c+1])`.'],
    executionSpec: { methodName: 'minFallingPathSum', params: [{ name: 'matrix', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[2, 1, 3], [6, 5, 4], [7, 8, 9]]],
      [[[-19, 57], [-40, -5]]],
      [[[-48]]],
      [[[1, 2], [3, 4]]],
      [[[10, 20, 30], [5, 1, 5], [100, 100, 1]]],
      [[[-1, -2, -3], [-4, -5, -6], [-7, -8, -9]]],
      [[[0, 0], [0, 0]]],
      [[[1, 100, 1], [1, 100, 1], [100, 1, 100]]],
      [[[3, 2, 1], [6, 5, 4], [9, 8, 7]]],
      [[[10, -10], [-10, 10]]],
      [[[1, 2, 3, 4], [4, 3, 2, 1], [1, 2, 3, 4], [4, 3, 2, 1]]]
    ],
    solve: (mat) => {
      const n = mat.length;
      let dp = [...mat[0]];
      for (let r = 1; r < n; r++) {
        const nxt = new Array(n);
        for (let c = 0; c < n; c++) {
          let mn = dp[c];
          if (c > 0) mn = Math.min(mn, dp[c - 1]);
          if (c + 1 < n) mn = Math.min(mn, dp[c + 1]);
          nxt[c] = mat[r][c] + mn;
        }
        dp = nxt;
      }
      return Math.min(...dp);
    }
  },
  {
    sr: 461,
    description: 'Given an `m x n` `dungeon` grid (negative = damage, positive = heal), a knight starts at `(0, 0)` and rescues the princess at `(m-1, n-1)` moving only right or down. Health must remain `>= 1` at all times. Return the minimum initial health required.',
    constraints: ['1 <= m, n <= 200'],
    hints: ['Work backwards from `(m-1, n-1)` to `(0, 0)`: `dp[r][c] = max(1, min(dp[r+1][c], dp[r][c+1]) - dungeon[r][c])`.'],
    executionSpec: { methodName: 'calculateMinimumHP', params: [{ name: 'dungeon', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[-2, -3, 3], [-5, -10, 1], [10, 30, -5]]],
      [[[0]]],
      [[[-5]]],
      [[[5]]],
      [[[-3, 5]]],
      [[[1, -3, 3], [0, -2, 0], [-3, -3, -3]]],
      [[[0, -3]]],
      [[[-2], [-3], [1]]],
      [[[10, -5], [-2, -1]]],
      [[[-1, -1], [-1, -1]]],
      [[[2, 3], [4, -10]]]
    ],
    solve: (d) => {
      const m = d.length, n = d[0].length;
      const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(Infinity));
      dp[m][n - 1] = 1; dp[m - 1][n] = 1;
      for (let r = m - 1; r >= 0; r--) {
        for (let c = n - 1; c >= 0; c--) {
          dp[r][c] = Math.max(1, Math.min(dp[r + 1][c], dp[r][c + 1]) - d[r][c]);
        }
      }
      return dp[0][0];
    }
  },
  {
    sr: 462,
    description: 'Given an `r x c` `grid` of cherries, Robot 1 starts at `(0, 0)` and Robot 2 starts at `(0, c - 1)`. Both move down 1 row and `col + {-1, 0, 1}` simultaneously; if both land on the same cell, cherries are counted once. Return the maximum cherries collected.',
    constraints: ['2 <= r, c <= 70'],
    hints: ['Use 3D DP `dp[row][c1][c2]` transitioning over the 9 pairs `(dc1, dc2)` in `{-1, 0, 1}^2`.'],
    executionSpec: { methodName: 'cherryPickup', params: [{ name: 'grid', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[3, 1, 1], [2, 5, 1], [1, 5, 5], [2, 1, 1]]],
      [[[1, 0, 0, 0, 0, 0, 1], [2, 0, 0, 0, 0, 3, 0], [2, 0, 9, 0, 0, 0, 0], [0, 3, 0, 5, 4, 0, 0], [1, 0, 2, 3, 0, 0, 6]]],
      [[[1, 1], [1, 1]]],
      [[[0, 0], [0, 0]]],
      [[[2, 3, 1, 2], [3, 4, 2, 2], [5, 6, 3, 5]]],
      [[[1, 2, 3], [4, 5, 6]]],
      [[[5, 1], [2, 8]]],
      [[[1, 0, 1], [0, 10, 0], [1, 0, 1]]],
      [[[4, 2, 1], [1, 2, 4]]],
      [[[10, 20], [30, 40], [50, 60]]],
      [[[1, 1, 1], [1, 1, 1], [1, 1, 1]]]
    ],
    solve: (g) => {
      const m = g.length, n = g[0].length;
      let dp = Array.from({ length: n }, () => new Array(n).fill(0));
      for (let c1 = 0; c1 < n; c1++) for (let c2 = 0; c2 < n; c2++) dp[c1][c2] = c1 === c2 ? g[m - 1][c1] : g[m - 1][c1] + g[m - 1][c2];
      for (let r = m - 2; r >= 0; r--) {
        const nxt = Array.from({ length: n }, () => new Array(n).fill(0));
        for (let c1 = 0; c1 < n; c1++) for (let c2 = 0; c2 < n; c2++) {
          let best = 0;
          for (let d1 = -1; d1 <= 1; d1++) for (let d2 = -1; d2 <= 1; d2++) {
            const nc1 = c1 + d1, nc2 = c2 + d2;
            if (nc1 >= 0 && nc1 < n && nc2 >= 0 && nc2 < n) best = Math.max(best, dp[nc1][nc2]);
          }
          nxt[c1][c2] = best + (c1 === c2 ? g[r][c1] : g[r][c1] + g[r][c2]);
        }
        dp = nxt;
      }
      return dp[0][n - 1];
    }
  },
  {
    sr: 463,
    description: 'Given an array of non-negative integers `arr` and a value `sum`, return `true` if there is a subset of `arr` with sum equal to `sum`.',
    constraints: ['1 <= arr.length <= 200', '0 <= sum <= 10^4'],
    hints: ['1D boolean subset-sum DP iterating target backwards `s = sum .. x`.'],
    executionSpec: { methodName: 'isSubsetSum', params: [{ name: 'arr', type: 'int[]' }, { name: 'sum', type: 'int' }], returnType: 'bool' },
    inputs: [
      [[3, 34, 4, 12, 5, 2], 9],
      [[3, 34, 4, 12, 5, 2], 30],
      [[1, 2, 3], 6],
      [[5], 5],
      [[5], 4],
      [[1, 2, 5], 4],
      [[2, 4, 6], 5],
      [[1, 1, 1], 3],
      [[10, 20, 30], 0],
      [[4, 3, 2, 1], 7],
      [[8, 6, 7], 15]
    ],
    solve: (arr, sum) => {
      const dp = new Array(sum + 1).fill(false); dp[0] = true;
      for (const x of arr) for (let s = sum; s >= x; s--) if (dp[s - x]) dp[s] = true;
      return dp[sum];
    }
  },
  {
    sr: 464,
    description: 'Given an integer array `nums`, return `true` if you can partition the array into two subsets such that the sum of the elements in both subsets is equal.',
    constraints: ['1 <= nums.length <= 200', '1 <= nums[i] <= 100'],
    hints: ['If total sum is odd return `false`; otherwise check subset-sum for `total / 2`.'],
    executionSpec: { methodName: 'canPartition', params: [{ name: 'nums', type: 'int[]' }], returnType: 'bool' },
    inputs: [
      [[1, 5, 11, 5]],
      [[1, 2, 3, 5]],
      [[1]],
      [[2, 2]],
      [[1, 2, 3]],
      [[1, 1, 1, 1]],
      [[3, 3, 3, 4, 5]],
      [[1, 2, 5]],
      [[14, 9, 8, 4, 3, 2]],
      [[2, 4, 6]],
      [[10, 10, 20]]
    ],
    solve: (nums) => {
      const sum = nums.reduce((a, b) => a + b, 0);
      if (sum % 2 !== 0) return false;
      const t = sum / 2, dp = new Array(t + 1).fill(false); dp[0] = true;
      for (const x of nums) for (let s = t; s >= x; s--) if (dp[s - x]) dp[s] = true;
      return dp[t];
    }
  },
  {
    sr: 465,
    description: 'Given an array `arr` of non-negative integers and a target `k`, count the number of subsets whose sum equals `k` modulo `10^9 + 7`.',
    constraints: ['1 <= arr.length <= 1000', '0 <= k <= 1000'],
    hints: ['Update 1D DP counts backwards (`dp[s] = (dp[s] + dp[s - x]) % MOD`), taking care to handle zeros properly.'],
    executionSpec: { methodName: 'perfectSum', params: [{ name: 'arr', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[5, 2, 3, 10, 6, 8], 10],
      [[2, 5, 1, 4, 3], 10],
      [[0, 0, 1], 1],
      [[1, 1, 1, 1], 2],
      [[1, 2, 3], 7],
      [[0, 0, 0], 0],
      [[5], 5],
      [[1, 2, 3, 4, 5], 5],
      [[2, 3, 5, 6, 8, 10], 10],
      [[1, 0], 1],
      [[3, 3, 3], 6]
    ],
    solve: (arr, k) => {
      const MOD = 1000000007, dp = new Array(k + 1).fill(0); dp[0] = 1;
      for (const x of arr) for (let s = k; s >= x; s--) dp[s] = (dp[s] + dp[s - x]) % MOD;
      return dp[k];
    }
  },
  {
    sr: 466,
    description: 'Given an integer array `nums` and an integer `target`, assign `+` or `-` before each integer in `nums` and concatenate to build an expression. Return the number of different expressions that evaluate to `target`.',
    constraints: ['1 <= nums.length <= 20', '0 <= nums[i] <= 1000'],
    hints: ['Convert `+`/`-` partitioning to subset-sum count: find subsets summing to `(sum + target) / 2` when `(sum + target)` is non-negative and even.'],
    executionSpec: { methodName: 'findTargetSumWays', params: [{ name: 'nums', type: 'int[]' }, { name: 'target', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 1, 1, 1, 1], 3],
      [[1], 1],
      [[1], 2],
      [[0, 0, 0, 0, 1], 1],
      [[1, 0], 1],
      [[2, 2, 2], 2],
      [[1, 2, 3], 0],
      [[1, 2, 1], 0],
      [[5, 5, 5, 5], 10],
      [[7, 9, 3, 8, 0, 2, 4, 8, 3, 9], 0],
      [[2, 1], 1]
    ],
    solve: (nums, target) => {
      const sum = nums.reduce((a, b) => a + b, 0);
      if (Math.abs(target) > sum || (sum + target) % 2 !== 0) return 0;
      const t = (sum + target) / 2, dp = new Array(t + 1).fill(0); dp[0] = 1;
      for (const x of nums) for (let s = t; s >= x; s--) dp[s] += dp[s - x];
      return dp[t];
    }
  },
  {
    sr: 467,
    description: 'Given an array `arr` of non-negative integers and `d`, count the number of partitions `(S1, S2)` of `arr` such that `sum(S1) >= sum(S2)` and `sum(S1) - sum(S2) == d`, modulo `10^9 + 7`.',
    constraints: ['1 <= arr.length <= 500', '0 <= d <= 10^4'],
    hints: ['`sum(S1) = (total + d) / 2`, reducing directly to counting subsets with sum `(total + d) / 2`.'],
    executionSpec: { methodName: 'countPartitions', params: [{ name: 'arr', type: 'int[]' }, { name: 'd', type: 'int' }], returnType: 'int' },
    inputs: [
      [[5, 2, 6, 4], 3],
      [[1, 1, 1, 1], 0],
      [[1, 2, 3, 1], 3],
      [[0, 1], 1],
      [[2, 4, 6], 2],
      [[1, 2, 3], 10],
      [[5], 5],
      [[1, 1, 2, 3], 1],
      [[0, 0, 0], 0],
      [[4, 6, 2], 0],
      [[3, 1, 1, 2, 1], 0]
    ],
    solve: (arr, d) => {
      const MOD = 1000000007, sum = arr.reduce((a, b) => a + b, 0);
      if (sum < d || (sum + d) % 2 !== 0) return 0;
      const t = (sum + d) / 2, dp = new Array(t + 1).fill(0); dp[0] = 1;
      for (const x of arr) for (let s = t; s >= x; s--) dp[s] = (dp[s] + dp[s - x]) % MOD;
      return dp[t];
    }
  },
  {
    sr: 468,
    description: 'Given knapsack capacity `W`, item values `val`, and item weights `wt`, return the maximum total value you can carry (each item can be chosen at most once).',
    constraints: ['1 <= val.length <= 1000', '1 <= W <= 1000'],
    hints: ['Iterate weight `w = W .. wt[i]` backwards in 1D DP: `dp[w] = max(dp[w], dp[w - wt[i]] + val[i])`.'],
    executionSpec: { methodName: 'knapSack', params: [{ name: 'W', type: 'int' }, { name: 'val', type: 'int[]' }, { name: 'wt', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [4, [1, 2, 3], [4, 5, 1]],
      [3, [1, 2, 3], [4, 5, 6]],
      [50, [60, 100, 120], [10, 20, 30]],
      [5, [10, 40, 30, 50], [5, 4, 6, 3]],
      [10, [10, 20, 30], [2, 3, 5]],
      [0, [10, 20], [1, 2]],
      [7, [1, 4, 5, 7], [1, 3, 4, 5]],
      [6, [20, 5, 10, 40, 15, 25], [1, 2, 3, 8, 7, 4]],
      [1, [100], [1]],
      [5, [5, 10, 15], [2, 3, 5]],
      [8, [15, 20, 50], [3, 4, 5]]
    ],
    solve: (W, val, wt) => {
      const dp = new Array(W + 1).fill(0);
      for (let i = 0; i < val.length; i++) {
        for (let w = W; w >= wt[i]; w--) dp[w] = Math.max(dp[w], dp[w - wt[i]] + val[i]);
      }
      return dp[W];
    }
  },
  {
    sr: 469,
    description: 'Given an integer array `nums` of `2 * n` integers, partition `nums` into two arrays of length `n` to minimize the absolute difference of their sums.',
    constraints: ['1 <= n <= 15', '-10^7 <= nums[i] <= 10^7'],
    hints: ['Use meet-in-the-middle: enumerate subset sums grouped by size `0..n` on each half, sort right sums, and binary search the complement.'],
    executionSpec: { methodName: 'minimumDifference', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[3, 9, 7, 3]],
      [[-36, 36]],
      [[2, -1, 0, 4, -2, -9]],
      [[1, 2]],
      [[5, 5, 5, 5]],
      [[1, 6, 11, 5]],
      [[10, 20, 30, 40]],
      [[-5, -1, 1, 5]],
      [[1, 2, 3, 4, 5, 6]],
      [[76, 8, 45, 20, 74, 84, 28, 1]],
      [[0, 0]]
    ],
    solve: (nums) => {
      const n = nums.length >> 1, tot = nums.reduce((a, b) => a + b, 0);
      const gen = (arr) => {
        const res = Array.from({ length: n + 1 }, () => []);
        const dfs = (i, k, s) => {
          if (i === arr.length) { res[k].push(s); return; }
          dfs(i + 1, k, s);
          dfs(i + 1, k + 1, s + arr[i]);
        };
        dfs(0, 0, 0);
        return res;
      };
      const L = gen(nums.slice(0, n)), R = gen(nums.slice(n));
      R.forEach(a => a.sort((x, y) => x - y));
      let best = Infinity;
      for (let k = 0; k <= n; k++) {
        const rArr = R[n - k];
        for (const ls of L[k]) {
          const target = tot / 2 - ls;
          let lo = 0, hi = rArr.length - 1;
          while (lo <= hi) {
            const m = (lo + hi) >> 1;
            const s1 = ls + rArr[m];
            best = Math.min(best, Math.abs(tot - 2 * s1));
            if (rArr[m] < target) lo = m + 1; else hi = m - 1;
          }
        }
      }
      return best;
    }
  },
  {
    sr: 470,
    description: 'Given `stones` weights, smash two stones per turn (`y - x` if `y != x`). Return the smallest possible weight of the remaining stone (or `0` if none remain).',
    constraints: ['1 <= stones.length <= 30', '1 <= stones[i] <= 100'],
    hints: ['Equivalent to partitioning `stones` into two subsets minimizing `|S1 - S2|`: find max subset sum `<= total / 2`.'],
    executionSpec: { methodName: 'lastStoneWeightII', params: [{ name: 'stones', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[2, 7, 4, 1, 8, 1]],
      [[31, 26, 33, 21, 40]],
      [[1]],
      [[1, 1]],
      [[1, 2]],
      [[3, 3, 3]],
      [[1, 6, 11, 5]],
      [[10, 4, 2, 10]],
      [[2, 4, 6]],
      [[5, 5, 5, 5]],
      [[8, 2, 4, 4, 8]]
    ],
    solve: (stones) => {
      const sum = stones.reduce((a, b) => a + b, 0), t = sum >> 1;
      const dp = new Array(t + 1).fill(false); dp[0] = true;
      for (const x of stones) for (let s = t; s >= x; s--) if (dp[s - x]) dp[s] = true;
      for (let s = t; s >= 0; s--) if (dp[s]) return sum - 2 * s;
      return 0;
    }
  },
  {
    sr: 471,
    description: 'Given a rod of length `n` and `price[i]` (0-indexed: `price[i]` is value of piece of length `i + 1`), return the maximum value obtainable by cutting up the rod and selling the pieces.',
    constraints: ['1 <= n == price.length <= 1000'],
    hints: ['Unbounded knapsack: `dp[len] = max(dp[len], price[cut - 1] + dp[len - cut])`.'],
    executionSpec: { methodName: 'cutRod', params: [{ name: 'price', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 5, 8, 9, 10, 17, 17, 20]],
      [[3, 5, 8, 9, 10, 17, 17, 20]],
      [[10]],
      [[2, 5]],
      [[1, 1, 1, 1]],
      [[1, 5, 8, 9]],
      [[3]],
      [[2, 5, 7, 8]],
      [[1, 10, 1, 1]],
      [[5, 10, 15, 20]],
      [[4, 2, 8, 6]]
    ],
    solve: (price) => {
      const n = price.length, dp = new Array(n + 1).fill(0);
      for (let len = 1; len <= n; len++) {
        for (let c = 1; c <= len; c++) dp[len] = Math.max(dp[len], price[c - 1] + dp[len - c]);
      }
      return dp[n];
    }
  },
  {
    sr: 472,
    description: 'Given coin denominations `coins` and a total `amount`, return the fewest number of coins needed to make up `amount`, or `-1` if impossible.',
    constraints: ['1 <= coins.length <= 12', '0 <= amount <= 10^4'],
    hints: ['Initialize `dp[0] = 0` and others to `Infinity`; iterate `a = coin .. amount` updating `dp[a] = min(dp[a], 1 + dp[a - coin])`.'],
    executionSpec: { methodName: 'coinChange', params: [{ name: 'coins', type: 'int[]' }, { name: 'amount', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 2, 5], 11],
      [[2], 3],
      [[1], 0],
      [[1], 1],
      [[1], 2],
      [[2, 5, 10, 1], 27],
      [[186, 419, 83, 408], 6249],
      [[3, 5], 7],
      [[5, 10], 15],
      [[4, 6], 10],
      [[1, 3, 4], 6]
    ],
    solve: (coins, amt) => {
      const dp = new Array(amt + 1).fill(Infinity); dp[0] = 0;
      for (const c of coins) for (let a = c; a <= amt; a++) dp[a] = Math.min(dp[a], dp[a - c] + 1);
      return dp[amt] === Infinity ? -1 : dp[amt];
    }
  },
  {
    sr: 473,
    description: 'Given coin denominations `coins` and a total `amount`, return the number of combinations that make up that `amount` (infinite supply of each coin).',
    constraints: ['1 <= coins.length <= 300', '0 <= amount <= 5000'],
    hints: ['Loop over `coins` in the outer loop and `a = coin .. amount` in the inner loop so order doesn\'t double-count.'],
    executionSpec: { methodName: 'changeII', params: [{ name: 'amount', type: 'int' }, { name: 'coins', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [5, [1, 2, 5]],
      [3, [2]],
      [10, [10]],
      [0, [1, 2]],
      [4, [1, 2, 3]],
      [5, [1, 2, 3]],
      [7, [2, 3, 5]],
      [6, [1, 3, 4]],
      [10, [2, 5, 3, 6]],
      [1, [2]],
      [8, [1, 2, 5]]
    ],
    solve: (amt, coins) => {
      const dp = new Array(amt + 1).fill(0); dp[0] = 1;
      for (const c of coins) for (let a = c; a <= amt; a++) dp[a] += dp[a - c];
      return dp[amt];
    }
  },
  {
    sr: 474,
    description: 'Given an integer `n`, return the least number of perfect square numbers (`1, 4, 9, 16, ...`) that sum to `n`.',
    constraints: ['1 <= n <= 10^4'],
    hints: ['Unbounded coin change with coins `1, 4, 9, ... <= n`: `dp[i] = min(dp[i], 1 + dp[i - k*k])`.'],
    executionSpec: { methodName: 'numSquares', params: [{ name: 'n', type: 'int' }], returnType: 'int' },
    inputs: [[12], [13], [1], [2], [4], [7], [9], [10], [16], [100], [99]],
    solve: (n) => {
      const dp = new Array(n + 1).fill(Infinity); dp[0] = 0;
      for (let i = 1; i <= n; i++) for (let k = 1; k * k <= i; k++) dp[i] = Math.min(dp[i], dp[i - k * k] + 1);
      return dp[n];
    }
  },
  {
    sr: 475,
    description: 'Given two strings `text1` and `text2`, return the length of their longest common subsequence (`0` if none).',
    constraints: ['1 <= text1.length, text2.length <= 1000'],
    hints: ['If `text1[i-1] == text2[j-1]` then `1 + dp[i-1][j-1]`, else `max(dp[i-1][j], dp[i][j-1])`.'],
    executionSpec: { methodName: 'longestCommonSubsequence', params: [{ name: 'text1', type: 'string' }, { name: 'text2', type: 'string' }], returnType: 'int' },
    inputs: [
      ['abcde', 'ace'],
      ['abc', 'abc'],
      ['abc', 'def'],
      ['a', 'a'],
      ['a', 'b'],
      ['AGGTAB', 'GXTXAYB'],
      ['bl', 'yby'],
      ['oxcpqrsvwf', 'shmtulqrypy'],
      ['pmjghexybyrgzczy', 'hafcdqbgncrcbihkd'],
      ['aaaa', 'aa'],
      ['abcdef', 'fbdamn']
    ],
    solve: (s1, s2) => {
      const m = s1.length, n = s2.length;
      let dp = new Array(n + 1).fill(0);
      for (let i = 1; i <= m; i++) {
        const nxt = new Array(n + 1).fill(0);
        for (let j = 1; j <= n; j++) nxt[j] = s1[i - 1] === s2[j - 1] ? 1 + dp[j - 1] : Math.max(dp[j], nxt[j - 1]);
        dp = nxt;
      }
      return dp[n];
    }
  },
  {
    sr: 476,
    description: 'Given two strings `s1` and `s2`, reconstruct and return a Longest Common Subsequence string (if tied, break ties by prioritizing `dp[i-1][j] >= dp[i][j-1]` when backtracking from `(m, n)`).',
    constraints: ['1 <= s1.length, s2.length <= 500'],
    hints: ['Fill the full LCS DP table `dp[m+1][n+1]`, then backtrack from `(m, n)` to `(0, 0)`.'],
    executionSpec: { methodName: 'printLCS', params: [{ name: 's1', type: 'string' }, { name: 's2', type: 'string' }], returnType: 'string' },
    inputs: [
      ['abcde', 'ace'],
      ['abaaa', 'baabaca'],
      ['abc', 'abc'],
      ['abc', 'def'],
      ['a', 'a'],
      ['AGGTAB', 'GXTXAYB'],
      ['abcdgh', 'aedfhr'],
      ['stone', 'longest'],
      ['xyz', 'xaybz'],
      ['aaaa', 'aa'],
      ['hello', 'hallo']
    ],
    solve: (s1, s2) => {
      const m = s1.length, n = s2.length;
      const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
      for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
        dp[i][j] = s1[i - 1] === s2[j - 1] ? 1 + dp[i - 1][j - 1] : Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
      let i = m, j = n, out = [];
      while (i > 0 && j > 0) {
        if (s1[i - 1] === s2[j - 1]) { out.push(s1[i - 1]); i--; j--; }
        else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
        else j--;
      }
      return out.reverse().join('');
    }
  },
  {
    sr: 477,
    description: 'Given two strings `s1` and `s2`, return the length of their longest common substring (contiguous characters).',
    constraints: ['1 <= s1.length, s2.length <= 1000'],
    hints: ['If `s1[i-1] === s2[j-1]`, `dp[i][j] = 1 + dp[i-1][j-1]`, else `0`; track the global maximum.'],
    executionSpec: { methodName: 'longestCommonSubstr', params: [{ name: 's1', type: 'string' }, { name: 's2', type: 'string' }], returnType: 'int' },
    inputs: [
      ['ABCDGH', 'ACDGHR'],
      ['ABC', 'ACB'],
      ['abcde', 'abfce'],
      ['xyz', 'abc'],
      ['a', 'a'],
      ['aaaa', 'aa'],
      ['GeeksforGeeks', 'GeeksQuiz'],
      ['zxabcdezy', 'yzabcdezx'],
      ['hello', 'world'],
      ['abcdef', 'defabc'],
      ['ababab', 'bababa']
    ],
    solve: (s1, s2) => {
      const m = s1.length, n = s2.length;
      let dp = new Array(n + 1).fill(0), best = 0;
      for (let i = 1; i <= m; i++) {
        const nxt = new Array(n + 1).fill(0);
        for (let j = 1; j <= n; j++) {
          if (s1[i - 1] === s2[j - 1]) { nxt[j] = 1 + dp[j - 1]; best = Math.max(best, nxt[j]); }
        }
        dp = nxt;
      }
      return best;
    }
  },
  {
    sr: 478,
    description: 'Given a string `s`, find the length of the longest palindromic subsequence in `s`.',
    constraints: ['1 <= s.length <= 1000'],
    hints: ['Compute the LCS of `s` and `reverse(s)`.'],
    executionSpec: { methodName: 'longestPalindromeSubseq', params: [{ name: 's', type: 'string' }], returnType: 'int' },
    inputs: [
      ['bbbab'],
      ['cbbd'],
      ['a'],
      ['aa'],
      ['ab'],
      ['racecar'],
      ['character'],
      ['agbdba'],
      ['abcdef'],
      ['ababa'],
      ['mabm']
    ],
    solve: (s) => {
      const n = s.length, r = [...s].reverse().join('');
      let dp = new Array(n + 1).fill(0);
      for (let i = 1; i <= n; i++) {
        const nxt = new Array(n + 1).fill(0);
        for (let j = 1; j <= n; j++) nxt[j] = s[i - 1] === r[j - 1] ? 1 + dp[j - 1] : Math.max(dp[j], nxt[j - 1]);
        dp = nxt;
      }
      return dp[n];
    }
  },
  {
    sr: 479,
    description: 'Given a string `s`, return the minimum number of character insertions needed anywhere in `s` to make it a palindrome.',
    constraints: ['1 <= s.length <= 500'],
    hints: ['Answer is `s.length - longestPalindromicSubsequence(s)`.'],
    executionSpec: { methodName: 'minInsertions', params: [{ name: 's', type: 'string' }], returnType: 'int' },
    inputs: [
      ['zzazz'],
      ['mbadm'],
      ['leetcode'],
      ['a'],
      ['ab'],
      ['aa'],
      ['abc'],
      ['aba'],
      ['abca'],
      ['race'],
      ['abcd']
    ],
    solve: (s) => {
      const n = s.length, r = [...s].reverse().join('');
      let dp = new Array(n + 1).fill(0);
      for (let i = 1; i <= n; i++) {
        const nxt = new Array(n + 1).fill(0);
        for (let j = 1; j <= n; j++) nxt[j] = s[i - 1] === r[j - 1] ? 1 + dp[j - 1] : Math.max(dp[j], nxt[j - 1]);
        dp = nxt;
      }
      return n - dp[n];
    }
  },
  {
    sr: 480,
    description: 'Given two strings `word1` and `word2`, return the minimum number of single-character deletions required to make `word1` and `word2` the same.',
    constraints: ['1 <= word1.length, word2.length <= 500'],
    hints: ['Keep their Longest Common Subsequence: answer is `word1.length + word2.length - 2 * LCS(word1, word2)`.'],
    executionSpec: { methodName: 'minDistanceDelete', params: [{ name: 'word1', type: 'string' }, { name: 'word2', type: 'string' }], returnType: 'int' },
    inputs: [
      ['sea', 'eat'],
      ['leetcode', 'etco'],
      ['a', 'a'],
      ['a', 'b'],
      ['abc', 'abc'],
      ['park', 'spake'],
      ['intention', 'execution'],
      ['heap', 'pea'],
      ['abc', 'def'],
      ['ab', 'ba'],
      ['horse', 'ros']
    ],
    solve: (s1, s2) => {
      const m = s1.length, n = s2.length;
      let dp = new Array(n + 1).fill(0);
      for (let i = 1; i <= m; i++) {
        const nxt = new Array(n + 1).fill(0);
        for (let j = 1; j <= n; j++) nxt[j] = s1[i - 1] === s2[j - 1] ? 1 + dp[j - 1] : Math.max(dp[j], nxt[j - 1]);
        dp = nxt;
      }
      return m + n - 2 * dp[n];
    }
  },
  {
    sr: 481,
    description: 'Given two strings `str1` and `str2`, return the shortest string that has both `str1` and `str2` as subsequences (break DP backtracking ties with `dp[i-1][j] >= dp[i][j-1]` taking `str1[i-1]`).',
    constraints: ['1 <= str1.length, str2.length <= 1000'],
    hints: ['Compute the LCS DP table and backtrack from `(m, n)`, emitting matching characters once and unmatched characters from the advancing string.'],
    executionSpec: { methodName: 'shortestCommonSupersequence', params: [{ name: 'str1', type: 'string' }, { name: 'str2', type: 'string' }], returnType: 'string' },
    inputs: [
      ['abac', 'cab'],
      ['aaaaaaaa', 'aaaaaaaa'],
      ['abc', 'def'],
      ['a', 'a'],
      ['geek', 'eke'],
      ['AGGTAB', 'GXTXAYB'],
      ['hello', 'world'],
      ['ab', 'ba'],
      ['cab', 'abac'],
      ['xyz', 'xz'],
      ['abc', 'ac']
    ],
    solve: (s1, s2) => {
      const m = s1.length, n = s2.length;
      const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
      for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
        dp[i][j] = s1[i - 1] === s2[j - 1] ? 1 + dp[i - 1][j - 1] : Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
      let i = m, j = n, out = [];
      while (i > 0 && j > 0) {
        if (s1[i - 1] === s2[j - 1]) { out.push(s1[i - 1]); i--; j--; }
        else if (dp[i - 1][j] >= dp[i][j - 1]) out.push(s1[--i]);
        else out.push(s2[--j]);
      }
      while (i > 0) out.push(s1[--i]);
      while (j > 0) out.push(s2[--j]);
      return out.reverse().join('');
    }
  },
  {
    sr: 482,
    description: 'Given two strings `s` and `t`, return the number of distinct subsequences of `s` which equal `t`.',
    constraints: ['1 <= s.length, t.length <= 1000'],
    hints: ['In 1D DP iterating `j = t.length .. 1` backwards: if `s[i-1] == t[j-1]`, `dp[j] += dp[j - 1]`.'],
    executionSpec: { methodName: 'numDistinct', params: [{ name: 's', type: 'string' }, { name: 't', type: 'string' }], returnType: 'int' },
    inputs: [
      ['rabbbit', 'rabbit'],
      ['babgbag', 'bag'],
      ['a', 'a'],
      ['a', 'b'],
      ['aaa', 'a'],
      ['aaa', 'aa'],
      ['abc', 'abc'],
      ['ab', 'abc'],
      ['aabb', 'ab'],
      ['banana', 'ban'],
      ['ddd', 'dd']
    ],
    solve: (s, t) => {
      const n = t.length, dp = new Array(n + 1).fill(0); dp[0] = 1;
      for (const ch of s) for (let j = n; j >= 1; j--) if (ch === t[j - 1]) dp[j] += dp[j - 1];
      return dp[n];
    }
  },
  {
    sr: 483,
    description: 'Given two strings `word1` and `word2`, return the minimum number of operations (insert, delete, or replace a character) required to convert `word1` to `word2`.',
    constraints: ['0 <= word1.length, word2.length <= 500'],
    hints: ['Classic Levenshtein DP: if chars match `dp[i-1][j-1]`, else `1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])`.'],
    executionSpec: { methodName: 'minDistanceEdit', params: [{ name: 'word1', type: 'string' }, { name: 'word2', type: 'string' }], returnType: 'int' },
    inputs: [
      ['horse', 'ros'],
      ['intention', 'execution'],
      ['', ''],
      ['a', ''],
      ['', 'abc'],
      ['abc', 'abc'],
      ['kitten', 'sitting'],
      ['saturday', 'sunday'],
      ['ab', 'bc'],
      ['park', 'spake'],
      ['food', 'money']
    ],
    solve: (w1, w2) => {
      const m = w1.length, n = w2.length;
      let dp = Array.from({ length: n + 1 }, (_, j) => j);
      for (let i = 1; i <= m; i++) {
        const nxt = new Array(n + 1); nxt[0] = i;
        for (let j = 1; j <= n; j++) {
          nxt[j] = w1[i - 1] === w2[j - 1] ? dp[j - 1] : 1 + Math.min(dp[j], nxt[j - 1], dp[j - 1]);
        }
        dp = nxt;
      }
      return dp[n];
    }
  },
  {
    sr: 484,
    description: 'Given an input string `s` and a pattern `p` supporting `?` (matches any single character) and `*` (matches any sequence of characters including empty), return `true` if `p` matches the entire string `s`.',
    constraints: ['0 <= s.length, p.length <= 2000'],
    hints: ['Use 2D DP where `*` matches empty (`dp[i][j-1]`) or one more character (`dp[i-1][j]`).'],
    executionSpec: { methodName: 'isMatchWildcard', params: [{ name: 's', type: 'string' }, { name: 'p', type: 'string' }], returnType: 'bool' },
    inputs: [
      ['aa', 'a'],
      ['aa', '*'],
      ['cb', '?a'],
      ['adceb', '*a*b'],
      ['acdcb', 'a*c?b'],
      ['', ''],
      ['', '***'],
      ['abc', 'a?c'],
      ['abefcdgiescdfimde', 'ab*cd?i*de'],
      ['mississippi', 'm??*ss*?i*pi'],
      ['hello', '*llo*']
    ],
    solve: (s, p) => {
      const m = s.length, n = p.length;
      const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(false));
      dp[0][0] = true;
      for (let j = 1; j <= n; j++) if (p[j - 1] === '*') dp[0][j] = dp[0][j - 1];
      for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
          if (p[j - 1] === '*') dp[i][j] = dp[i - 1][j] || dp[i][j - 1];
          else if (p[j - 1] === '?' || p[j - 1] === s[i - 1]) dp[i][j] = dp[i - 1][j - 1];
        }
      }
      return dp[m][n];
    }
  },
  {
    sr: 485,
    description: 'Given an input string `s` and a pattern `p` supporting `.` (matches any single character) and `*` (matches zero or more of the preceding element), return `true` if `p` matches the entire `s`.',
    constraints: ['1 <= s.length <= 20', '1 <= p.length <= 20'],
    hints: ['In DP `dp[i][j]`: when `p[j - 1] == "*"`, check zero occurrences `dp[i][j - 2]` OR (char matches `p[j - 2]` and `dp[i - 1][j]`).'],
    executionSpec: { methodName: 'isMatchRegex', params: [{ name: 's', type: 'string' }, { name: 'p', type: 'string' }], returnType: 'bool' },
    inputs: [
      ['aa', 'a'],
      ['aa', 'a*'],
      ['ab', '.*'],
      ['aab', 'c*a*b'],
      ['mississippi', 'mis*is*p*.'],
      ['mississippi', 'mis*is*ip*.'],
      ['a', 'ab*'],
      ['aaa', 'a*a'],
      ['aaa', 'ab*a*c*a'],
      ['ab', '.*c'],
      ['abcd', 'd*']
    ],
    solve: (s, p) => {
      const m = s.length, n = p.length;
      const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(false));
      dp[0][0] = true;
      for (let j = 2; j <= n; j++) if (p[j - 1] === '*') dp[0][j] = dp[0][j - 2];
      for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
          if (p[j - 1] === '*') {
            dp[i][j] = dp[i][j - 2] || ((p[j - 2] === '.' || p[j - 2] === s[i - 1]) && dp[i - 1][j]);
          } else if (p[j - 1] === '.' || p[j - 1] === s[i - 1]) {
            dp[i][j] = dp[i - 1][j - 1];
          }
        }
      }
      return dp[m][n];
    }
  },
  {
    sr: 486,
    description: 'Given an array `prices` where `prices[i]` is the price of a stock on day `i`, return the maximum profit from at most one buy and one sell transaction (`0` if no profit is possible).',
    constraints: ['1 <= prices.length <= 10^5'],
    hints: ['Track `minPrice` seen so far and update `maxProfit = max(maxProfit, price - minPrice)`.'],
    executionSpec: { methodName: 'maxProfit1', params: [{ name: 'prices', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[7, 1, 5, 3, 6, 4]],
      [[7, 6, 4, 3, 1]],
      [[1]],
      [[1, 2]],
      [[2, 1]],
      [[2, 4, 1]],
      [[3, 2, 6, 5, 0, 3]],
      [[1, 2, 3, 4, 5]],
      [[5, 5, 5, 5]],
      [[10, 2, 8, 1, 9]],
      [[4, 7, 1, 2]]
    ],
    solve: (prices) => {
      let mn = Infinity, best = 0;
      for (const p of prices) { mn = Math.min(mn, p); best = Math.max(best, p - mn); }
      return best;
    }
  },
  {
    sr: 487,
    description: 'Given `prices` where you may complete as many buy/sell transactions as you like (holding at most one share at a time), return the maximum profit.',
    constraints: ['1 <= prices.length <= 3 * 10^4'],
    hints: ['Sum every positive day-over-day increase `max(0, prices[i] - prices[i - 1])`.'],
    executionSpec: { methodName: 'maxProfitII', params: [{ name: 'prices', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[7, 1, 5, 3, 6, 4]],
      [[1, 2, 3, 4, 5]],
      [[7, 6, 4, 3, 1]],
      [[1]],
      [[1, 2]],
      [[2, 1]],
      [[5, 5, 5]],
      [[1, 7, 2, 3, 6, 7, 6, 7]],
      [[3, 3, 5, 0, 0, 3, 1, 4]],
      [[2, 1, 2, 0, 1]],
      [[10, 1, 10, 1, 10]]
    ],
    solve: (prices) => {
      let ans = 0;
      for (let i = 1; i < prices.length; i++) if (prices[i] > prices[i - 1]) ans += prices[i] - prices[i - 1];
      return ans;
    }
  },
  {
    sr: 488,
    description: 'Given `prices`, you may complete as many transactions as you like, except after selling a stock you cannot buy on the next day (1-day cooldown). Return the maximum profit.',
    constraints: ['1 <= prices.length <= 5000'],
    hints: ['Track three states per day: `hold`, `sold` (just sold today), and `rest` (not holding, not sold today).'],
    executionSpec: { methodName: 'maxProfitCooldown', params: [{ name: 'prices', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 2, 3, 0, 2]],
      [[1]],
      [[1, 2]],
      [[2, 1]],
      [[1, 2, 4]],
      [[6, 1, 3, 2, 4, 7]],
      [[2, 1, 4]],
      [[1, 2, 3, 4, 5]],
      [[5, 4, 3, 2, 1]],
      [[1, 4, 2, 7]],
      [[3, 2, 6, 5, 0, 3]]
    ],
    solve: (prices) => {
      let hold = -Infinity, sold = 0, rest = 0;
      for (const p of prices) {
        const prevSold = sold;
        sold = hold + p;
        hold = Math.max(hold, rest - p);
        rest = Math.max(rest, prevSold);
      }
      return Math.max(sold, rest);
    }
  },
  {
    sr: 489,
    description: 'Given `prices` and transaction `fee` (paid once per buy+sell transaction), you may complete unlimited non-overlapping transactions. Return the maximum profit.',
    constraints: ['1 <= prices.length <= 5 * 10^4', '0 <= fee <= 5 * 10^4'],
    hints: ['Track `cash` (not holding) and `hold` (holding a stock): `cash = max(cash, hold + p - fee)`, `hold = max(hold, cash - p)`.'],
    executionSpec: { methodName: 'maxProfitWithFee', params: [{ name: 'prices', type: 'int[]' }, { name: 'fee', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 3, 2, 8, 4, 9], 2],
      [[1, 3, 7, 5, 10, 3], 3],
      [[1], 0],
      [[1, 5], 2],
      [[1, 5], 5],
      [[9, 8, 7, 1, 2], 3],
      [[1, 4, 6, 2, 8, 3, 10, 14], 3],
      [[2, 2, 2, 2], 1],
      [[1, 2, 3, 4, 5], 0],
      [[4, 5, 2, 4, 3, 3, 1, 2, 5, 4], 1],
      [[10, 1, 10], 2]
    ],
    solve: (prices, fee) => {
      let cash = 0, hold = -prices[0];
      for (let i = 1; i < prices.length; i++) {
        cash = Math.max(cash, hold + prices[i] - fee);
        hold = Math.max(hold, cash - prices[i]);
      }
      return cash;
    }
  },
  {
    sr: 490,
    description: 'Given `prices`, find the maximum profit you can achieve by completing at most two non-overlapping transactions.',
    constraints: ['1 <= prices.length <= 10^5'],
    hints: ['Maintain `buy1, sell1, buy2, sell2` state variables in a single O(n) pass.'],
    executionSpec: { methodName: 'maxProfitIII', params: [{ name: 'prices', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[3, 3, 5, 0, 0, 3, 1, 4]],
      [[1, 2, 3, 4, 5]],
      [[7, 6, 4, 3, 1]],
      [[1]],
      [[1, 2]],
      [[2, 1, 4, 5, 2, 9, 7]],
      [[1, 2, 4, 2, 5, 7, 2, 4, 9, 0]],
      [[6, 1, 3, 2, 4, 7]],
      [[10, 22, 5, 75, 65, 80]],
      [[2, 30, 15, 10, 8, 25, 80]],
      [[5, 5, 5]]
    ],
    solve: (prices) => {
      let b1 = -Infinity, s1 = 0, b2 = -Infinity, s2 = 0;
      for (const p of prices) {
        b1 = Math.max(b1, -p);
        s1 = Math.max(s1, b1 + p);
        b2 = Math.max(b2, s1 - p);
        s2 = Math.max(s2, b2 + p);
      }
      return s2;
    }
  },
  {
    sr: 491,
    description: 'Given an integer `k` and `prices`, find the maximum profit you can achieve with at most `k` non-overlapping transactions.',
    constraints: ['0 <= k <= 100', '0 <= prices.length <= 1000'],
    hints: ['Track `buy[t]` and `sell[t]` for `t = 1..k` (or sum all positive deltas if `2 * k >= prices.length`).'],
    executionSpec: { methodName: 'maxProfitIV', params: [{ name: 'k', type: 'int' }, { name: 'prices', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [2, [2, 4, 1]],
      [2, [3, 2, 6, 5, 0, 3]],
      [0, [1, 2, 3]],
      [2, []],
      [1, [1, 5, 3, 8]],
      [3, [3, 3, 5, 0, 0, 3, 1, 4]],
      [4, [1, 2, 3, 4, 5]],
      [2, [7, 6, 4, 3, 1]],
      [3, [2, 5, 7, 1, 4, 3, 1, 3]],
      [100, [1, 10, 2, 20]],
      [1, [7, 1, 5, 3, 6, 4]]
    ],
    solve: (k, prices) => {
      if (k === 0 || prices.length < 2) return 0;
      if (2 * k >= prices.length) {
        let ans = 0;
        for (let i = 1; i < prices.length; i++) if (prices[i] > prices[i - 1]) ans += prices[i] - prices[i - 1];
        return ans;
      }
      const buy = new Array(k + 1).fill(-Infinity), sell = new Array(k + 1).fill(0);
      for (const p of prices) {
        for (let t = 1; t <= k; t++) {
          buy[t] = Math.max(buy[t], sell[t - 1] - p);
          sell[t] = Math.max(sell[t], buy[t] + p);
        }
      }
      return sell[k];
    }
  },
  {
    sr: 492,
    description: 'Given an integer array `nums`, return the length of the longest strictly increasing subsequence.',
    constraints: ['1 <= nums.length <= 2500', '-10^4 <= nums[i] <= 10^4'],
    hints: ['Maintain `tails[]` with patience sorting (binary search for the leftmost element `>= x`) in O(n log n).'],
    executionSpec: { methodName: 'lengthOfLIS', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[10, 9, 2, 5, 3, 7, 101, 18]],
      [[0, 1, 0, 3, 2, 3]],
      [[7, 7, 7, 7, 7, 7, 7]],
      [[1]],
      [[5, 4, 3, 2, 1]],
      [[1, 2, 3, 4, 5]],
      [[4, 10, 4, 3, 8, 9]],
      [[1, 3, 6, 7, 9, 4, 10, 5, 6]],
      [[-2, -1]],
      [[3, 10, 2, 1, 20]],
      [[50, 3, 10, 7, 40, 80]]
    ],
    solve: (nums) => {
      const t = [];
      for (const x of nums) {
        let l = 0, r = t.length;
        while (l < r) { const m = (l + r) >> 1; if (t[m] < x) l = m + 1; else r = m; }
        t[l] = x;
      }
      return t.length;
    }
  },
  {
    sr: 493,
    description: 'Given an integer array `nums`, reconstruct and return the Longest Strictly Increasing Subsequence (when multiple LIS exist, break ties by choosing the earliest/first index achieving the maximum length).',
    constraints: ['1 <= nums.length <= 1000'],
    hints: ['Compute `dp[i]` (LIS ending at `i`) and `prev[i]` parent pointer updating only on strict `dp[j] + 1 > dp[i]`, then backtrack from the first max index.'],
    executionSpec: { methodName: 'printLIS', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[10, 9, 2, 5, 3, 7, 101, 18]],
      [[0, 8, 4, 12, 2, 10, 6, 14, 1, 9, 5, 13, 3, 11, 7, 15]],
      [[1]],
      [[5, 4, 3, 2, 1]],
      [[1, 2, 3, 4]],
      [[3, 10, 2, 1, 20]],
      [[50, 3, 10, 7, 40, 80]],
      [[7, 7, 7]],
      [[1, 3, 2, 4]],
      [[2, 5, 3, 7]],
      [[4, 10, 4, 3, 8, 9]]
    ],
    solve: (nums) => {
      const n = nums.length, dp = new Array(n).fill(1), prev = new Array(n).fill(-1);
      let bestI = 0;
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
          if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) { dp[i] = dp[j] + 1; prev[i] = j; }
        }
        if (dp[i] > dp[bestI]) bestI = i;
      }
      const res = [];
      for (let cur = bestI; cur !== -1; cur = prev[cur]) res.push(nums[cur]);
      return res.reverse();
    }
  },
  {
    sr: 494,
    description: 'Given a set of distinct positive integers `nums`, return the largest subset such that every pair `(si, sj)` satisfies `si % sj == 0` or `sj % si == 0`.',
    constraints: ['1 <= nums.length <= 1000', '1 <= nums[i] <= 2 * 10^9'],
    hints: ['Sort `nums` ascending, then run LIS-style DP checking `nums[i] % nums[j] === 0`.'],
    executionSpec: { methodName: 'largestDivisibleSubset', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int[]', judgeMode: 'unordered_array' },
    inputs: [
      [[1, 2, 3]],
      [[1, 2, 4, 8]],
      [[5]],
      [[3, 4, 16, 8]],
      [[1, 2, 3, 4, 6, 12]],
      [[5, 9, 18, 54, 108, 540, 90, 180, 360, 720]],
      [[2, 3, 5, 7]],
      [[4, 8, 10, 240]],
      [[1, 3, 9, 27]],
      [[2, 4, 6, 12, 24]],
      [[3, 6, 12, 18]]
    ],
    solve: (nums) => {
      const a = [...nums].sort((x, y) => x - y), n = a.length;
      const dp = new Array(n).fill(1), prev = new Array(n).fill(-1);
      let best = 0;
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
          if (a[i] % a[j] === 0 && dp[j] + 1 > dp[i]) { dp[i] = dp[j] + 1; prev[i] = j; }
        }
        if (dp[i] > dp[best]) best = i;
      }
      const res = [];
      for (let c = best; c !== -1; c = prev[c]) res.push(a[c]);
      return res.reverse();
    }
  },
  {
    sr: 495,
    description: 'Given an array of `words`, `wordA` is a predecessor of `wordB` iff inserting exactly one letter anywhere in `wordA` yields `wordB`. Return the length of the longest possible word chain.',
    constraints: ['1 <= words.length <= 1000', '1 <= words[i].length <= 16'],
    hints: ['Sort `words` by length ascending; for each word, delete each character `i` and look up `dp[predecessor] + 1` in a hash map.'],
    executionSpec: { methodName: 'longestStrChain', params: [{ name: 'words', type: 'string[]' }], returnType: 'int' },
    inputs: [
      [['a', 'b', 'ba', 'bca', 'bda', 'bdca']],
      [['xbc', 'pcxbcf', 'xb', 'cxbc', 'pcxbc']],
      [['abcd', 'dbqca']],
      [['a']],
      [['a', 'ab', 'abc', 'abcd']],
      [['bdca', 'bda', 'ca', 'dca', 'a']],
      [['ksqvsyq', 'ks', 'kss', 'czvh', 'zczpzvdhx', 'zczpzvh', 'zczpzvhx', 'zcpzvh', 'zczvh', 'gr', 'grukmj', 'ksqvsq', 'gruj', 'kssq', 'ksqsq', 'grukkmj', 'grukj', 'zczpzfvdhx', 'gru']],
      [['a', 'aa', 'aab', 'aabb', 'bbaac']],
      [['x', 'xy', 'xyz']],
      [['ab', 'cd', 'ef']],
      [['co', 'cod', 'code', 'coder']]
    ],
    solve: (words) => {
      const a = [...words].sort((x, y) => x.length - y.length), dp = new Map();
      let best = 1;
      for (const w of a) {
        let cur = 1;
        for (let i = 0; i < w.length; i++) {
          const p = w.slice(0, i) + w.slice(i + 1);
          if (dp.has(p)) cur = Math.max(cur, dp.get(p) + 1);
        }
        dp.set(w, cur);
        best = Math.max(best, cur);
      }
      return best;
    }
  },
  {
    sr: 496,
    description: 'Given an integer array `nums`, return the length of the longest bitonic subsequence (strictly increases then strictly decreases, or strictly monotonic).',
    constraints: ['1 <= nums.length <= 1000'],
    hints: ['Compute `lis[i]` from left-to-right and `lds[i]` from right-to-left; answer is `max(lis[i] + lds[i] - 1)`.'],
    executionSpec: { methodName: 'longestBitonicSeq', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 2, 5, 3, 2]],
      [[1, 11, 2, 10, 4, 5, 2, 1]],
      [[10, 20, 30]],
      [[30, 20, 10]],
      [[5]],
      [[1, 3, 5, 4, 2]],
      [[5, 5, 5]],
      [[10, 20, 15, 5]],
      [[1, 2, 3, 2, 1]],
      [[80, 60, 30, 40, 20, 10]],
      [[2, 1, 2, 3, 2, 1]]
    ],
    solve: (nums) => {
      const n = nums.length, lis = new Array(n).fill(1), lds = new Array(n).fill(1);
      for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) if (nums[j] < nums[i]) lis[i] = Math.max(lis[i], lis[j] + 1);
      for (let i = n - 1; i >= 0; i--) for (let j = n - 1; j > i; j--) if (nums[j] < nums[i]) lds[i] = Math.max(lds[i], lds[j] + 1);
      let best = 0;
      for (let i = 0; i < n; i++) best = Math.max(best, lis[i] + lds[i] - 1);
      return best;
    }
  },
  {
    sr: 497,
    description: 'Given an integer array `nums`, return the number of longest strictly increasing subsequences.',
    constraints: ['1 <= nums.length <= 2000'],
    hints: ['Maintain `len[i]` and `cnt[i]` for LIS ending at `i`; sum `cnt[i]` over all indices where `len[i] == maxLen`.'],
    executionSpec: { methodName: 'findNumberOfLIS', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 3, 5, 4, 7]],
      [[2, 2, 2, 2, 2]],
      [[1]],
      [[1, 2, 4, 3, 5, 4, 7, 2]],
      [[1, 2, 3, 4]],
      [[4, 3, 2, 1]],
      [[1, 3, 2, 4]],
      [[1, 1, 2, 2, 3, 3]],
      [[3, 1, 2]],
      [[10, 9, 2, 5, 3, 7, 101, 18]],
      [[1, 2, 1, 2]]
    ],
    solve: (nums) => {
      const n = nums.length, len = new Array(n).fill(1), cnt = new Array(n).fill(1);
      let mx = 1;
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
          if (nums[j] < nums[i]) {
            if (len[j] + 1 > len[i]) { len[i] = len[j] + 1; cnt[i] = cnt[j]; }
            else if (len[j] + 1 === len[i]) cnt[i] += cnt[j];
          }
        }
        mx = Math.max(mx, len[i]);
      }
      let ans = 0;
      for (let i = 0; i < n; i++) if (len[i] === mx) ans += cnt[i];
      return ans;
    }
  },
  {
    sr: 498,
    description: 'Given `envelopes` (`[width, height]`), one envelope fits into another iff both width and height are strictly greater. Return the maximum number of envelopes you can Russian-doll.',
    constraints: ['1 <= envelopes.length <= 10^5'],
    hints: ['Sort by `width` ascending and `height` descending (for ties), then compute LIS on `height`.'],
    executionSpec: { methodName: 'maxEnvelopes', params: [{ name: 'envelopes', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[5, 4], [6, 4], [6, 7], [2, 3]]],
      [[[1, 1], [1, 1], [1, 1]]],
      [[[4, 5], [4, 6], [6, 7], [2, 3], [1, 1]]],
      [[[1, 1]]],
      [[[1, 3], [3, 5], [6, 7], [6, 8], [8, 4], [9, 5]]],
      [[[2, 100], [3, 200], [4, 300], [5, 500], [5, 400], [5, 250], [6, 370], [6, 360], [7, 380]]],
      [[[1, 2], [2, 3], [3, 4]]],
      [[[1, 2], [1, 3], [1, 4]]],
      [[[10, 8], [1, 12], [6, 15], [2, 18]]],
      [[[3, 4], [2, 3], [4, 5], [1, 2]]],
      [[[5, 5], [4, 6], [6, 4]]]
    ],
    solve: (env) => {
      const a = [...env].sort((x, y) => x[0] - y[0] || y[1] - x[1]);
      const t = [];
      for (const [, h] of a) {
        let l = 0, r = t.length;
        while (l < r) { const m = (l + r) >> 1; if (t[m] < h) l = m + 1; else r = m; }
        t[l] = h;
      }
      return t.length;
    }
  },
  {
    sr: 499,
    description: 'Given an array `arr` of length `N` representing dimensions of `N - 1` matrices (the `i`-th matrix has dimensions `arr[i-1] x arr[i]`), return the minimum number of scalar multiplications needed to multiply the chain.',
    constraints: ['2 <= arr.length <= 100'],
    hints: ['Interval DP: `dp[i][j] = min over k in [i..j-1] of (dp[i][k] + dp[k+1][j] + arr[i-1]*arr[k]*arr[j])`.'],
    executionSpec: { methodName: 'matrixMultiplication', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[40, 20, 30, 10, 30]],
      [[10, 30, 5, 60]],
      [[10, 20, 30]],
      [[10, 20]],
      [[1, 2, 3, 4]],
      [[2, 1, 3, 4]],
      [[5, 10, 3, 12, 5, 50, 6]],
      [[10, 20, 30, 40, 30]],
      [[3, 4, 5, 6]],
      [[100, 1, 100]],
      [[2, 3, 4, 5, 6]]
    ],
    solve: (arr) => {
      const n = arr.length;
      const dp = Array.from({ length: n }, () => new Array(n).fill(0));
      for (let len = 2; len < n; len++) {
        for (let i = 1; i + len - 1 < n; i++) {
          const j = i + len - 1;
          dp[i][j] = Infinity;
          for (let k = i; k < j; k++) {
            dp[i][j] = Math.min(dp[i][j], dp[i][k] + dp[k + 1][j] + arr[i - 1] * arr[k] * arr[j]);
          }
        }
      }
      return n <= 2 ? 0 : dp[1][n - 1];
    }
  },
  {
    sr: 500,
    description: 'Given a wooden stick of length `n` and an array `cuts` of positions where you must make cuts (cost of each cut equals the current stick length being cut), return the minimum total cost of all cuts.',
    constraints: ['2 <= n <= 10^6', '1 <= cuts.length <= 100'],
    hints: ['Pad `cuts` with `0` and `n`, sort it, and run interval DP `dp[l][r] = min(dp[l][k] + dp[k][r] + c[r] - c[l])`.'],
    executionSpec: { methodName: 'minCostCutStick', params: [{ name: 'n', type: 'int' }, { name: 'cuts', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [7, [1, 3, 4, 5]],
      [9, [5, 6, 1, 4, 2]],
      [10, [5]],
      [10, [2, 4, 7]],
      [4, [1, 2, 3]],
      [6, [3]],
      [20, [1, 10, 15]],
      [8, [1, 5, 7]],
      [100, [25, 50, 75]],
      [5, [1, 4]],
      [12, [2, 6, 9]]
    ],
    solve: (n, cuts) => {
      const c = [0, ...[...cuts].sort((a, b) => a - b), n], m = c.length;
      const dp = Array.from({ length: m }, () => new Array(m).fill(0));
      for (let len = 2; len < m; len++) {
        for (let l = 0; l + len < m; l++) {
          const r = l + len;
          dp[l][r] = Infinity;
          for (let k = l + 1; k < r; k++) dp[l][r] = Math.min(dp[l][r], dp[l][k] + dp[k][r] + c[r] - c[l]);
        }
      }
      return dp[0][m - 1];
    }
  },
  {
    sr: 501,
    description: 'Given `n` balloons indexed `0..n-1` with values `nums`. Bursting balloon `i` earns `nums[i - 1] * nums[i] * nums[i + 1]` coins (out-of-bounds treated as `1`). Return the maximum coins obtainable by bursting all balloons wisely.',
    constraints: ['1 <= nums.length <= 300', '0 <= nums[i] <= 100'],
    hints: ['Pad `nums` with `1` at both ends and run interval DP choosing `k` as the LAST balloon burst in `(l, r)`.'],
    executionSpec: { methodName: 'maxCoins', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[3, 1, 5, 8]],
      [[1, 5]],
      [[5]],
      [[1, 2, 3]],
      [[9, 76, 64, 21]],
      [[0, 0, 0]],
      [[1, 1, 1]],
      [[3, 5, 2]],
      [[7, 9, 8, 0, 7]],
      [[2, 4, 6, 8]],
      [[10, 20]]
    ],
    solve: (nums) => {
      const a = [1, ...nums, 1], m = a.length;
      const dp = Array.from({ length: m }, () => new Array(m).fill(0));
      for (let len = 2; len < m; len++) {
        for (let l = 0; l + len < m; l++) {
          const r = l + len;
          for (let k = l + 1; k < r; k++) {
            dp[l][r] = Math.max(dp[l][r], dp[l][k] + dp[k][r] + a[l] * a[k] * a[r]);
          }
        }
      }
      return dp[0][m - 1];
    }
  },
  {
    sr: 502,
    description: 'Given a string `s`, partition `s` such that every substring is a palindrome. Return the minimum cuts needed for a palindrome partitioning of `s`.',
    constraints: ['1 <= s.length <= 2000', 'Lowercase English letters'],
    hints: ['Precompute palindrome table (or expand around centers) and update `cuts[r] = min(cuts[r], l == 0 ? 0 : cuts[l - 1] + 1)` whenever `s[l..r]` is a palindrome.'],
    executionSpec: { methodName: 'minCut', params: [{ name: 's', type: 'string' }], returnType: 'int' },
    inputs: [
      ['aab'],
      ['a'],
      ['ab'],
      ['aa'],
      ['aba'],
      ['ababbbabbababa'],
      ['abcba'],
      ['abcdef'],
      ['cdd'],
      ['bb'],
      ['noonabbad']
    ],
    solve: (s) => {
      const n = s.length;
      const cuts = Array.from({ length: n }, (_, i) => i);
      for (let mid = 0; mid < n; mid++) {
        for (const [o1, o2] of [[0, 0], [0, 1]]) {
          let l = mid + o1, r = mid + o2;
          while (l >= 0 && r < n && s[l] === s[r]) {
            cuts[r] = l === 0 ? 0 : Math.min(cuts[r], cuts[l - 1] + 1);
            l--; r++;
          }
        }
      }
      return cuts[n - 1];
    }
  }
];
