/**
 * Batch 9 (sr 371..425): Graphs (Traversals, Grids, Cycles, Topo, Shortest Paths, MST, DSU, Bridges/SCC)
 * Each problem includes >= 11 verified test cases and a reference solver.
 */

module.exports = [
  {
    sr: 371,
    description: 'Given a connected undirected graph represented as an adjacency list `adj` of `V` vertices (`0..V-1`), return the Breadth First Traversal (BFS) starting from vertex `0` visiting neighbors in the given adjacency list order.',
    constraints: ['1 <= adj.length <= 10^4'],
    hints: ['Use a FIFO queue initialized with `0` and a boolean `visited` array.'],
    executionSpec: { methodName: 'bfsOfGraph', params: [{ name: 'adj', type: 'int[][]' }], returnType: 'int[]' },
    inputs: [
      [[[1, 2, 3], [0], [0, 4], [0], [2]]],
      [[[1, 2], [0, 2], [0, 1, 3, 4], [2], [2]]],
      [[[]]],
      [[[1], [0, 2], [1, 3], [2]]],
      [[[1, 2], [0], [0]]],
      [[[1, 3], [0, 2], [1, 3], [0, 2]]],
      [[[1, 2, 4], [0], [0, 3], [2], [0]]],
      [[[1], [0]]],
      [[[1, 2], [0, 3], [0, 4], [1], [2]]],
      [[[2, 1], [0], [0]]],
      [[[1, 2, 3], [0, 4], [0, 4], [0, 4], [1, 2, 3]]]
    ],
    solve: (adj) => {
      const vis = new Array(adj.length).fill(false), q = [0], res = [];
      vis[0] = true;
      while (q.length) {
        const u = q.shift();
        res.push(u);
        for (const v of adj[u]) if (!vis[v]) { vis[v] = true; q.push(v); }
      }
      return res;
    }
  },
  {
    sr: 372,
    description: 'Given a connected undirected graph represented by adjacency list `adj`, return the Depth First Traversal (DFS) starting from vertex `0` visiting neighbors in adjacency list order.',
    constraints: ['1 <= adj.length <= 10^4'],
    hints: ['Run recursive DFS starting from `0`, marking each vertex visited upon entry.'],
    executionSpec: { methodName: 'dfsOfGraph', params: [{ name: 'adj', type: 'int[][]' }], returnType: 'int[]' },
    inputs: [
      [[[2, 3, 1], [0], [0, 4], [0], [2]]],
      [[[1, 2], [0, 2], [0, 1, 3, 4], [2], [2]]],
      [[[]]],
      [[[1], [0, 2], [1, 3], [2]]],
      [[[1, 2], [0], [0]]],
      [[[1, 3], [0, 2], [1, 3], [0, 2]]],
      [[[1, 2, 4], [0], [0, 3], [2], [0]]],
      [[[1], [0]]],
      [[[1, 2], [0, 3], [0, 4], [1], [2]]],
      [[[2, 1], [0], [0]]],
      [[[1, 2, 3], [0, 4], [0, 4], [0, 4], [1, 2, 3]]]
    ],
    solve: (adj) => {
      const vis = new Array(adj.length).fill(false), res = [];
      const dfs = (u) => { vis[u] = true; res.push(u); for (const v of adj[u]) if (!vis[v]) dfs(v); };
      dfs(0);
      return res;
    }
  },
  {
    sr: 373,
    description: 'Given a bi-directional graph with `n` vertices (`0..n-1`) and `edges`, determine if there is a valid path from `source` to `destination`.',
    constraints: ['1 <= n <= 2 * 10^5', '0 <= edges.length <= 2 * 10^5'],
    hints: ['Build adjacency list (or Union-Find) and check if `source` and `destination` are in the same connected component.'],
    executionSpec: { methodName: 'validPath', params: [{ name: 'n', type: 'int' }, { name: 'edges', type: 'int[][]' }, { name: 'source', type: 'int' }, { name: 'destination', type: 'int' }], returnType: 'bool' },
    inputs: [
      [3, [[0, 1], [1, 2], [2, 0]], 0, 2],
      [6, [[0, 1], [0, 2], [3, 5], [5, 4], [4, 3]], 0, 5],
      [1, [], 0, 0],
      [2, [], 0, 1],
      [4, [[0, 1], [1, 2], [2, 3]], 0, 3],
      [4, [[0, 1], [2, 3]], 0, 3],
      [5, [[0, 4]], 0, 4],
      [5, [[0, 1], [1, 2], [3, 4]], 1, 2],
      [4, [[0, 1], [1, 2]], 2, 0],
      [3, [[0, 2]], 0, 1],
      [6, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]], 0, 5]
    ],
    solve: (n, edges, src, dst) => {
      const adj = Array.from({ length: n }, () => []);
      for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
      const vis = new Array(n).fill(false), q = [src]; vis[src] = true;
      while (q.length) {
        const u = q.shift();
        if (u === dst) return true;
        for (const v of adj[u]) if (!vis[v]) { vis[v] = true; q.push(v); }
      }
      return false;
    }
  },
  {
    sr: 374,
    description: 'There are `n` cities. Given an `n x n` adjacency matrix `isConnected` where `isConnected[i][j] == 1` means cities `i` and `j` are directly connected, return the total number of provinces (connected components).',
    constraints: ['1 <= n <= 200', 'isConnected[i][i] == 1'],
    hints: ['Run DFS/BFS from every unvisited city `i` and increment the province count per traversal.'],
    executionSpec: { methodName: 'findCircleNum', params: [{ name: 'isConnected', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[1, 1, 0], [1, 1, 0], [0, 0, 1]]],
      [[[1, 0, 0], [0, 1, 0], [0, 0, 1]]],
      [[[1]]],
      [[[1, 1], [1, 1]]],
      [[[1, 0], [0, 1]]],
      [[[1, 1, 0, 0], [1, 1, 1, 0], [0, 1, 1, 0], [0, 0, 0, 1]]],
      [[[1, 0, 0, 1], [0, 1, 1, 0], [0, 1, 1, 1], [1, 0, 1, 1]]],
      [[[1, 1, 1], [1, 1, 1], [1, 1, 1]]],
      [[[1, 0, 1], [0, 1, 0], [1, 0, 1]]],
      [[[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]],
      [[[1, 1, 0, 0], [1, 1, 0, 0], [0, 0, 1, 1], [0, 0, 1, 1]]]
    ],
    solve: (g) => {
      const n = g.length, vis = new Array(n).fill(false);
      let cnt = 0;
      const dfs = (u) => { vis[u] = true; for (let v = 0; v < n; v++) if (g[u][v] && !vis[v]) dfs(v); };
      for (let i = 0; i < n; i++) if (!vis[i]) { cnt++; dfs(i); }
      return cnt;
    }
  },
  {
    sr: 375,
    description: 'Given a reference of a `node` in a connected undirected graph, return a deep copy (clone) of the graph.',
    constraints: ['0 <= number of nodes <= 100'],
    hints: ['Maintain a hash map `originalNode -> clonedNode` during DFS or BFS.'],
    executionSpec: { mode: 'clone_graph', methodName: 'cloneGraph', params: [{ name: 'node', type: 'graphnode' }], returnType: 'graphnode' },
    inputs: [
      [[[2, 4], [1, 3], [2, 4], [1, 3]]],
      [[[]]],
      [[]],
      [[[2], [1]]],
      [[[2, 3], [1, 3], [1, 2]]],
      [[[2], [1, 3], [2]]],
      [[[2, 3, 4], [1], [1], [1]]],
      [[[2, 5], [1, 3], [2, 4], [3, 5], [1, 4]]],
      [[[2, 3], [1, 4], [1, 4], [2, 3]]],
      [[[2], [1, 3], [2, 4], [3]]],
      [[[2, 3, 4], [1, 3], [1, 2, 4], [1, 3]]]
    ],
    solve: (node, { Node }) => {
      if (!node) return null;
      const mp = new Map();
      const dfs = (u) => {
        if (mp.has(u)) return mp.get(u);
        const c = new Node(u.val);
        mp.set(u, c);
        c.neighbors = (u.neighbors || []).map(dfs);
        return c;
      };
      return dfs(node);
    }
  },
  {
    sr: 376,
    description: 'Given an undirected graph `graph` where `graph[u]` is an array of nodes adjacent to `u`, return `true` if and only if it is bipartite (2-colorable).',
    constraints: ['1 <= graph.length <= 100'],
    hints: ['Run BFS/DFS 2-coloring (`0` and `1`) across all components; return `false` if any edge connects two same-colored nodes.'],
    executionSpec: { methodName: 'isBipartite', params: [{ name: 'graph', type: 'int[][]' }], returnType: 'bool' },
    inputs: [
      [[[1, 2, 3], [0, 2], [0, 1, 3], [0, 2]]],
      [[[1, 3], [0, 2], [1, 3], [0, 2]]],
      [[[]]],
      [[[1], [0]]],
      [[[1, 2], [0, 2], [0, 1]]],
      [[[1], [0], [3], [2]]],
      [[[1, 2], [0, 3], [0, 3], [1, 2]]],
      [[[1, 4], [0, 2], [1, 3], [2, 4], [3, 0]]],
      [[[1], [0, 2], [1, 3], [2, 4], [3]]],
      [[[3], [2, 4], [1], [0, 4], [1, 3]]],
      [[[1, 2, 3], [0], [0], [0]]]
    ],
    solve: (g) => {
      const n = g.length, col = new Array(n).fill(-1);
      for (let i = 0; i < n; i++) {
        if (col[i] !== -1) continue;
        col[i] = 0; const q = [i];
        while (q.length) {
          const u = q.shift();
          for (const v of g[u]) {
            if (col[v] === -1) { col[v] = col[u] ^ 1; q.push(v); }
            else if (col[v] === col[u]) return false;
          }
        }
      }
      return true;
    }
  },
  {
    sr: 377,
    description: 'Given an `m x n` integer grid `image`, starting coordinates `(sr, sc)`, and `color`, perform a flood fill starting at `(sr, sc)` replacing all 4-directionally connected pixels of the original color with `color`.',
    constraints: ['1 <= m, n <= 50'],
    hints: ['If `image[sr][sc] === color`, return immediately; otherwise run DFS/BFS replacing connected cells of `origColor`.'],
    executionSpec: { methodName: 'floodFill', params: [{ name: 'image', type: 'int[][]' }, { name: 'sr', type: 'int' }, { name: 'sc', type: 'int' }, { name: 'color', type: 'int' }], returnType: 'int[][]' },
    inputs: [
      [[[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2],
      [[[0, 0, 0], [0, 0, 0]], 0, 0, 0],
      [[[0, 0, 0], [0, 1, 1]], 1, 1, 1],
      [[[1]], 0, 0, 5],
      [[[1, 2, 1], [2, 2, 2], [1, 2, 1]], 1, 1, 9],
      [[[0, 0, 0], [0, 1, 0]], 1, 1, 2],
      [[[3, 3], [3, 1]], 0, 0, 7],
      [[[1, 0, 1], [0, 1, 0], [1, 0, 1]], 1, 1, 4],
      [[[2, 2, 2], [2, 2, 2]], 0, 2, 5],
      [[[1, 2, 3], [4, 5, 6]], 0, 1, 8],
      [[[5, 5, 1], [5, 1, 1], [1, 1, 5]], 2, 0, 3]
    ],
    solve: (img, sr, sc, color) => {
      const g = img.map(r => [...r]), orig = g[sr][sc];
      if (orig === color) return g;
      const m = g.length, n = g[0].length;
      const dfs = (r, c) => {
        if (r < 0 || r >= m || c < 0 || c >= n || g[r][c] !== orig) return;
        g[r][c] = color;
        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
      };
      dfs(sr, sc);
      return g;
    }
  },
  {
    sr: 378,
    description: 'Given an `m x n` binary matrix `grid` (`1` = land, `0` = water), return the maximum area of an island (4-directionally connected `1`s), or `0` if there is no island.',
    constraints: ['1 <= m, n <= 50'],
    hints: ['Run DFS/BFS on each unvisited `1` cell, summing connected `1`s and marking them `0`.'],
    executionSpec: { methodName: 'maxAreaOfIsland', params: [{ name: 'grid', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[0,0,1,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,1,1,1,0,0,0],[0,1,1,0,1,0,0,0,0,0,0,0,0],[0,1,0,0,1,1,0,0,1,0,1,0,0],[0,1,0,0,1,1,0,0,1,1,1,0,0],[0,0,0,0,0,0,0,0,0,0,1,0,0],[0,0,0,0,0,0,0,1,1,1,0,0,0],[0,0,0,0,0,0,0,1,1,0,0,0,0]]],
      [[[0, 0, 0, 0, 0, 0, 0, 0]]],
      [[[1]]],
      [[[1, 1], [1, 1]]],
      [[[1, 0, 1], [0, 1, 0], [1, 0, 1]]],
      [[[1, 1, 0], [0, 1, 0], [0, 1, 1]]],
      [[[0, 1], [1, 0]]],
      [[[1, 1, 1, 1]]],
      [[[1], [1], [1]]],
      [[[0, 0], [0, 0]]],
      [[[1, 0, 1, 1], [1, 0, 1, 1]]]
    ],
    solve: (grid) => {
      const g = grid.map(r => [...r]), m = g.length, n = g[0].length;
      const dfs = (r, c) => {
        if (r < 0 || r >= m || c < 0 || c >= n || g[r][c] !== 1) return 0;
        g[r][c] = 0;
        return 1 + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1);
      };
      let best = 0;
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (g[i][j] === 1) best = Math.max(best, dfs(i, j));
      return best;
    }
  },
  {
    sr: 379,
    description: 'Given an `m x n` 2D binary grid `grid` of `"1"`s (land) and `"0"`s (water), return the number of islands (connected horizontally/vertically).',
    constraints: ['1 <= m, n <= 300'],
    hints: ['Count DFS/BFS components starting from each unvisited `"1"` cell.'],
    executionSpec: { methodName: 'numIslands', params: [{ name: 'grid', type: 'char[][]' }], returnType: 'int' },
    inputs: [
      [[['1','1','1','1','0'],['1','1','0','1','0'],['1','1','0','0','0'],['0','0','0','0','0']]],
      [[['1','1','0','0','0'],['1','1','0','0','0'],['0','0','1','0','0'],['0','0','0','1','1']]],
      [[['0']]],
      [[['1']]],
      [[['1','0','1'],['0','1','0'],['1','0','1']]],
      [[['1','1'],['1','1']]],
      [[['0','0'],['0','0']]],
      [[['1','0','1','0','1']]],
      [[['1'],['0'],['1']]],
      [[['1','1','1'],['0','1','0'],['1','1','1']]],
      [[['1','0'],['0','1']]]
    ],
    solve: (grid) => {
      const g = grid.map(r => [...r]), m = g.length, n = g[0].length;
      const dfs = (r, c) => {
        if (r < 0 || r >= m || c < 0 || c >= n || g[r][c] !== '1') return;
        g[r][c] = '0';
        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
      };
      let cnt = 0;
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (g[i][j] === '1') { cnt++; dfs(i, j); }
      return cnt;
    }
  },
  {
    sr: 380,
    description: 'In an `m x n` grid, `0` is empty, `1` is a fresh orange, `2` is a rotten orange. Every minute, fresh oranges adjacent to rotten ones rot. Return the minimum minutes until no fresh orange remains, or `-1` if impossible.',
    constraints: ['1 <= m, n <= 10'],
    hints: ['Run multi-source BFS starting with all initially rotten oranges in the queue, counting minutes per BFS level.'],
    executionSpec: { methodName: 'orangesRotting', params: [{ name: 'grid', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[2, 1, 1], [1, 1, 0], [0, 1, 1]]],
      [[[2, 1, 1], [0, 1, 1], [1, 0, 1]]],
      [[[0, 2]]],
      [[[0]]],
      [[[1]]],
      [[[2, 2], [2, 2]]],
      [[[2, 1, 1], [1, 1, 1], [1, 1, 2]]],
      [[[1, 2]]],
      [[[2, 0, 1]]],
      [[[0, 0, 0], [0, 0, 0]]],
      [[[2, 1, 0, 1, 2]]]
    ],
    solve: (grid) => {
      const g = grid.map(r => [...r]), m = g.length, n = g[0].length;
      let q = [], fresh = 0, mins = 0;
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
        if (g[i][j] === 2) q.push([i, j]);
        else if (g[i][j] === 1) fresh++;
      }
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      while (q.length && fresh > 0) {
        const nxt = [];
        for (const [r, c] of q) {
          for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && g[nr][nc] === 1) {
              g[nr][nc] = 2; fresh--; nxt.push([nr, nc]);
            }
          }
        }
        q = nxt; mins++;
      }
      return fresh === 0 ? mins : -1;
    }
  },
  {
    sr: 381,
    description: 'Given an `m x n` binary matrix `mat`, return a matrix of the same size where each cell contains the distance to the nearest `0` (4-directional Manhattan distance).',
    constraints: ['1 <= m, n <= 10^4', 'At least one 0 exists in mat'],
    hints: ['Enqueue all `0` cells initially with distance `0` and run multi-source BFS.'],
    executionSpec: { methodName: 'updateMatrix', params: [{ name: 'mat', type: 'int[][]' }], returnType: 'int[][]' },
    inputs: [
      [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]],
      [[[0, 0, 0], [0, 1, 0], [1, 1, 1]]],
      [[[0]]],
      [[[0, 1], [1, 1]]],
      [[[1, 1, 1], [1, 0, 1], [1, 1, 1]]],
      [[[1, 1, 0]]],
      [[[1], [1], [0]]],
      [[[0, 1, 1, 1]]],
      [[[1, 0, 1], [0, 1, 0], [1, 0, 1]]],
      [[[0, 0], [0, 0]]],
      [[[1, 1, 1], [1, 1, 1], [1, 1, 0]]]
    ],
    solve: (mat) => {
      const m = mat.length, n = mat[0].length;
      const dist = Array.from({ length: m }, () => new Array(n).fill(-1));
      const q = [];
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (mat[i][j] === 0) { dist[i][j] = 0; q.push([i, j]); }
      let head = 0;
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      while (head < q.length) {
        const [r, c] = q[head++];
        for (const [dr, dc] of dirs) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < m && nc >= 0 && nc < n && dist[nr][nc] === -1) {
            dist[nr][nc] = dist[r][c] + 1; q.push([nr, nc]);
          }
        }
      }
      return dist;
    }
  },
  {
    sr: 382,
    description: 'Given an `m x n` matrix `board` containing `X` and `O`, capture all regions surrounded by `X` in-place by flipping surrounded `O`s into `X`s (any `O` connected to the border cannot be captured).',
    constraints: ['1 <= m, n <= 200'],
    hints: ['Start DFS/BFS from every border `O`, marking safe cells as `#`; flip remaining `O` -> `X` and `#` -> `O`.'],
    executionSpec: { mode: 'in_place', methodName: 'solveRegions', params: [{ name: 'board', type: 'char[][]' }], returnType: 'void' },
    inputs: [
      [[['X', 'X', 'X', 'X'], ['X', 'O', 'O', 'X'], ['X', 'X', 'O', 'X'], ['X', 'O', 'X', 'X']]],
      [[['X']]],
      [[['O']]],
      [[['X', 'O', 'X'], ['O', 'O', 'O'], ['X', 'O', 'X']]],
      [[['X', 'X', 'X'], ['X', 'O', 'X'], ['X', 'X', 'X']]],
      [[['O', 'O'], ['O', 'O']]],
      [[['X', 'X', 'X', 'X'], ['X', 'O', 'X', 'X'], ['X', 'O', 'O', 'X'], ['X', 'X', 'X', 'X']]],
      [[['X', 'X'], ['X', 'X']]],
      [[['O', 'X', 'O'], ['X', 'O', 'X'], ['O', 'X', 'O']]],
      [[['X', 'X', 'X', 'X'], ['X', 'O', 'O', 'O'], ['X', 'X', 'X', 'X']]],
      [[['X', 'O', 'X', 'X'], ['X', 'O', 'X', 'X'], ['X', 'X', 'O', 'X'], ['X', 'X', 'X', 'X']]]
    ],
    solve: (b) => {
      const m = b.length, n = b[0].length;
      const dfs = (r, c) => {
        if (r < 0 || r >= m || c < 0 || c >= n || b[r][c] !== 'O') return;
        b[r][c] = '#';
        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
      };
      for (let i = 0; i < m; i++) { dfs(i, 0); dfs(i, n - 1); }
      for (let j = 0; j < n; j++) { dfs(0, j); dfs(m - 1, j); }
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) b[i][j] = b[i][j] === '#' ? 'O' : 'X';
    }
  },
  {
    sr: 383,
    description: 'Given an `m x n` binary matrix `grid` (`0` = sea, `1` = land), return the number of land cells from which we cannot walk off the boundary of the grid.',
    constraints: ['1 <= m, n <= 500'],
    hints: ['Flood-fill from all boundary `1` cells marking them `0`, then count the remaining `1`s.'],
    executionSpec: { methodName: 'numEnclaves', params: [{ name: 'grid', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[0, 0, 0, 0], [1, 0, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]],
      [[[0, 1, 1, 0], [0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 0, 0]]],
      [[[1]]],
      [[[0]]],
      [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]],
      [[[1, 1, 1], [1, 0, 1], [1, 1, 1]]],
      [[[0, 0, 0, 0], [0, 1, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]],
      [[[0, 1, 0], [1, 1, 1], [0, 1, 0]]],
      [[[0, 0, 0, 0, 0], [0, 1, 0, 1, 0], [0, 0, 1, 0, 0], [0, 0, 0, 0, 0]]],
      [[[1, 0, 0], [0, 1, 0], [0, 0, 1]]],
      [[[0, 0], [0, 0]]]
    ],
    solve: (grid) => {
      const g = grid.map(r => [...r]), m = g.length, n = g[0].length;
      const dfs = (r, c) => {
        if (r < 0 || r >= m || c < 0 || c >= n || g[r][c] !== 1) return;
        g[r][c] = 0; dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
      };
      for (let i = 0; i < m; i++) { dfs(i, 0); dfs(i, n - 1); }
      for (let j = 0; j < n; j++) { dfs(0, j); dfs(m - 1, j); }
      let cnt = 0;
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) cnt += g[i][j];
      return cnt;
    }
  },
  {
    sr: 384,
    description: 'Given an `n x n` binary matrix `grid`, return the length (number of visited cells) of the shortest 8-directional clear path (cells with value `0`) from `(0, 0)` to `(n-1, n-1)`, or `-1` if none exists.',
    constraints: ['1 <= n <= 100'],
    hints: ['Run BFS across all 8 directions starting from `(0, 0)` if `grid[0][0] === 0`.'],
    executionSpec: { methodName: 'shortestPathBinaryMatrix', params: [{ name: 'grid', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[0, 1], [1, 0]]],
      [[[0, 0, 0], [1, 1, 0], [1, 1, 0]]],
      [[[1, 0, 0], [1, 1, 0], [1, 1, 0]]],
      [[[0]]],
      [[[1]]],
      [[[0, 0, 0], [1, 1, 0], [1, 1, 1]]],
      [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]],
      [[[0, 1, 1], [1, 0, 1], [1, 1, 0]]],
      [[[0, 0], [0, 0]]],
      [[[0, 1, 0, 0], [0, 1, 0, 1], [0, 0, 1, 0], [1, 1, 1, 0]]],
      [[[0, 0, 1], [1, 0, 1], [1, 0, 0]]]
    ],
    solve: (grid) => {
      const n = grid.length;
      if (grid[0][0] !== 0 || grid[n - 1][n - 1] !== 0) return -1;
      if (n === 1) return 1;
      const vis = Array.from({ length: n }, () => new Array(n).fill(false));
      const q = [[0, 0, 1]]; vis[0][0] = true;
      let head = 0;
      while (head < q.length) {
        const [r, c, d] = q[head++];
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < n && nc >= 0 && nc < n && !vis[nr][nc] && grid[nr][nc] === 0) {
            if (nr === n - 1 && nc === n - 1) return d + 1;
            vis[nr][nc] = true; q.push([nr, nc, d + 1]);
          }
        }
      }
      return -1;
    }
  },
  {
    sr: 385,
    description: 'Given an `n x n` integer matrix `grid` where `grid[i][j]` is elevation, at time `t` water depth is `t` everywhere and you can swim between 4-adjacent cells of elevation `<= t`. Return the minimum time to reach `(n-1, n-1)` from `(0, 0)`.',
    constraints: ['1 <= n <= 50', '0 <= grid[i][j] < n^2'],
    hints: ['Use Dijkstra (min-heap) minimizing the maximum elevation along the path from `(0, 0)` to `(n-1, n-1)`.'],
    executionSpec: { methodName: 'swimInWater', params: [{ name: 'grid', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[0, 2], [1, 3]]],
      [[[0,1,2,3,4],[24,23,22,21,5],[12,13,14,15,16],[11,17,18,19,20],[10,9,8,7,6]]],
      [[[0]]],
      [[[3, 2], [0, 1]]],
      [[[0, 1], [2, 3]]],
      [[[0, 5, 1], [2, 4, 3], [6, 7, 8]]],
      [[[10, 12, 4, 6], [9, 11, 3, 5], [1, 7, 13, 8], [2, 0, 15, 14]]],
      [[[0, 1, 2], [3, 4, 5], [6, 7, 8]]],
      [[[5, 4], [3, 2]]],
      [[[0, 3, 2], [1, 4, 5], [6, 7, 1]]],
      [[[2, 0], [1, 3]]]
    ],
    solve: (g) => {
      const n = g.length;
      const dist = Array.from({ length: n }, () => new Array(n).fill(Infinity));
      dist[0][0] = g[0][0];
      const pq = [[g[0][0], 0, 0]];
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      while (pq.length) {
        pq.sort((a, b) => a[0] - b[0]);
        const [d, r, c] = pq.shift();
        if (r === n - 1 && c === n - 1) return d;
        if (d > dist[r][c]) continue;
        for (const [dr, dc] of dirs) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
            const nd = Math.max(d, g[nr][nc]);
            if (nd < dist[nr][nc]) { dist[nr][nc] = nd; pq.push([nd, nr, nc]); }
          }
        }
      }
      return -1;
    }
  },
  {
    sr: 386,
    description: 'You are given an `n x n` binary matrix `grid`. You are allowed to change at most one `0` to be `1`. Return the size of the largest island in `grid` after applying this operation.',
    constraints: ['1 <= n <= 500'],
    hints: ['Label each island with a unique ID `2..k` and store `area[id]`. Then for every `0` cell, sum unique neighbor island areas + `1`.'],
    executionSpec: { methodName: 'largestIsland', params: [{ name: 'grid', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[1, 0], [0, 1]]],
      [[[1, 1], [1, 0]]],
      [[[1, 1], [1, 1]]],
      [[[0, 0], [0, 0]]],
      [[[0]]],
      [[[1]]],
      [[[1, 0, 1], [0, 0, 0], [1, 0, 1]]],
      [[[1, 0, 1], [1, 0, 1], [0, 1, 0]]],
      [[[0, 1, 0], [1, 0, 1], [0, 1, 0]]],
      [[[1, 1, 0], [1, 0, 1], [0, 1, 1]]],
      [[[0, 0, 1], [0, 0, 0], [1, 0, 0]]]
    ],
    solve: (grid) => {
      const n = grid.length, g = grid.map(r => [...r]);
      const area = new Map();
      let id = 2, best = 0;
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      const dfs = (r, c, curId) => {
        if (r < 0 || r >= n || c < 0 || c >= n || g[r][c] !== 1) return 0;
        g[r][c] = curId;
        return 1 + dfs(r + 1, c, curId) + dfs(r - 1, c, curId) + dfs(r, c + 1, curId) + dfs(r, c - 1, curId);
      };
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        if (g[i][j] === 1) { const a = dfs(i, j, id); area.set(id, a); best = Math.max(best, a); id++; }
      }
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        if (g[i][j] === 0) {
          const seen = new Set(); let s = 1;
          for (const [dr, dc] of dirs) {
            const nr = i + dr, nc = j + dc;
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && g[nr][nc] > 1 && !seen.has(g[nr][nc])) {
              seen.add(g[nr][nc]); s += area.get(g[nr][nc]);
            }
          }
          best = Math.max(best, s);
        }
      }
      return best;
    }
  },
  {
    sr: 387,
    description: 'Given an undirected graph with `V` vertices (`0..V-1`) and `edges`, return `true` if the graph contains a cycle, otherwise `false`.',
    constraints: ['1 <= V <= 10^5'],
    hints: ['Run DFS passing `(node, parent)` (or Union-Find): a back-edge to a visited node other than `parent` indicates a cycle.'],
    executionSpec: { methodName: 'hasCycleUndirected', params: [{ name: 'V', type: 'int' }, { name: 'edges', type: 'int[][]' }], returnType: 'bool' },
    inputs: [
      [5, [[0, 1], [1, 2], [1, 4], [2, 3], [3, 4]]],
      [4, [[0, 1], [1, 2], [2, 3]]],
      [3, [[0, 1], [1, 2], [2, 0]]],
      [1, []],
      [2, [[0, 1]]],
      [4, [[0, 1], [2, 3]]],
      [5, [[0, 1], [2, 3], [3, 4], [4, 2]]],
      [3, []],
      [4, [[0, 1], [0, 2], [0, 3]]],
      [4, [[0, 1], [0, 2], [1, 2], [2, 3]]],
      [6, [[0, 1], [1, 2], [3, 4], [4, 5]]]
    ],
    solve: (V, edges) => {
      const p = Array.from({ length: V }, (_, i) => i);
      const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));
      for (const [u, v] of edges) {
        const pu = find(u), pv = find(v);
        if (pu === pv) return true;
        p[pu] = pv;
      }
      return false;
    }
  },
  {
    sr: 388,
    description: 'Given a directed graph with `V` vertices (`0..V-1`) and `edges` (`[u, v]` means `u -> v`), return `true` if the graph contains a cycle, otherwise `false`.',
    constraints: ['1 <= V <= 10^5'],
    hints: ['Use 3-color DFS (`0` unvisited, `1` on current recursion stack, `2` finished) or Kahn\'s BFS topological count.'],
    executionSpec: { methodName: 'hasCycleDirected', params: [{ name: 'V', type: 'int' }, { name: 'edges', type: 'int[][]' }], returnType: 'bool' },
    inputs: [
      [4, [[0, 1], [1, 2], [2, 3], [3, 1]]],
      [4, [[0, 1], [1, 2], [2, 3]]],
      [2, [[0, 1], [1, 0]]],
      [2, [[0, 1]]],
      [1, [[0, 0]]],
      [1, []],
      [4, [[0, 1], [0, 2], [1, 3], [2, 3]]],
      [3, [[0, 1], [1, 2], [2, 0]]],
      [5, [[0, 1], [2, 3], [3, 4], [4, 2]]],
      [5, [[0, 1], [1, 2], [3, 4]]],
      [3, [[1, 2], [2, 1]]]
    ],
    solve: (V, edges) => {
      const adj = Array.from({ length: V }, () => []), ind = new Array(V).fill(0);
      for (const [u, v] of edges) { adj[u].push(v); ind[v]++; }
      const q = []; for (let i = 0; i < V; i++) if (ind[i] === 0) q.push(i);
      let vis = 0;
      while (q.length) {
        const u = q.shift(); vis++;
        for (const v of adj[u]) if (--ind[v] === 0) q.push(v);
      }
      return vis !== V;
    }
  },
  {
    sr: 389,
    description: 'Given a directed graph `graph` where `graph[i]` is outgoing neighbors of node `i`, return a sorted array of all eventual safe nodes (nodes from which every path leads to a terminal node with no cycles).',
    constraints: ['1 <= graph.length <= 10^4'],
    hints: ['Reverse the graph and run Kahn\'s algorithm starting from nodes with out-degree `0` in the original graph (or 3-color DFS).'],
    executionSpec: { methodName: 'eventualSafeNodes', params: [{ name: 'graph', type: 'int[][]' }], returnType: 'int[]' },
    inputs: [
      [[[1, 2], [2, 3], [5], [0], [5], [], []]],
      [[[1, 2, 3, 4], [1, 2], [3, 4], [0, 4], []]],
      [[[]]],
      [[[0]]],
      [[[1], [2], []]],
      [[[1], [0], []]],
      [[[1, 2], [2], [0], []]],
      [[[], [0], [1], [2]]],
      [[[1], [2], [0, 3], []]],
      [[[1, 2], [3], [3], []]],
      [[[1], [2], [3], [1]]]
    ],
    solve: (g) => {
      const n = g.length, st = new Array(n).fill(0);
      const safe = (u) => {
        if (st[u] !== 0) return st[u] === 2;
        st[u] = 1;
        for (const v of g[u]) if (!safe(v)) return false;
        st[u] = 2;
        return true;
      };
      const res = [];
      for (let i = 0; i < n; i++) if (safe(i)) res.push(i);
      return res;
    }
  },
  {
    sr: 390,
    description: 'Given a Directed Acyclic Graph (DAG) with `V` vertices (`0..V-1`) and directed `edges`, return any valid topological ordering of the vertices.',
    constraints: ['1 <= V <= 10^4', 'Graph is a DAG'],
    hints: ['Compute in-degrees, enqueue all `0`-in-degree nodes, and peel edges via Kahn\'s BFS algorithm.'],
    executionSpec: { methodName: 'topoSort', params: [{ name: 'V', type: 'int' }, { name: 'edges', type: 'int[][]' }], returnType: 'int[]', judgeMode: 'topo_order' },
    inputs: [
      [4, [[3, 0], [1, 0], [2, 0]]],
      [6, [[5, 2], [5, 0], [4, 0], [4, 1], [2, 3], [3, 1]]],
      [1, []],
      [2, [[0, 1]]],
      [2, [[1, 0]]],
      [3, [[0, 1], [1, 2]]],
      [4, [[0, 1], [0, 2], [1, 3], [2, 3]]],
      [3, []],
      [5, [[0, 2], [1, 2], [2, 3], [2, 4]]],
      [4, [[1, 0], [2, 1], [3, 2]]],
      [5, [[4, 3], [3, 2], [2, 1], [1, 0]]]
    ],
    solve: (V, edges) => {
      const adj = Array.from({ length: V }, () => []), ind = new Array(V).fill(0);
      for (const [u, v] of edges) { adj[u].push(v); ind[v]++; }
      const q = []; for (let i = 0; i < V; i++) if (ind[i] === 0) q.push(i);
      const res = [];
      while (q.length) {
        const u = q.shift(); res.push(u);
        for (const v of adj[u]) if (--ind[v] === 0) q.push(v);
      }
      return res;
    }
  },
  {
    sr: 391,
    description: 'There are `numCourses` labeled `0..numCourses-1`. Given `prerequisites` where `[a, b]` means you must take `b` before `a`, return `true` if you can finish all courses.',
    constraints: ['1 <= numCourses <= 2000'],
    hints: ['Check whether the prerequisite graph is a DAG using Kahn\'s topological sort.'],
    executionSpec: { methodName: 'canFinish', params: [{ name: 'numCourses', type: 'int' }, { name: 'prerequisites', type: 'int[][]' }], returnType: 'bool' },
    inputs: [
      [2, [[1, 0]]],
      [2, [[1, 0], [0, 1]]],
      [4, [[1, 0], [2, 0], [3, 1], [3, 2]]],
      [1, []],
      [3, [[0, 1], [1, 2], [2, 0]]],
      [3, [[1, 0], [2, 1]]],
      [5, [[1, 4], [2, 4], [3, 1], [3, 2]]],
      [4, [[0, 1], [1, 2], [2, 3], [3, 1]]],
      [3, []],
      [2, [[0, 1]]],
      [4, [[1, 0], [2, 1], [3, 2], [0, 3]]]
    ],
    solve: (n, pre) => {
      const adj = Array.from({ length: n }, () => []), ind = new Array(n).fill(0);
      for (const [a, b] of pre) { adj[b].push(a); ind[a]++; }
      const q = []; for (let i = 0; i < n; i++) if (ind[i] === 0) q.push(i);
      let c = 0;
      while (q.length) {
        const u = q.shift(); c++;
        for (const v of adj[u]) if (--ind[v] === 0) q.push(v);
      }
      return c === n;
    }
  },
  {
    sr: 392,
    description: 'Given `numCourses` and `prerequisites` (`[a, b]` means take `b` before `a`), return a valid course order to finish all courses, or `[]` if impossible.',
    constraints: ['1 <= numCourses <= 2000'],
    hints: ['Run Kahn\'s topological sort from courses with 0 prerequisites; if visited count < `numCourses`, return `[]`.'],
    executionSpec: { methodName: 'findOrder', params: [{ name: 'numCourses', type: 'int' }, { name: 'prerequisites', type: 'int[][]' }], returnType: 'int[]' },
    inputs: [
      [2, [[1, 0]]],
      [4, [[1, 0], [2, 0], [3, 1], [3, 2]]],
      [1, []],
      [2, [[1, 0], [0, 1]]],
      [3, [[1, 0], [2, 1]]],
      [3, [[0, 1], [1, 2], [2, 0]]],
      [2, []],
      [3, [[2, 1], [1, 0]]],
      [4, [[1, 0], [2, 1], [3, 2]]],
      [3, [[0, 2], [1, 2]]],
      [4, [[0, 1], [1, 0], [2, 3]]]
    ],
    solve: (n, pre) => {
      const adj = Array.from({ length: n }, () => []), ind = new Array(n).fill(0);
      for (const [a, b] of pre) { adj[b].push(a); ind[a]++; }
      const q = []; for (let i = 0; i < n; i++) if (ind[i] === 0) q.push(i);
      const res = [];
      while (q.length) {
        const u = q.shift(); res.push(u);
        for (const v of adj[u]) if (--ind[v] === 0) q.push(v);
      }
      return res.length === n ? res : [];
    }
  },
  {
    sr: 393,
    description: 'Given a sorted dictionary `words` of an alien language using lowercase letters, deduce the character ordering string (all unique letters present, valid topological order, or `""` if invalid).',
    constraints: ['1 <= words.length <= 100'],
    hints: ['Compare adjacent words to find the first differing character `c1 -> c2`, check prefix-order invalidation, and run topological sort.'],
    executionSpec: { methodName: 'alienOrder', params: [{ name: 'words', type: 'string[]' }], returnType: 'string' },
    inputs: [
      [['wrt', 'wrf', 'er', 'ett', 'rftt']],
      [['z', 'x']],
      [['z', 'x', 'z']],
      [['abc', 'ab']],
      [['ab', 'adc']],
      [['baa', 'abcd', 'abca', 'cab', 'cad']],
      [['a']],
      [['ac', 'ab', 'zc', 'zb']],
      [['zy', 'zx']],
      [['x', 'y', 'z']],
      [['abc', 'bcd', 'cde']]
    ],
    solve: (words) => {
      const adj = new Map(), ind = new Map();
      for (const w of words) for (const c of w) if (!ind.has(c)) { ind.set(c, 0); adj.set(c, new Set()); }
      for (let i = 0; i < words.length - 1; i++) {
        const a = words[i], b = words[i + 1];
        if (a.length > b.length && a.startsWith(b)) return '';
        for (let j = 0; j < Math.min(a.length, b.length); j++) {
          if (a[j] !== b[j]) {
            if (!adj.get(a[j]).has(b[j])) { adj.get(a[j]).add(b[j]); ind.set(b[j], ind.get(b[j]) + 1); }
            break;
          }
        }
      }
      const q = [...ind.keys()].filter(c => ind.get(c) === 0).sort();
      let res = '';
      while (q.length) {
        const u = q.shift(); res += u;
        for (const v of adj.get(u)) { ind.set(v, ind.get(v) - 1); if (ind.get(v) === 0) { q.push(v); q.sort(); } }
      }
      return res.length === ind.size ? res : '';
    }
  },
  {
    sr: 394,
    description: 'Given `n` courses (`1..n`), `relations` (`[prev, next]`), and `time[i]` (1-indexed duration for course `i + 1`), any number of courses can run in parallel once prerequisites finish. Return the minimum months to complete all courses.',
    constraints: ['1 <= n <= 5 * 10^4'],
    hints: ['Run Kahn\'s topological sort propagating `dist[v] = max(dist[v], dist[u] + time[v])`.'],
    executionSpec: { methodName: 'minimumTime', params: [{ name: 'n', type: 'int' }, { name: 'relations', type: 'int[][]' }, { name: 'time', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [3, [[1, 3], [2, 3]], [3, 2, 5]],
      [5, [[1, 5], [2, 5], [3, 5], [3, 4], [4, 5]], [1, 2, 3, 4, 5]],
      [1, [], [7]],
      [2, [[1, 2]], [3, 4]],
      [2, [], [3, 8]],
      [4, [[1, 2], [2, 3], [3, 4]], [1, 2, 3, 4]],
      [4, [[1, 3], [2, 3], [3, 4]], [2, 5, 3, 4]],
      [3, [[1, 2], [1, 3]], [10, 1, 2]],
      [3, [], [4, 9, 2]],
      [4, [[1, 4], [2, 4], [3, 4]], [5, 10, 3, 2]],
      [5, [[1, 2], [2, 3], [4, 5]], [2, 3, 4, 10, 1]]
    ],
    solve: (n, rel, time) => {
      const adj = Array.from({ length: n }, () => []), ind = new Array(n).fill(0);
      for (const [u, v] of rel) { adj[u - 1].push(v - 1); ind[v - 1]++; }
      const dp = [...time], q = [];
      for (let i = 0; i < n; i++) if (ind[i] === 0) q.push(i);
      while (q.length) {
        const u = q.shift();
        for (const v of adj[u]) {
          dp[v] = Math.max(dp[v], dp[u] + time[v]);
          if (--ind[v] === 0) q.push(v);
        }
      }
      return Math.max(...dp);
    }
  },
  {
    sr: 395,
    description: 'Given an unweighted undirected graph with `n` vertices (`0..n-1`), `edges`, and source `src`, return an array of shortest path distances from `src` to all vertices (`-1` if unreachable).',
    constraints: ['1 <= n <= 10^4'],
    hints: ['Run BFS from `src` initializing `dist` to `-1` and `dist[src] = 0`.'],
    executionSpec: { methodName: 'shortestPathUnit', params: [{ name: 'n', type: 'int' }, { name: 'edges', type: 'int[][]' }, { name: 'src', type: 'int' }], returnType: 'int[]' },
    inputs: [
      [9, [[0,1],[0,3],[3,4],[4,5],[5,6],[1,2],[2,6],[6,7],[7,8],[6,8]], 0],
      [4, [[0, 1], [2, 3]], 0],
      [1, [], 0],
      [5, [[0, 1], [1, 2], [2, 3], [3, 4]], 2],
      [4, [[0, 1], [0, 2], [0, 3]], 0],
      [3, [[0, 1], [1, 2], [0, 2]], 0],
      [4, [[1, 2], [2, 3]], 0],
      [5, [[0, 1], [1, 2], [2, 0], [3, 4]], 1],
      [3, [[0, 1], [1, 2]], 2],
      [4, [[0, 1], [1, 2], [2, 3], [3, 0]], 0],
      [2, [[0, 1]], 1]
    ],
    solve: (n, edges, src) => {
      const adj = Array.from({ length: n }, () => []);
      for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
      const dist = new Array(n).fill(-1); dist[src] = 0;
      const q = [src];
      while (q.length) {
        const u = q.shift();
        for (const v of adj[u]) if (dist[v] === -1) { dist[v] = dist[u] + 1; q.push(v); }
      }
      return dist;
    }
  },
  {
    sr: 396,
    description: 'Given a weighted DAG with `N` vertices (`0..N-1`) and `edges` (`[u, v, wt]`), find the shortest path from vertex `0` to all vertices (`-1` if unreachable).',
    constraints: ['1 <= N <= 10^4'],
    hints: ['Compute a topological ordering and relax edges in topological order.'],
    executionSpec: { methodName: 'shortestPathDAG', params: [{ name: 'N', type: 'int' }, { name: 'edges', type: 'int[][]' }], returnType: 'int[]' },
    inputs: [
      [6, [[0,1,2],[0,4,1],[4,5,4],[4,2,2],[1,2,3],[2,3,6],[5,3,1]]],
      [4, [[0,1,2],[0,2,1]]],
      [1, []],
      [3, [[0,1,5],[1,2,5],[0,2,8]]],
      [4, [[1,2,3],[2,3,4]]],
      [5, [[0,1,1],[0,2,4],[1,2,2],[2,3,1],[3,4,3]]],
      [3, [[0,1,-2],[1,2,3]]],
      [4, [[0,1,10],[0,2,3],[2,1,2],[1,3,1]]],
      [2, [[0,1,7]]],
      [2, [[1,0,7]]],
      [4, [[0,1,1],[1,2,2],[2,3,3],[0,3,10]]]
    ],
    solve: (N, edges) => {
      const adj = Array.from({ length: N }, () => []), ind = new Array(N).fill(0);
      for (const [u, v, w] of edges) { adj[u].push([v, w]); ind[v]++; }
      const q = []; for (let i = 0; i < N; i++) if (ind[i] === 0) q.push(i);
      const topo = [];
      while (q.length) {
        const u = q.shift(); topo.push(u);
        for (const [v] of adj[u]) if (--ind[v] === 0) q.push(v);
      }
      const dist = new Array(N).fill(Infinity); dist[0] = 0;
      for (const u of topo) {
        if (dist[u] === Infinity) continue;
        for (const [v, w] of adj[u]) dist[v] = Math.min(dist[v], dist[u] + w);
      }
      return dist.map(d => (d === Infinity ? -1 : d));
    }
  },
  {
    sr: 397,
    description: 'Given a weighted undirected graph with `V` vertices (`0..V-1`), `edges` (`[u, v, w]` with non-negative weights), and source `src`, return shortest distances from `src` (`-1` if unreachable) using Dijkstra\'s algorithm.',
    constraints: ['1 <= V <= 10^4', '0 <= w <= 10^4'],
    hints: ['Maintain `dist[]` and a min-heap of `(distance, node)`, relaxing neighbors whenever `dist[u] + w < dist[v]`.'],
    executionSpec: { methodName: 'dijkstra', params: [{ name: 'V', type: 'int' }, { name: 'edges', type: 'int[][]' }, { name: 'src', type: 'int' }], returnType: 'int[]' },
    inputs: [
      [3, [[0, 1, 1], [1, 2, 3], [0, 2, 6]], 2],
      [5, [[0, 1, 2], [0, 2, 4], [1, 2, 1], [1, 3, 7], [2, 4, 3], [3, 4, 1]], 0],
      [2, [[0, 1, 9]], 0],
      [3, [[0, 1, 5]], 0],
      [1, [], 0],
      [4, [[0, 1, 1], [1, 2, 2], [2, 3, 3], [0, 3, 10]], 0],
      [4, [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 1], [2, 3, 5]], 0],
      [3, [[0, 1, 0], [1, 2, 0]], 0],
      [4, [[2, 3, 5]], 0],
      [5, [[0, 1, 10], [0, 4, 5], [4, 1, 3], [1, 2, 1], [4, 2, 9], [2, 3, 4]], 0],
      [2, [[0, 1, 5]], 1]
    ],
    solve: (V, edges, src) => {
      const adj = Array.from({ length: V }, () => []);
      for (const [u, v, w] of edges) { adj[u].push([v, w]); adj[v].push([u, w]); }
      const dist = new Array(V).fill(Infinity); dist[src] = 0;
      const pq = [[0, src]];
      while (pq.length) {
        pq.sort((a, b) => a[0] - b[0]);
        const [d, u] = pq.shift();
        if (d > dist[u]) continue;
        for (const [v, w] of adj[u]) if (d + w < dist[v]) { dist[v] = d + w; pq.push([dist[v], v]); }
      }
      return dist.map(d => (d === Infinity ? -1 : d));
    }
  },
  {
    sr: 398,
    description: 'Given directed weighted `times` (`[u, v, w]` 1-indexed nodes `1..n`) and start node `k`, return the minimum time for all `n` nodes to receive the signal, or `-1` if impossible.',
    constraints: ['1 <= k <= n <= 100', '0 <= w <= 100'],
    hints: ['Run Dijkstra from `k` and take the maximum shortest distance across all `1..n` nodes.'],
    executionSpec: { methodName: 'networkDelayTime', params: [{ name: 'times', type: 'int[][]' }, { name: 'n', type: 'int' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2],
      [[[1, 2, 1]], 2, 1],
      [[[1, 2, 1]], 2, 2],
      [[], 1, 1],
      [[[1, 2, 1], [2, 3, 2], [1, 3, 4]], 3, 1],
      [[[1, 2, 1], [2, 1, 3]], 2, 2],
      [[[1, 2, 5], [1, 3, 2], [3, 2, 1]], 3, 1],
      [[[1, 2, 0], [2, 3, 0]], 3, 1],
      [[[1, 2, 2], [2, 3, 2], [3, 4, 2]], 4, 1],
      [[[1, 2, 1], [3, 4, 1]], 4, 1],
      [[[1, 2, 3], [1, 3, 1], [3, 2, 1], [2, 4, 2]], 4, 1]
    ],
    solve: (times, n, k) => {
      const adj = Array.from({ length: n + 1 }, () => []);
      for (const [u, v, w] of times) adj[u].push([v, w]);
      const dist = new Array(n + 1).fill(Infinity); dist[k] = 0;
      const pq = [[0, k]];
      while (pq.length) {
        pq.sort((a, b) => a[0] - b[0]);
        const [d, u] = pq.shift();
        if (d > dist[u]) continue;
        for (const [v, w] of adj[u]) if (d + w < dist[v]) { dist[v] = d + w; pq.push([dist[v], v]); }
      }
      let mx = 0;
      for (let i = 1; i <= n; i++) { if (dist[i] === Infinity) return -1; mx = Math.max(mx, dist[i]); }
      return mx;
    }
  },
  {
    sr: 399,
    description: 'Given a 2D `heights` grid, find a 4-directional path from `(0, 0)` to `(m-1, n-1)` minimizing the path\'s effort (maximum absolute height difference between consecutive cells).',
    constraints: ['1 <= m, n <= 100'],
    hints: ['Run Dijkstra minimizing `max(curEffort, |h[r][c] - h[nr][nc]|)` from `(0, 0)`.'],
    executionSpec: { methodName: 'minimumEffortPath', params: [{ name: 'heights', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[1, 2, 2], [3, 8, 2], [5, 3, 5]]],
      [[[1, 2, 3], [3, 8, 4], [5, 3, 5]]],
      [[[1, 2, 1, 1, 1], [1, 2, 1, 2, 1], [1, 2, 1, 2, 1], [1, 2, 1, 2, 1], [1, 1, 1, 2, 1]]],
      [[[5]]],
      [[[1, 10, 6, 7, 9, 10, 4, 9]]],
      [[[1], [5], [2]]],
      [[[3, 3], [3, 3]]],
      [[[1, 4], [2, 3]]],
      [[[10, 8], [10, 8]]],
      [[[1, 3, 5], [2, 4, 6], [7, 8, 9]]],
      [[[1, 100], [1, 1]]]
    ],
    solve: (h) => {
      const m = h.length, n = h[0].length;
      const dist = Array.from({ length: m }, () => new Array(n).fill(Infinity));
      dist[0][0] = 0;
      const pq = [[0, 0, 0]], dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      while (pq.length) {
        pq.sort((a, b) => a[0] - b[0]);
        const [e, r, c] = pq.shift();
        if (r === m - 1 && c === n - 1) return e;
        if (e > dist[r][c]) continue;
        for (const [dr, dc] of dirs) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < m && nc >= 0 && nc < n) {
            const ne = Math.max(e, Math.abs(h[r][c] - h[nr][nc]));
            if (ne < dist[nr][nc]) { dist[nr][nc] = ne; pq.push([ne, nr, nc]); }
          }
        }
      }
      return 0;
    }
  },
  {
    sr: 400,
    description: 'There are `n` cities connected by `flights` (`[from, to, price]`). Return the cheapest price from `src` to `dst` with at most `k` stops, or `-1` if no such route exists.',
    constraints: ['1 <= n <= 100', '0 <= k < n'],
    hints: ['Run `k + 1` iterations of Bellman-Ford relaxing all flight edges using a snapshot of previous distances.'],
    executionSpec: { methodName: 'findCheapestPrice', params: [{ name: 'n', type: 'int' }, { name: 'flights', type: 'int[][]' }, { name: 'src', type: 'int' }, { name: 'dst', type: 'int' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [4, [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], 0, 3, 1],
      [3, [[0,1,100],[1,2,100],[0,2,500]], 0, 2, 1],
      [3, [[0,1,100],[1,2,100],[0,2,500]], 0, 2, 0],
      [4, [[0,1,1],[0,2,5],[1,2,1],[2,3,1]], 0, 3, 1],
      [3, [[0,1,100]], 0, 2, 1],
      [2, [[0,1,50]], 0, 1, 0],
      [4, [[0,1,10],[1,2,10],[2,3,10],[0,3,100]], 0, 3, 2],
      [4, [[0,1,10],[1,2,10],[2,3,10],[0,3,100]], 0, 3, 1],
      [5, [[0,1,5],[1,2,5],[0,3,2],[3,1,2],[1,4,1],[4,2,1]], 0, 2, 2],
      [3, [[0,1,2],[1,2,2]], 0, 2, 0],
      [3, [[0,1,2],[1,2,2]], 0, 2, 1]
    ],
    solve: (n, flights, src, dst, k) => {
      let dist = new Array(n).fill(Infinity); dist[src] = 0;
      for (let i = 0; i <= k; i++) {
        const nxt = [...dist];
        for (const [u, v, w] of flights) if (dist[u] !== Infinity && dist[u] + w < nxt[v]) nxt[v] = dist[u] + w;
        dist = nxt;
      }
      return dist[dst] === Infinity ? -1 : dist[dst];
    }
  },
  {
    sr: 401,
    description: 'Given an undirected graph of `n` nodes (`0..n-1`), `edges`, and success probabilities `succProb` for each edge, find the path from `start` to `end` with the maximum probability of success (`0` if none).',
    constraints: ['2 <= n <= 10^4', '0 <= succProb[i] <= 1'],
    hints: ['Use Dijkstra with a max-heap maximizing `prob[u] * succProb[edge]` from `start`.'],
    executionSpec: { methodName: 'maxProbability', params: [{ name: 'n', type: 'int' }, { name: 'edges', type: 'int[][]' }, { name: 'succProb', type: 'double[]' }, { name: 'start', type: 'int' }, { name: 'end', type: 'int' }], returnType: 'double', judgeMode: 'float_tol' },
    inputs: [
      [3, [[0, 1], [1, 2], [0, 2]], [0.5, 0.5, 0.2], 0, 2],
      [3, [[0, 1], [1, 2], [0, 2]], [0.5, 0.5, 0.3], 0, 2],
      [3, [[0, 1]], [0.5], 0, 2],
      [2, [[0, 1]], [0.8], 0, 1],
      [4, [[0, 1], [1, 3], [0, 2], [2, 3]], [0.5, 0.5, 0.4, 0.8], 0, 3],
      [4, [[0, 1], [2, 3]], [0.9, 0.9], 0, 3],
      [3, [[0, 1], [1, 2]], [1.0, 1.0], 0, 2],
      [3, [[0, 1], [1, 2]], [0.0, 1.0], 0, 2],
      [5, [[0, 1], [1, 2], [2, 4], [0, 3], [3, 4]], [0.9, 0.9, 0.9, 0.8, 0.8], 0, 4],
      [3, [[0, 1], [0, 2]], [0.2, 0.7], 0, 2],
      [4, [[0, 1], [1, 2], [2, 3], [0, 3]], [0.5, 0.5, 0.5, 0.1], 0, 3]
    ],
    solve: (n, edges, prob, st, en) => {
      const adj = Array.from({ length: n }, () => []);
      edges.forEach(([u, v], i) => { adj[u].push([v, prob[i]]); adj[v].push([u, prob[i]]); });
      const best = new Array(n).fill(0); best[st] = 1;
      const pq = [[1, st]];
      while (pq.length) {
        pq.sort((a, b) => b[0] - a[0]);
        const [p, u] = pq.shift();
        if (u === en) return p;
        if (p < best[u]) continue;
        for (const [v, w] of adj[u]) if (p * w > best[v]) { best[v] = p * w; pq.push([best[v], v]); }
      }
      return 0;
    }
  },
  {
    sr: 402,
    description: 'Given a weighted directed graph with `V` vertices, `edges` (`[u, v, w]`), and source `src`, return shortest distances using Bellman-Ford (`100000000` for unreachable) or `[-1]` if a negative cycle is reachable from `src`.',
    constraints: ['1 <= V <= 500'],
    hints: ['Relax all edges `V - 1` times, then do a `V`-th pass; if any distance improves, return `[-1]`.'],
    executionSpec: { methodName: 'bellmanFord', params: [{ name: 'V', type: 'int' }, { name: 'edges', type: 'int[][]' }, { name: 'src', type: 'int' }], returnType: 'int[]' },
    inputs: [
      [2, [[0, 1, 9]], 0],
      [3, [[0, 1, 5], [1, 0, 3], [1, 2, -1], [2, 0, 1]], 2],
      [3, [[0, 1, -1], [1, 2, -1], [2, 0, -1]], 0],
      [4, [[0, 1, 4], [0, 2, 5], [1, 2, -3], [2, 3, 2]], 0],
      [3, [[0, 1, 1]], 0],
      [1, [], 0],
      [4, [[0, 1, 1], [1, 2, -1], [2, 3, -1], [3, 1, -1]], 0],
      [3, [[0, 1, 2], [1, 2, 3], [0, 2, 10]], 0],
      [4, [[0, 1, -2], [1, 2, 4], [2, 3, -1]], 0],
      [3, [[1, 2, -5], [2, 1, -5]], 0],
      [3, [[0, 1, 10], [0, 2, 5], [2, 1, -7]], 0]
    ],
    solve: (V, edges, src) => {
      const INF = 100000000, dist = new Array(V).fill(INF); dist[src] = 0;
      for (let i = 0; i < V - 1; i++) {
        for (const [u, v, w] of edges) if (dist[u] !== INF && dist[u] + w < dist[v]) dist[v] = dist[u] + w;
      }
      for (const [u, v, w] of edges) if (dist[u] !== INF && dist[u] + w < dist[v]) return [-1];
      return dist;
    }
  },
  {
    sr: 403,
    description: 'Given an `n x n` adjacency matrix `matrix` where `matrix[i][j]` is edge weight (`-1` means no edge), compute all-pairs shortest distances in-place using Floyd-Warshall (`-1` if unreachable).',
    constraints: ['1 <= n <= 100'],
    hints: ['Convert `-1` to `INF`, run `k, i, j` relaxation triple loop, and convert remaining `INF` back to `-1`.'],
    executionSpec: { mode: 'in_place', methodName: 'floydWarshall', params: [{ name: 'matrix', type: 'int[][]' }], returnType: 'void' },
    inputs: [
      [[[0, 25], [-1, 0]]],
      [[[0, 1, 43], [1, 0, 6], [-1, -1, 0]]],
      [[[0, 5, -1, 10], [-1, 0, 3, -1], [-1, -1, 0, 1], [-1, -1, -1, 0]]],
      [[[0]]],
      [[[0, 3, 8], [3, 0, 2], [8, 2, 0]]],
      [[[0, -1], [-1, 0]]],
      [[[0, 1, -1], [-1, 0, 1], [1, -1, 0]]],
      [[[0, 2, 9], [1, 0, 3], [4, 2, 0]]],
      [[[0, 4, -1], [4, 0, 4], [-1, 4, 0]]],
      [[[0, 10, 2], [-1, 0, -1], [-1, 3, 0]]],
      [[[0, 1], [2, 0]]]
    ],
    solve: (mat) => {
      const n = mat.length, INF = 1e9;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (mat[i][j] === -1) mat[i][j] = INF;
      for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        if (mat[i][k] < INF && mat[k][j] < INF) mat[i][j] = Math.min(mat[i][j], mat[i][k] + mat[k][j]);
      }
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (mat[i][j] >= INF) mat[i][j] = -1;
    }
  },
  {
    sr: 404,
    description: 'Given `n` cities, `edges` (`[from, to, weight]`), and `distanceThreshold`, return the city with the smallest number of reachable cities within `distanceThreshold` (if tied, return the greatest city index).',
    constraints: ['2 <= n <= 100'],
    hints: ['Run Floyd-Warshall to compute all-pairs shortest paths, count reachable cities `<= distanceThreshold` for each city, and pick the minimum (breaking ties by larger index).'],
    executionSpec: { methodName: 'findTheCity', params: [{ name: 'n', type: 'int' }, { name: 'edges', type: 'int[][]' }, { name: 'distanceThreshold', type: 'int' }], returnType: 'int' },
    inputs: [
      [4, [[0, 1, 3], [1, 2, 1], [1, 3, 4], [2, 3, 1]], 4],
      [5, [[0, 1, 2], [0, 4, 8], [1, 2, 3], [1, 4, 2], [2, 3, 1], [3, 4, 1]], 2],
      [2, [[0, 1, 5]], 4],
      [2, [[0, 1, 5]], 5],
      [3, [[0, 1, 1], [1, 2, 1]], 1],
      [4, [[0, 1, 1], [2, 3, 1]], 1],
      [3, [[0, 1, 2], [1, 2, 2], [0, 2, 5]], 3],
      [4, [], 10],
      [3, [[0, 1, 10], [1, 2, 10]], 5],
      [4, [[0, 1, 2], [1, 2, 2], [2, 3, 2]], 4],
      [3, [[0, 1, 1], [0, 2, 1], [1, 2, 1]], 1]
    ],
    solve: (n, edges, th) => {
      const d = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity)));
      for (const [u, v, w] of edges) { d[u][v] = Math.min(d[u][v], w); d[v][u] = Math.min(d[v][u], w); }
      for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
      let bestCity = -1, bestCnt = Infinity;
      for (let i = 0; i < n; i++) {
        let c = 0;
        for (let j = 0; j < n; j++) if (i !== j && d[i][j] <= th) c++;
        if (c <= bestCnt) { bestCnt = c; bestCity = i; }
      }
      return bestCity;
    }
  },
  {
    sr: 405,
    description: 'Given `start`, `end`, and an array `arr`, in one step you may multiply `start` by any `arr[i]` modulo `100000`. Return the minimum steps to reach `end`, or `-1` if unreachable.',
    constraints: ['1 <= arr.length <= 10^4', '0 <= start, end < 100000'],
    hints: ['Run BFS over states `0..99999` transitioning `next = (cur * arr[i]) % 100000`.'],
    executionSpec: { methodName: 'minimumMultiplications', params: [{ name: 'arr', type: 'int[]' }, { name: 'start', type: 'int' }, { name: 'end', type: 'int' }], returnType: 'int' },
    inputs: [
      [[2, 5, 7], 3, 30],
      [[3, 4, 65], 7, 66175],
      [[2], 5, 5],
      [[2], 3, 7],
      [[2, 3], 1, 12],
      [[10], 1, 1000],
      [[2, 5], 1, 100],
      [[5], 2, 50],
      [[3, 5], 2, 45],
      [[2], 1, 1024],
      [[7, 11], 2, 154]
    ],
    solve: (arr, start, end) => {
      if (start === end) return 0;
      const MOD = 100000, dist = new Array(MOD).fill(-1);
      dist[start] = 0; const q = [start]; let head = 0;
      while (head < q.length) {
        const u = q[head++], d = dist[u];
        for (const m of arr) {
          const v = (u * m) % MOD;
          if (dist[v] === -1) {
            if (v === end) return d + 1;
            dist[v] = d + 1; q.push(v);
          }
        }
      }
      return -1;
    }
  },
  {
    sr: 406,
    description: 'Given `n` intersections (`0..n-1`) and weighted undirected `roads` (`[u, v, time]`), return the number of ways to arrive at intersection `n - 1` from `0` in the shortest amount of time, modulo `10^9 + 7`.',
    constraints: ['1 <= n <= 200'],
    hints: ['During Dijkstra, keep `ways[v]`: reset `ways[v] = ways[u]` when finding a strictly shorter distance, or add `ways[u]` when equal.'],
    executionSpec: { methodName: 'countPaths', params: [{ name: 'n', type: 'int' }, { name: 'roads', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [7, [[0,6,7],[0,1,2],[1,2,3],[1,3,3],[6,3,3],[3,5,1],[6,5,1],[2,5,1],[0,4,5],[4,6,2]]],
      [2, [[1, 0, 10]]],
      [1, []],
      [4, [[0,1,1],[1,3,1],[0,2,1],[2,3,1]]],
      [3, [[0,1,2],[1,2,2],[0,2,4]]],
      [3, [[0,1,1],[1,2,1],[0,2,5]]],
      [4, [[0,1,1],[0,2,1],[1,3,2],[2,3,2],[0,3,3]]],
      [5, [[0,1,1],[1,2,1],[2,4,1],[0,3,2],[3,4,1]]],
      [3, [[0,1,5],[0,2,10]]],
      [4, [[0,1,2],[1,3,2],[0,2,2],[2,3,2],[0,3,4]]],
      [2, [[0,1,1]]]
    ],
    solve: (n, roads) => {
      const MOD = 1000000007, adj = Array.from({ length: n }, () => []);
      for (const [u, v, w] of roads) { adj[u].push([v, w]); adj[v].push([u, w]); }
      const dist = new Array(n).fill(Infinity), ways = new Array(n).fill(0);
      dist[0] = 0; ways[0] = 1;
      const pq = [[0, 0]];
      while (pq.length) {
        pq.sort((a, b) => a[0] - b[0]);
        const [d, u] = pq.shift();
        if (d > dist[u]) continue;
        for (const [v, w] of adj[u]) {
          if (d + w < dist[v]) { dist[v] = d + w; ways[v] = ways[u]; pq.push([dist[v], v]); }
          else if (d + w === dist[v]) ways[v] = (ways[v] + ways[u]) % MOD;
        }
      }
      return ways[n - 1];
    }
  },
  {
    sr: 407,
    description: 'Given a connected weighted undirected graph with `V` vertices (`0..V-1`) and `edges` (`[u, v, w]`), return the total weight of its Minimum Spanning Tree (MST).',
    constraints: ['1 <= V <= 1000'],
    hints: ['Sort edges by weight ascending and greedily add edges connecting different components using Disjoint Set Union (Kruskal\'s algorithm).'],
    executionSpec: { methodName: 'spanningTree', params: [{ name: 'V', type: 'int' }, { name: 'edges', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [3, [[0, 1, 5], [1, 2, 3], [0, 2, 1]]],
      [2, [[0, 1, 5]]],
      [1, []],
      [4, [[0, 1, 10], [0, 2, 6], [0, 3, 5], [1, 3, 15], [2, 3, 4]]],
      [5, [[0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7], [3, 4, 9]]],
      [4, [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 0, 1]]],
      [3, [[0, 1, 10], [1, 2, 20]]],
      [4, [[0, 1, 3], [1, 2, 4], [2, 3, 5], [0, 3, 2], [1, 3, 1]]],
      [3, [[0, 1, 7], [0, 2, 7], [1, 2, 7]]],
      [4, [[0, 1, 2], [0, 2, 3], [1, 2, 1], [2, 3, 4]]],
      [5, [[0, 1, 1], [1, 2, 2], [2, 3, 3], [3, 4, 4], [0, 4, 10]]]
    ],
    solve: (V, edges) => {
      const p = Array.from({ length: V }, (_, i) => i);
      const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));
      const sorted = [...edges].sort((a, b) => a[2] - b[2]);
      let cost = 0;
      for (const [u, v, w] of sorted) {
        const pu = find(u), pv = find(v);
        if (pu !== pv) { p[pu] = pv; cost += w; }
      }
      return cost;
    }
  },
  {
    sr: 408,
    description: 'Given a connected weighted undirected graph with `V` vertices and `edges` (`[u, v, w]`), compute the Minimum Spanning Tree weight using Prim\'s algorithm.',
    constraints: ['1 <= V <= 1000'],
    hints: ['Start from vertex `0`, push incident edges into a min-heap, and repeatedly add the lightest edge to an unvisited vertex.'],
    executionSpec: { methodName: 'primsMST', params: [{ name: 'V', type: 'int' }, { name: 'edges', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [3, [[0, 1, 5], [1, 2, 3], [0, 2, 1]]],
      [5, [[0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7], [3, 4, 9]]],
      [2, [[0, 1, 4]]],
      [1, []],
      [4, [[0, 1, 10], [0, 2, 6], [0, 3, 5], [1, 3, 15], [2, 3, 4]]],
      [3, [[0, 1, 2], [1, 2, 3], [0, 2, 4]]],
      [4, [[0, 1, 1], [1, 2, 2], [2, 3, 3], [3, 0, 4]]],
      [4, [[0, 1, 8], [1, 2, 2], [2, 3, 1], [0, 3, 3]]],
      [3, [[0, 1, 100], [1, 2, 100], [0, 2, 1]]],
      [4, [[0, 1, 5], [0, 2, 5], [0, 3, 5]]],
      [5, [[0, 1, 4], [1, 2, 1], [2, 3, 2], [3, 4, 3], [0, 4, 10]]]
    ],
    solve: (V, edges) => {
      const adj = Array.from({ length: V }, () => []);
      for (const [u, v, w] of edges) { adj[u].push([v, w]); adj[v].push([u, w]); }
      const vis = new Array(V).fill(false), pq = [[0, 0]];
      let cost = 0;
      while (pq.length) {
        pq.sort((a, b) => a[0] - b[0]);
        const [w, u] = pq.shift();
        if (vis[u]) continue;
        vis[u] = true; cost += w;
        for (const [v, wt] of adj[u]) if (!vis[v]) pq.push([wt, v]);
      }
      return cost;
    }
  },
  {
    sr: 409,
    description: 'Given `points` where `points[i] = [xi, yi]`, the cost to connect two points is their Manhattan distance `|xi - xj| + |yi - yj|`. Return the minimum cost to make all points connected.',
    constraints: ['1 <= points.length <= 1000'],
    hints: ['Build MST over the complete graph of points using Prim\'s O(n^2) or Kruskal\'s algorithm.'],
    executionSpec: { methodName: 'minCostConnectPoints', params: [{ name: 'points', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]],
      [[[3, 12], [-2, 5], [-4, 1]]],
      [[[0, 0]]],
      [[[0, 0], [1, 1], [1, 0], [-1, 1]]],
      [[[-1000000, -1000000], [1000000, 1000000]]],
      [[[0, 0], [1, 0], [2, 0]]],
      [[[1, 1], [2, 2], [3, 3]]],
      [[[0, 0], [0, 5], [5, 0], [5, 5]]],
      [[[2, -3], [-17, -8], [13, 8], [-17, -15]]],
      [[[1, 2], [4, 6]]],
      [[[0, 0], [3, 4], [6, 0]]]
    ],
    solve: (pts) => {
      const n = pts.length, dist = new Array(n).fill(Infinity), vis = new Array(n).fill(false);
      dist[0] = 0; let ans = 0;
      for (let i = 0; i < n; i++) {
        let u = -1;
        for (let j = 0; j < n; j++) if (!vis[j] && (u === -1 || dist[j] < dist[u])) u = j;
        vis[u] = true; ans += dist[u];
        for (let v = 0; v < n; v++) {
          if (!vis[v]) dist[v] = Math.min(dist[v], Math.abs(pts[u][0] - pts[v][0]) + Math.abs(pts[u][1] - pts[v][1]));
        }
      }
      return ans;
    }
  },
  {
    sr: 410,
    description: 'Design a `DisjointSet` initialized with `n` elements (`0..n-1`) supporting `unionByRank(u, v)` and `connected(u, v)` (returns `true` if `u` and `v` belong to the same set).',
    constraints: ['1 <= n <= 10^4'],
    hints: ['Maintain `parent` and `rank` arrays with path compression in `find`.'],
    executionSpec: {
      mode: 'design',
      className: 'DisjointSet',
      ctorParams: [{ name: 'n', type: 'int' }],
      methods: [
        { name: 'unionByRank', params: [{ name: 'u', type: 'int' }, { name: 'v', type: 'int' }], returnType: 'void' },
        { name: 'connected', params: [{ name: 'u', type: 'int' }, { name: 'v', type: 'int' }], returnType: 'bool' }
      ]
    },
    inputs: [
      [['DisjointSet', 'unionByRank', 'unionByRank', 'connected', 'connected', 'unionByRank', 'connected'], [[5], [0, 1], [1, 2], [0, 2], [0, 3], [2, 3], [0, 3]]],
      [['DisjointSet', 'connected', 'unionByRank', 'connected'], [[3], [0, 2], [0, 2], [0, 2]]],
      [['DisjointSet', 'unionByRank', 'connected'], [[2], [0, 0], [0, 1]]],
      [['DisjointSet', 'unionByRank', 'unionByRank', 'unionByRank', 'connected'], [[4], [0, 1], [2, 3], [1, 2], [0, 3]]],
      [['DisjointSet', 'connected'], [[1], [0, 0]]],
      [['DisjointSet', 'unionByRank', 'connected', 'connected'], [[4], [1, 2], [1, 2], [0, 3]]],
      [['DisjointSet', 'unionByRank', 'unionByRank', 'connected'], [[6], [0, 5], [5, 3], [0, 3]]],
      [['DisjointSet', 'unionByRank', 'unionByRank', 'connected', 'connected'], [[5], [0, 1], [3, 4], [1, 3], [3, 4]]],
      [['DisjointSet', 'unionByRank', 'unionByRank', 'unionByRank', 'connected'], [[5], [4, 3], [3, 2], [2, 1], [1, 4]]],
      [['DisjointSet', 'unionByRank', 'connected'], [[3], [1, 2], [0, 2]]],
      [['DisjointSet', 'unionByRank', 'unionByRank', 'connected'], [[4], [0, 2], [1, 3], [2, 3]]]
    ],
    solve: class DisjointSet {
      constructor(n) { this.p = Array.from({ length: n }, (_, i) => i); this.r = new Array(n).fill(0); }
      find(x) { return this.p[x] === x ? x : (this.p[x] = this.find(this.p[x])); }
      unionByRank(u, v) {
        let pu = this.find(u), pv = this.find(v);
        if (pu === pv) return;
        if (this.r[pu] < this.r[pv]) [pu, pv] = [pv, pu];
        this.p[pv] = pu;
        if (this.r[pu] === this.r[pv]) this.r[pu]++;
      }
      connected(u, v) { return this.find(u) === this.find(v); }
    }
  },
  {
    sr: 411,
    description: 'There are `n` computers numbered `0..n-1` connected by `connections`. You can extract an existing redundant cable and place it between any two disconnected computers. Return the minimum operations to connect all computers, or `-1` if impossible.',
    constraints: ['1 <= n <= 10^5'],
    hints: ['If `connections.length < n - 1`, return `-1`. Otherwise the answer is `components - 1` computed via Union-Find.'],
    executionSpec: { methodName: 'makeConnected', params: [{ name: 'n', type: 'int' }, { name: 'connections', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [4, [[0, 1], [0, 2], [1, 2]]],
      [6, [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3]]],
      [6, [[0, 1], [0, 2], [0, 3], [1, 2]]],
      [5, [[0, 1], [0, 2], [3, 4], [2, 3]]],
      [1, []],
      [2, []],
      [3, [[0, 1], [1, 2]]],
      [4, [[0, 1], [1, 2], [2, 0]]],
      [5, [[0, 1], [1, 2], [2, 0], [3, 4]]],
      [6, [[0, 1], [2, 3], [4, 5], [0, 2], [1, 3]]],
      [4, [[0, 1], [2, 3]]]
    ],
    solve: (n, conns) => {
      if (conns.length < n - 1) return -1;
      const p = Array.from({ length: n }, (_, i) => i);
      const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));
      let comp = n;
      for (const [u, v] of conns) {
        const pu = find(u), pv = find(v);
        if (pu !== pv) { p[pu] = pv; comp--; }
      }
      return comp - 1;
    }
  },
  {
    sr: 412,
    description: 'Given a list of `accounts` where `accounts[i][0]` is a name and the remaining strings are emails, merge accounts that share at least one common email and return each merged account with sorted emails.',
    constraints: ['1 <= accounts.length <= 1000'],
    hints: ['Use Union-Find mapping each email to the first account index where it appears, then group emails by root account and sort.'],
    executionSpec: { methodName: 'accountsMerge', params: [{ name: 'accounts', type: 'list_str_arr' }], returnType: 'list_str_arr', judgeMode: 'unordered_outer' },
    inputs: [
      [[['John','johnsmith@mail.com','john_newyork@mail.com'],['John','johnsmith@mail.com','john00@mail.com'],['Mary','mary@mail.com'],['John','johnnybravo@mail.com']]],
      [[['Gabe','Gabe0@m.co','Gabe3@m.co','Gabe1@m.co'],['Kevin','Kevin3@m.co','Kevin5@m.co','Kevin0@m.co'],['Ethan','Ethan5@m.co','Ethan4@m.co','Ethan0@m.co']]],
      [[['A','a1@m.com'],['A','a2@m.com']]],
      [[['A','x@m.com','y@m.com'],['A','y@m.com','z@m.com']]],
      [[['B','b@m.com']]],
      [[['C','c1@m.com','c2@m.com'],['C','c2@m.com','c3@m.com'],['C','c3@m.com','c4@m.com']]],
      [[['Bob','b1@m.com'],['Bob','b1@m.com']]],
      [[['Dan','d1@m.com','d2@m.com'],['Dan','d3@m.com'],['Dan','d2@m.com','d3@m.com']]],
      [[['Eve','e1@m.com'],['Ada','a1@m.com']]],
      [[['Sam','s2@m.com','s1@m.com']]],
      [[['Alex','x@a.com','y@a.com'],['Alex','z@a.com','y@a.com']]]
    ],
    solve: (accounts) => {
      const p = Array.from({ length: accounts.length }, (_, i) => i);
      const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));
      const emailToId = new Map();
      accounts.forEach((acc, i) => {
        for (let j = 1; j < acc.length; j++) {
          if (emailToId.has(acc[j])) p[find(i)] = find(emailToId.get(acc[j]));
          else emailToId.set(acc[j], i);
        }
      });
      const groups = new Map();
      for (const [email, id] of emailToId) {
        const r = find(id);
        if (!groups.has(r)) groups.set(r, []);
        groups.get(r).push(email);
      }
      return [...groups.entries()].map(([r, emails]) => [accounts[r][0], ...emails.sort()]);
    }
  },
  {
    sr: 413,
    description: 'On a 2D plane, `stones[i] = [xi, yi]` is placed at integer coordinates. A stone can be removed if it shares either the same row or the same column as another stone still present. Return the largest possible number of stones that can be removed.',
    constraints: ['1 <= stones.length <= 1000'],
    hints: ['Answer is `stones.length - connectedComponents`, uniting stones via row and column DSU nodes (`col + 10001`).'],
    executionSpec: { methodName: 'removeStones', params: [{ name: 'stones', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[0, 0], [0, 1], [1, 0], [1, 2], [2, 1], [2, 2]]],
      [[[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]]],
      [[[0, 0]]],
      [[[0, 0], [1, 1]]],
      [[[0, 0], [0, 1], [0, 2]]],
      [[[0, 0], [1, 0], [2, 0]]],
      [[[0, 1], [1, 0], [1, 1]]],
      [[[1, 1], [2, 2], [3, 3], [1, 3]]],
      [[[0, 0], [0, 1], [1, 1], [2, 2]]],
      [[[3, 2], [3, 1], [4, 4], [1, 1], [0, 2], [4, 0]]],
      [[[0, 0], [0, 1], [1, 0], [1, 1]]]
    ],
    solve: (stones) => {
      const p = new Map();
      const find = (x) => { if (!p.has(x)) p.set(x, x); return p.get(x) === x ? x : (p.set(x, find(p.get(x))), p.get(x)); };
      for (const [r, c] of stones) p.set(find(r), find(c + 10001));
      const roots = new Set();
      for (const [r] of stones) roots.add(find(r));
      return stones.length - roots.size;
    }
  },
  {
    sr: 414,
    description: 'Given a tree of `n` nodes (`1..n`) with one extra edge added (`edges`), return an edge that can be removed so the resulting graph is a tree. If there are multiple answers, return the edge that occurs last in `edges`.',
    constraints: ['3 <= n <= 1000'],
    hints: ['Process edges in order using Union-Find; the first edge connecting two already-connected nodes is the answer.'],
    executionSpec: { methodName: 'findRedundantConnection', params: [{ name: 'edges', type: 'int[][]' }], returnType: 'int[]' },
    inputs: [
      [[[1, 2], [1, 3], [2, 3]]],
      [[[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]],
      [[[1, 4], [3, 4], [1, 3], [1, 2], [4, 5]]],
      [[[1, 2], [1, 3], [2, 4], [3, 4]]],
      [[[1, 3], [2, 3], [1, 2]]],
      [[[2, 3], [1, 2], [1, 3]]],
      [[[1, 2], [2, 3], [1, 3], [3, 4]]],
      [[[3, 4], [1, 2], [2, 4], [3, 5], [2, 5]]],
      [[[1, 5], [2, 5], [3, 5], [4, 5], [1, 2]]],
      [[[1, 2], [2, 3], [3, 1]]],
      [[[1, 2], [2, 3], [3, 4], [4, 1]]]
    ],
    solve: (edges) => {
      const p = Array.from({ length: edges.length + 1 }, (_, i) => i);
      const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));
      for (const [u, v] of edges) {
        const pu = find(u), pv = find(v);
        if (pu === pv) return [u, v];
        p[pu] = pv;
      }
      return [];
    }
  },
  {
    sr: 415,
    description: 'Given `equations` (`[Ai, Bi]`) with `values[i]` meaning `Ai / Bi = values[i]` and `queries` (`[Cj, Dj]`), return the evaluated answer for each query (`-1.0` if undetermined).',
    constraints: ['1 <= equations.length <= 20', 'values[i] > 0.0'],
    hints: ['Model each variable as a node with weighted directed edges `u -> v (val)` and `v -> u (1/val)`, then run BFS/DFS per query.'],
    executionSpec: { methodName: 'calcEquation', params: [{ name: 'equations', type: 'list_str_arr' }, { name: 'values', type: 'double[]' }, { name: 'queries', type: 'list_str_arr' }], returnType: 'double[]', judgeMode: 'float_tol' },
    inputs: [
      [[['a', 'b'], ['b', 'c']], [2.0, 3.0], [['a', 'c'], ['b', 'a'], ['a', 'e'], ['a', 'a'], ['x', 'x']]],
      [[['a', 'b'], ['b', 'c'], ['bc', 'cd']], [1.5, 2.5, 5.0], [['a', 'c'], ['c', 'b'], ['bc', 'cd'], ['cd', 'bc']]],
      [[['a', 'b']], [0.5], [['a', 'b'], ['b', 'a'], ['a', 'c'], ['x', 'y']]],
      [[['x', 'y']], [4.0], [['x', 'x'], ['y', 'y'], ['x', 'y'], ['y', 'x']]],
      [[['a', 'b'], ['c', 'd']], [2.0, 3.0], [['a', 'c'], ['b', 'a'], ['d', 'c']]],
      [[['a', 'b'], ['b', 'c'], ['c', 'd']], [2.0, 2.0, 2.0], [['a', 'd'], ['d', 'a']]],
      [[['p', 'q']], [1.0], [['p', 'q'], ['q', 'p']]],
      [[['a', 'b'], ['a', 'c']], [3.0, 6.0], [['b', 'c'], ['c', 'b']]],
      [[['m', 'n'], ['n', 'o']], [5.0, 0.2], [['m', 'o']]],
      [[['a', 'b']], [10.0], [['z', 'a']]],
      [[['a', 'b'], ['b', 'c'], ['c', 'a']], [2.0, 3.0, 0.1666667], [['a', 'c']]]
    ],
    solve: (eqs, vals, queries) => {
      const adj = new Map();
      eqs.forEach(([a, b], i) => {
        if (!adj.has(a)) adj.set(a, []);
        if (!adj.has(b)) adj.set(b, []);
        adj.get(a).push([b, vals[i]]);
        adj.get(b).push([a, 1 / vals[i]]);
      });
      const evalQ = (s, t) => {
        if (!adj.has(s) || !adj.has(t)) return -1.0;
        if (s === t) return 1.0;
        const vis = new Set([s]), q = [[s, 1.0]];
        while (q.length) {
          const [u, p] = q.shift();
          if (u === t) return p;
          for (const [v, w] of adj.get(u)) if (!vis.has(v)) { vis.add(v); q.push([v, p * w]); }
        }
        return -1.0;
      };
      return queries.map(([c, d]) => evalQ(c, d));
    }
  },
  {
    sr: 416,
    description: 'Given an `m x n` grid initially filled with water (`0`), sequentially add land at each `positions[i] = [r, c]` and return an array of the number of islands after each addition.',
    constraints: ['1 <= m, n <= 10^4', '1 <= positions.length <= 10^4'],
    hints: ['Maintain a DSU over grid cells; each new land cell increments `count` by 1 and decrements `count` on each successful union with an adjacent land cell.'],
    executionSpec: { methodName: 'numIslands2', params: [{ name: 'm', type: 'int' }, { name: 'n', type: 'int' }, { name: 'positions', type: 'int[][]' }], returnType: 'int[]' },
    inputs: [
      [3, 3, [[0, 0], [0, 1], [1, 2], [2, 1]]],
      [1, 1, [[0, 0]]],
      [3, 3, [[0, 0], [0, 1], [1, 2], [1, 2]]],
      [3, 3, [[0, 1], [1, 2], [2, 1], [1, 0], [1, 1]]],
      [2, 2, [[0, 0], [1, 1], [0, 1], [1, 0]]],
      [3, 3, [[0, 0], [2, 2], [1, 1]]],
      [1, 3, [[0, 0], [0, 2], [0, 1]]],
      [3, 1, [[0, 0], [2, 0], [1, 0]]],
      [2, 3, [[0, 0], [0, 1], [1, 1], [1, 2]]],
      [3, 3, [[1, 1], [0, 1], [2, 1], [1, 0], [1, 2]]],
      [2, 2, [[0, 0], [0, 0]]]
    ],
    solve: (m, n, pos) => {
      const p = new Array(m * n).fill(-1);
      const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));
      let cnt = 0; const res = [], dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (const [r, c] of pos) {
        const id = r * n + c;
        if (p[id] !== -1) { res.push(cnt); continue; }
        p[id] = id; cnt++;
        for (const [dr, dc] of dirs) {
          const nr = r + dr, nc = c + dc, nid = nr * n + nc;
          if (nr >= 0 && nr < m && nc >= 0 && nc < n && p[nid] !== -1) {
            const pu = find(id), pv = find(nid);
            if (pu !== pv) { p[pu] = pv; cnt--; }
          }
        }
        res.push(cnt);
      }
      return res;
    }
  },
  {
    sr: 417,
    description: 'Given a directed graph with `V` vertices (`0..V-1`) and `edges`, find the number of Strongly Connected Components (SCCs) using Kosaraju\'s algorithm.',
    constraints: ['1 <= V <= 5000'],
    hints: ['1) Run DFS pushing vertices by finish time onto stack; 2) Reverse edges; 3) Pop stack and run DFS on transposed graph counting components.'],
    executionSpec: { methodName: 'kosarajuSCC', params: [{ name: 'V', type: 'int' }, { name: 'edges', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [5, [[1, 0], [0, 2], [2, 1], [0, 3], [3, 4]]],
      [3, [[0, 1], [1, 2]]],
      [3, [[0, 1], [1, 2], [2, 0]]],
      [1, []],
      [4, [[0, 1], [1, 0], [2, 3], [3, 2]]],
      [4, [[0, 1], [1, 2], [2, 3], [3, 0]]],
      [6, [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [2, 3]]],
      [4, []],
      [2, [[0, 1]]],
      [2, [[0, 1], [1, 0]]],
      [5, [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4]]]
    ],
    solve: (V, edges) => {
      const adj = Array.from({ length: V }, () => []), rev = Array.from({ length: V }, () => []);
      for (const [u, v] of edges) { adj[u].push(v); rev[v].push(u); }
      const vis = new Array(V).fill(false), st = [];
      const dfs1 = (u) => { vis[u] = true; for (const v of adj[u]) if (!vis[v]) dfs1(v); st.push(u); };
      for (let i = 0; i < V; i++) if (!vis[i]) dfs1(i);
      vis.fill(false); let scc = 0;
      const dfs2 = (u) => { vis[u] = true; for (const v of rev[u]) if (!vis[v]) dfs2(v); };
      while (st.length) { const u = st.pop(); if (!vis[u]) { scc++; dfs2(u); } }
      return scc;
    }
  },
  {
    sr: 418,
    description: 'Given a connected undirected graph with `V` vertices and `edges`, find all bridge edges (edges whose removal disconnects the graph), returning each edge sorted with smaller vertex first.',
    constraints: ['1 <= V <= 10^4'],
    hints: ['Run Tarjan\'s bridge-finding DFS tracking `tin[u]` and `low[u]`; edge `(u, v)` is a bridge iff `low[v] > tin[u]`.'],
    executionSpec: { methodName: 'findBridges', params: [{ name: 'V', type: 'int' }, { name: 'edges', type: 'int[][]' }], returnType: 'int[][]', judgeMode: 'unordered_nested' },
    inputs: [
      [4, [[0, 1], [1, 2], [2, 0], [1, 3]]],
      [2, [[0, 1]]],
      [3, [[0, 1], [1, 2], [2, 0]]],
      [5, [[0, 1], [1, 2], [2, 3], [3, 4]]],
      [5, [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 2]]],
      [4, [[0, 1], [1, 2], [2, 3], [3, 0]]],
      [6, [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4], [4, 5], [5, 3]]],
      [1, []],
      [3, [[0, 1], [1, 2]]],
      [4, [[0, 1], [0, 2], [0, 3]]],
      [5, [[0, 1], [0, 2], [1, 2], [0, 3], [3, 4]]]
    ],
    solve: (V, edges) => {
      const adj = Array.from({ length: V }, () => []);
      for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
      const tin = new Array(V).fill(-1), low = new Array(V).fill(-1), res = [];
      let t = 0;
      const dfs = (u, p) => {
        tin[u] = low[u] = t++;
        for (const v of adj[u]) {
          if (v === p) continue;
          if (tin[v] !== -1) low[u] = Math.min(low[u], tin[v]);
          else {
            dfs(v, u);
            low[u] = Math.min(low[u], low[v]);
            if (low[v] > tin[u]) res.push(u < v ? [u, v] : [v, u]);
          }
        }
      };
      for (let i = 0; i < V; i++) if (tin[i] === -1) dfs(i, -1);
      return res.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    }
  },
  {
    sr: 419,
    description: 'Given a connected undirected graph with `V` vertices and `edges`, return all articulation points (cut vertices whose removal disconnects the graph) sorted in ascending order.',
    constraints: ['1 <= V <= 10^4'],
    hints: ['Use Tarjan\'s DFS: non-root `u` is an articulation point if any child `v` has `low[v] >= tin[u]`; root is if it has `>= 2` DFS children.'],
    executionSpec: { methodName: 'articulationPoints', params: [{ name: 'V', type: 'int' }, { name: 'edges', type: 'int[][]' }], returnType: 'int[]' },
    inputs: [
      [5, [[0, 1], [1, 4], [4, 2], [4, 3], [2, 3]]],
      [4, [[0, 1], [1, 2], [2, 3]]],
      [3, [[0, 1], [1, 2], [2, 0]]],
      [1, []],
      [2, [[0, 1]]],
      [5, [[0, 1], [0, 2], [1, 2], [0, 3], [3, 4]]],
      [4, [[0, 1], [0, 2], [0, 3]]],
      [6, [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4], [4, 5], [5, 3]]],
      [4, [[0, 1], [1, 2], [2, 3], [3, 0]]],
      [3, [[0, 1], [1, 2]]],
      [7, [[0, 1], [1, 2], [2, 0], [1, 3], [1, 4], [1, 6], [3, 5], [4, 5]]]
    ],
    solve: (V, edges) => {
      const adj = Array.from({ length: V }, () => []);
      for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
      const tin = new Array(V).fill(-1), low = new Array(V).fill(-1), isAP = new Array(V).fill(false);
      let t = 0;
      const dfs = (u, p) => {
        tin[u] = low[u] = t++; let ch = 0;
        for (const v of adj[u]) {
          if (v === p) continue;
          if (tin[v] !== -1) low[u] = Math.min(low[u], tin[v]);
          else {
            ch++; dfs(v, u);
            low[u] = Math.min(low[u], low[v]);
            if (p !== -1 && low[v] >= tin[u]) isAP[u] = true;
          }
        }
        if (p === -1 && ch > 1) isAP[u] = true;
      };
      for (let i = 0; i < V; i++) if (tin[i] === -1) dfs(i, -1);
      const res = [];
      for (let i = 0; i < V; i++) if (isAP[i]) res.push(i);
      return res;
    }
  },
  {
    sr: 420,
    description: 'There are `n` servers numbered `0..n-1` connected by undirected `connections`. Return all critical connections (bridges) in any order.',
    constraints: ['2 <= n <= 10^5'],
    hints: ['Run Tarjan\'s bridge-finding algorithm (`low[v] > tin[u]`).'],
    executionSpec: { methodName: 'criticalConnections', params: [{ name: 'n', type: 'int' }, { name: 'connections', type: 'int[][]' }], returnType: 'int[][]', judgeMode: 'unordered_nested' },
    inputs: [
      [4, [[0, 1], [1, 2], [2, 0], [1, 3]]],
      [2, [[0, 1]]],
      [3, [[0, 1], [1, 2], [2, 0]]],
      [5, [[1, 0], [2, 0], [3, 2], [4, 2], [4, 3], [3, 0], [4, 0]]],
      [4, [[0, 1], [1, 2], [2, 3]]],
      [6, [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 5], [5, 3]]],
      [4, [[0, 1], [1, 2], [2, 3], [3, 0]]],
      [3, [[0, 1], [1, 2]]],
      [5, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]]],
      [4, [[0, 1], [0, 2], [0, 3]]],
      [5, [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4]]]
    ],
    solve: (n, conns) => {
      const adj = Array.from({ length: n }, () => []);
      for (const [u, v] of conns) { adj[u].push(v); adj[v].push(u); }
      const tin = new Array(n).fill(-1), low = new Array(n).fill(-1), res = [];
      let t = 0;
      const dfs = (u, p) => {
        tin[u] = low[u] = t++;
        for (const v of adj[u]) {
          if (v === p) continue;
          if (tin[v] !== -1) low[u] = Math.min(low[u], tin[v]);
          else { dfs(v, u); low[u] = Math.min(low[u], low[v]); if (low[v] > tin[u]) res.push([u, v]); }
        }
      };
      dfs(0, -1);
      return res;
    }
  },
  {
    sr: 421,
    description: 'Given an `n x n` Snakes and Ladders `board` (Boustrophedon numbered `1..n^2` from bottom-left, `-1` = normal square, `> 0` = destination), return the minimum dice rolls (1..6) from square `1` to `n^2`, or `-1` if unreachable.',
    constraints: ['2 <= n <= 20'],
    hints: ['Map 1-based square number to `(r, c)` in Boustrophedon order and run BFS from `1` to `n*n`.'],
    executionSpec: { methodName: 'snakesAndLadders', params: [{ name: 'board', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1],[-1,35,-1,-1,13,-1],[-1,-1,-1,-1,-1,-1],[-1,15,-1,-1,-1,-1]]],
      [[[-1, -1], [-1, 3]]],
      [[[-1, -1], [-1, -1]]],
      [[[-1, 4, -1], [-1, -1, -1], [-1, -1, -1]]],
      [[[-1, -1, -1], [-1, 9, -1], [-1, -1, -1]]],
      [[[-1, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1]]],
      [[[-1, -1, -1], [-1, -1, -1], [-1, 9, -1]]],
      [[[-1, 1, 1, -1], [-1, 1, 1, -1], [-1, 1, 1, -1], [-1, 1, 1, -1]]],
      [[[-1, -1, -1], [-1, -1, -1], [9, -1, -1]]],
      [[[-1, -1], [1, -1]]],
      [[[-1, -1, -1, -1], [16, -1, -1, -1], [-1, -1, -1, -1], [-1, -1, -1, -1]]]
    ],
    solve: (board) => {
      const n = board.length, target = n * n;
      const getVal = (sq) => {
        const rFromBot = Math.floor((sq - 1) / n), r = n - 1 - rFromBot;
        let c = (sq - 1) % n;
        if (rFromBot % 2 === 1) c = n - 1 - c;
        return board[r][c];
      };
      const vis = new Array(target + 1).fill(false), q = [[1, 0]];
      vis[1] = true;
      while (q.length) {
        const [u, d] = q.shift();
        if (u === target) return d;
        for (let step = 1; step <= 6 && u + step <= target; step++) {
          let nxt = u + step;
          const v = getVal(nxt);
          if (v !== -1) nxt = v;
          if (!vis[nxt]) { vis[nxt] = true; q.push([nxt, d + 1]); }
        }
      }
      return -1;
    }
  },
  {
    sr: 422,
    description: 'Given `beginWord`, `endWord`, and `wordList`, return the number of words in the shortest transformation sequence from `beginWord` to `endWord` changing one letter at a time (each transformed word must be in `wordList`), or `0` if impossible.',
    constraints: ['1 <= beginWord.length <= 10', '1 <= wordList.length <= 5000'],
    hints: ['Run BFS from `beginWord` trying `a..z` at each character position against a `wordSet`.'],
    executionSpec: { methodName: 'ladderLength', params: [{ name: 'beginWord', type: 'string' }, { name: 'endWord', type: 'string' }, { name: 'wordList', type: 'string[]' }], returnType: 'int' },
    inputs: [
      ['hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog']],
      ['hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log']],
      ['a', 'c', ['a', 'b', 'c']],
      ['hot', 'dog', ['hot', 'dog']],
      ['hot', 'dog', ['hot', 'hog', 'dog']],
      ['lost', 'miss', ['most', 'mist', 'miss', 'lost', 'fist', 'fish']],
      ['red', 'tax', ['ted', 'tex', 'red', 'tax', 'tad', 'den', 'rex', 'pee']],
      ['cat', 'dog', ['cot', 'dot', 'dog']],
      ['aaa', 'bbb', ['aab', 'abb', 'bbb']],
      ['hit', 'hot', ['hot']],
      ['abc', 'xyz', ['abd', 'axd']]
    ],
    solve: (begin, end, list) => {
      const set = new Set(list);
      if (!set.has(end)) return 0;
      const q = [[begin, 1]];
      while (q.length) {
        const [w, d] = q.shift();
        if (w === end) return d;
        for (let i = 0; i < w.length; i++) {
          for (let c = 97; c <= 122; c++) {
            const nw = w.slice(0, i) + String.fromCharCode(c) + w.slice(i + 1);
            if (set.has(nw)) { set.delete(nw); q.push([nw, d + 1]); }
          }
        }
      }
      return 0;
    }
  },
  {
    sr: 423,
    description: 'There are `n` cities (`0..n-1`) connected by `n - 1` directed roads `connections[i] = [a, b]` (`a -> b`). Return the minimum number of edges that must be reversed so every city can reach city `0`.',
    constraints: ['2 <= n <= 5 * 10^4'],
    hints: ['Build undirected adjacency storing direction cost (`1` if original `u -> v`, `0` if `v -> u`), then BFS/DFS from `0` summing costs.'],
    executionSpec: { methodName: 'minReorder', params: [{ name: 'n', type: 'int' }, { name: 'connections', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [6, [[0, 1], [1, 3], [2, 3], [4, 0], [4, 5]]],
      [5, [[1, 0], [1, 2], [3, 2], [3, 4]]],
      [3, [[1, 0], [2, 0]]],
      [3, [[0, 1], [0, 2]]],
      [2, [[0, 1]]],
      [2, [[1, 0]]],
      [4, [[0, 1], [1, 2], [2, 3]]],
      [4, [[3, 2], [2, 1], [1, 0]]],
      [5, [[0, 1], [0, 2], [0, 3], [0, 4]]],
      [5, [[1, 0], [2, 0], [3, 0], [4, 0]]],
      [4, [[0, 1], [2, 1], [3, 2]]]
    ],
    solve: (n, conns) => {
      const adj = Array.from({ length: n }, () => []);
      for (const [u, v] of conns) { adj[u].push([v, 1]); adj[v].push([u, 0]); }
      const vis = new Array(n).fill(false), q = [0]; vis[0] = true;
      let ans = 0;
      while (q.length) {
        const u = q.shift();
        for (const [v, cost] of adj[u]) if (!vis[v]) { vis[v] = true; ans += cost; q.push(v); }
      }
      return ans;
    }
  },
  {
    sr: 424,
    description: 'Given `beginWord`, `endWord`, and `wordList`, return all shortest transformation sequences from `beginWord` to `endWord` (changing 1 letter per step, every word in `wordList`).',
    constraints: ['1 <= beginWord.length <= 5', '1 <= wordList.length <= 500'],
    hints: ['Use BFS to build a shortest-path DAG (`parents` map) stopping at the level containing `endWord`, then backtrack from `endWord` to `beginWord`.'],
    executionSpec: { methodName: 'findLadders', params: [{ name: 'beginWord', type: 'string' }, { name: 'endWord', type: 'string' }, { name: 'wordList', type: 'string[]' }], returnType: 'list_str_arr', judgeMode: 'unordered_outer' },
    inputs: [
      ['hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog']],
      ['hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log']],
      ['a', 'c', ['a', 'b', 'c']],
      ['hot', 'dog', ['hot', 'hog', 'dog']],
      ['cat', 'dog', ['cot', 'dot', 'cog', 'dog']],
      ['red', 'tax', ['ted', 'tex', 'red', 'tax', 'tad', 'den', 'rex', 'pee']],
      ['ab', 'cd', ['ad', 'cb', 'cd']],
      ['hit', 'hot', ['hot']],
      ['aa', 'bb', ['ab', 'ba', 'bb']],
      ['xyz', 'abc', ['xyc', 'xbc']],
      ['hot', 'hat', ['hat']]
    ],
    solve: (begin, end, list) => {
      const set = new Set(list);
      if (!set.has(end)) return [];
      set.delete(begin);
      const parents = new Map();
      let level = new Set([begin]), found = false;
      while (level.size && !found) {
        const nxt = new Set();
        for (const w of level) {
          for (let i = 0; i < w.length; i++) {
            for (let c = 97; c <= 122; c++) {
              const nw = w.slice(0, i) + String.fromCharCode(c) + w.slice(i + 1);
              if (set.has(nw)) {
                nxt.add(nw);
                if (!parents.has(nw)) parents.set(nw, []);
                parents.get(nw).push(w);
                if (nw === end) found = true;
              }
            }
          }
        }
        for (const w of nxt) set.delete(w);
        level = nxt;
      }
      if (!found) return [];
      const res = [];
      const bt = (w, path) => {
        if (w === begin) { res.push([...path].reverse()); return; }
        for (const p of parents.get(w) || []) { path.push(p); bt(p, path); path.pop(); }
      };
      bt(end, [end]);
      return res;
    }
  },
  {
    sr: 425,
    description: 'Given an `m x n` grid (`0` = grass, `1` = fire, `2` = wall), fire spreads 4-directionally every minute. You start at `(0, 0)` and want to reach `(m-1, n-1)`. Return the maximum minutes you can wait at `(0, 0)` before moving and still safely reach the safehouse, `10^9` if always safe, or `-1` if impossible.',
    constraints: ['2 <= m, n <= 300'],
    hints: ['Precompute `fireTime[r][c]` via multi-source BFS, then binary search wait time `t in [0..m*n]` checking reachability with BFS.'],
    executionSpec: { methodName: 'maximumMinutes', params: [{ name: 'grid', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[0,2,0,0,0,0,0],[0,0,0,2,2,1,0],[0,2,0,0,1,2,0],[0,0,2,2,2,0,2],[0,0,0,0,0,0,0]]],
      [[[0,0,0,0],[0,1,2,0],[0,2,0,0]]],
      [[[0,0,0],[2,2,0],[1,2,0]]],
      [[[0, 1], [0, 0]]],
      [[[0, 2], [2, 0]]],
      [[[0, 0, 1], [0, 2, 0], [0, 0, 0]]],
      [[[0, 0, 0], [0, 0, 0], [1, 2, 0]]],
      [[[0, 2, 0], [0, 2, 0], [0, 0, 0]]],
      [[[0, 0], [1, 0]]],
      [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]],
      [[[0, 0, 0, 1], [0, 2, 2, 0], [0, 0, 0, 0]]]
    ],
    solve: (grid) => {
      const m = grid.length, n = grid[0].length, INF = 1e9;
      const fire = Array.from({ length: m }, () => new Array(n).fill(INF));
      const fq = [], dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (grid[i][j] === 1) { fire[i][j] = 0; fq.push([i, j]); }
      let h = 0;
      while (h < fq.length) {
        const [r, c] = fq[h++];
        for (const [dr, dc] of dirs) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] === 0 && fire[nr][nc] === INF) {
            fire[nr][nc] = fire[r][c] + 1; fq.push([nr, nc]);
          }
        }
      }
      const can = (wait) => {
        if (wait >= fire[0][0]) return false;
        const vis = Array.from({ length: m }, () => new Array(n).fill(false));
        vis[0][0] = true; const q = [[0, 0, wait]]; let p = 0;
        while (p < q.length) {
          const [r, c, t] = q[p++];
          for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc, nt = t + 1;
            if (nr < 0 || nr >= m || nc < 0 || nc >= n || vis[nr][nc] || grid[nr][nc] !== 0) continue;
            if (nr === m - 1 && nc === n - 1) { if (nt <= fire[nr][nc]) return true; continue; }
            if (nt < fire[nr][nc]) { vis[nr][nc] = true; q.push([nr, nc, nt]); }
          }
        }
        return false;
      };
      if (!can(0)) return -1;
      if (can(m * n + 1)) return 1000000000;
      let lo = 0, hi = m * n;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (can(mid)) lo = mid; else hi = mid - 1;
      }
      return lo;
    }
  }
];
