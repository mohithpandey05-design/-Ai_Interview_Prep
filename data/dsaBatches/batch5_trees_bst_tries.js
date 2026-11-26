/**
 * Batch 5 (sr 208..264): Binary Trees, Binary Search Trees & Tries
 */

module.exports = [
  {
    sr: 208,
    description: 'Given the `root` of a binary tree, return the preorder traversal of its nodes\' values (`root -> left -> right`).',
    constraints: ['0 <= number of nodes <= 100', '-100 <= Node.val <= 100'],
    hints: ['Visit root, recursively traverse left subtree, then right subtree (or use an explicit stack pushing right child before left).'],
    executionSpec: { methodName: 'preorderTraversal', params: [{ name: 'root', type: 'treenode' }], returnType: 'int[]' },
    inputs: [[[1, null, 2, 3]], [[]], [[1]], [[1, 2, 3, 4, 5, 6, 7]], [[1, 2, null, 3]], [[1, null, 2, null, 3]], [[5, 3, 8, 1, 4]], [[10, -5, 15]], [[1, 2, 3, null, 4]], [[7, 7, 7]], [[3, 9, 20, null, null, 15, 7]]],
    solve: (r) => { const res = []; const d = (n) => { if (!n) return; res.push(n.val); d(n.left); d(n.right); }; d(r); return res; }
  },
  {
    sr: 209,
    description: 'Given the `root` of a binary tree, return the inorder traversal of its nodes\' values (`left -> root -> right`).',
    constraints: ['0 <= number of nodes <= 100', '-100 <= Node.val <= 100'],
    hints: ['Use recursion, an explicit stack, or Morris Traversal for O(1) extra space.'],
    executionSpec: { methodName: 'inorderTraversal', params: [{ name: 'root', type: 'treenode' }], returnType: 'int[]' },
    inputs: [[[1, null, 2, 3]], [[]], [[1]], [[1, 2, 3, 4, 5, 6, 7]], [[4, 2, 6, 1, 3, 5, 7]], [[1, 2, null, 3]], [[1, null, 2, null, 3]], [[5, 1, 9]], [[2, null, 3, 1]], [[10, 5, 15, 3, 7]], [[3, 9, 20, null, null, 15, 7]]],
    solve: (r) => { const res = []; const d = (n) => { if (!n) return; d(n.left); res.push(n.val); d(n.right); }; d(r); return res; }
  },
  {
    sr: 210,
    description: 'Given the `root` of a binary tree, return the postorder traversal of its nodes\' values (`left -> right -> root`).',
    constraints: ['0 <= number of nodes <= 100', '-100 <= Node.val <= 100'],
    hints: ['Recurse left, right, then append `node.val`; or reverse a modified `root -> right -> left` stack traversal.'],
    executionSpec: { methodName: 'postorderTraversal', params: [{ name: 'root', type: 'treenode' }], returnType: 'int[]' },
    inputs: [[[1, null, 2, 3]], [[]], [[1]], [[1, 2, 3, 4, 5, 6, 7]], [[1, 2, null, 3]], [[1, null, 2, null, 3]], [[5, 3, 8, 1, 4]], [[10, -5, 15]], [[1, 2, 3, null, 4]], [[3, 9, 20, null, null, 15, 7]], [[4, 2, 6, 1, 3, 5, 7]]],
    solve: (r) => { const res = []; const d = (n) => { if (!n) return; d(n.left); d(n.right); res.push(n.val); }; d(r); return res; }
  },
  {
    sr: 211,
    description: 'Given the `root` of a binary tree, return the level order traversal of its nodes\' values (i.e., from left to right, level by level).',
    constraints: ['0 <= number of nodes <= 2000', '-1000 <= Node.val <= 1000'],
    hints: ['Use a BFS queue and process `queue.size()` nodes per level.'],
    executionSpec: { methodName: 'levelOrder', params: [{ name: 'root', type: 'treenode' }], returnType: 'list_int_arr' },
    inputs: [[[3, 9, 20, null, null, 15, 7]], [[1]], [[]], [[1, 2, 3, 4, 5]], [[1, 2, null, 3, null, 4]], [[1, null, 2, null, 3]], [[1, 2, 3, 4, null, null, 5]], [[-1, -2, -3]], [[10, 20, 30, 40, 50, 60, 70]], [[5, 4, 8, 11]], [[1, 2]]],
    solve: (r) => {
      if (!r) return [];
      const res = [], q = [r];
      while (q.length) {
        const sz = q.length, lvl = [];
        for (let i = 0; i < sz; i++) { const n = q.shift(); lvl.push(n.val); if (n.left) q.push(n.left); if (n.right) q.push(n.right); }
        res.push(lvl);
      }
      return res;
    }
  },
  {
    sr: 212,
    description: 'Given the `root` of a binary tree, return the zigzag level order traversal of its nodes\' values (level 0 left-to-right, level 1 right-to-left, and alternate for deeper levels).',
    constraints: ['0 <= number of nodes <= 2000'],
    hints: ['Perform standard BFS and reverse odd-indexed levels (`depth % 2 === 1`).'],
    executionSpec: { methodName: 'zigzagLevelOrder', params: [{ name: 'root', type: 'treenode' }], returnType: 'list_int_arr' },
    inputs: [[[3, 9, 20, null, null, 15, 7]], [[1]], [[]], [[1, 2, 3, 4, null, null, 5]], [[1, 2, 3, 4, 5, 6, 7]], [[1, 2, null, 3]], [[1, null, 2, 3]], [[10, 20, 30, 40, 50]], [[5, 3, 8, 1, 4, 7, 9]], [[1, 2]], [[0, -1, 1, -2, null, null, 2]]],
    solve: (r) => {
      if (!r) return [];
      const res = [], q = [r]; let rev = false;
      while (q.length) {
        const sz = q.length, lvl = [];
        for (let i = 0; i < sz; i++) { const n = q.shift(); lvl.push(n.val); if (n.left) q.push(n.left); if (n.right) q.push(n.right); }
        if (rev) lvl.reverse();
        res.push(lvl); rev = !rev;
      }
      return res;
    }
  },
  {
    sr: 213,
    description: 'Given the `root` of a binary tree, imagine yourself standing on the right side of it and return the values of the nodes you can see ordered from top to bottom.',
    constraints: ['0 <= number of nodes <= 100'],
    hints: ['Take the last node of each BFS level, or DFS `root -> right -> left` recording the first node seen at each depth.'],
    executionSpec: { methodName: 'rightSideView', params: [{ name: 'root', type: 'treenode' }], returnType: 'int[]' },
    inputs: [[[1, 2, 3, null, 5, null, 4]], [[1, null, 3]], [[]], [[1]], [[1, 2, 3, 4]], [[1, 2, null, 3, null, 4]], [[10, 20, 30, null, 50, null, null, 60]], [[5, 3, 6, 2, 4, null, null, 1]], [[1, 2]], [[1, 2, 3, 4, 5, 6, 7]], [[8, 3, 10, 1, 6]]],
    solve: (r) => {
      const res = [];
      const d = (n, depth) => { if (!n) return; if (depth === res.length) res.push(n.val); d(n.right, depth + 1); d(n.left, depth + 1); };
      d(r, 0);
      return res;
    }
  },
  {
    sr: 214,
    description: 'Given a binary tree `root`, return its bottom view from left to right. For any horizontal distance `hd` (root has `hd = 0`, left child `hd - 1`, right child `hd + 1`), if multiple nodes share the same bottom-most depth & `hd`, choose the later/rightmost one encountered in BFS.',
    constraints: ['1 <= number of nodes <= 10^5'],
    hints: ['Perform BFS tracking `(node, hd)` and always overwrite `map[hd] = node.val`. Return values sorted by `hd` ascending.'],
    executionSpec: { methodName: 'bottomView', params: [{ name: 'root', type: 'treenode' }], returnType: 'int[]' },
    inputs: [[[1, 3, 2]], [[10, 20, 30, 40, 60]], [[20, 8, 22, 5, 3, 4, 25, null, null, 10, 14]], [[1]], [[1, 2, null, 3]], [[1, null, 2, null, 3]], [[1, 2, 3, 4, 5, 6, 7]], [[5, 3, 8, 1, 4]], [[1, 2, 3, null, 4, null, 5]], [[7, 6, 8, 2, 5]], [[10, 5, 15, 2, 7, 12, 20]]],
    solve: (r) => {
      if (!r) return [];
      const mp = new Map(), q = [[r, 0]];
      while (q.length) {
        const [n, hd] = q.shift();
        mp.set(hd, n.val);
        if (n.left) q.push([n.left, hd - 1]);
        if (n.right) q.push([n.right, hd + 1]);
      }
      return [...mp.keys()].sort((a, b) => a - b).map((k) => mp.get(k));
    }
  },
  {
    sr: 215,
    description: 'Given a Binary Tree `root`, find its Boundary Traversal in anti-clockwise order starting from `root`: root, left boundary (excluding leaves), leaf nodes (left-to-right), and right boundary reversed (excluding root and leaves).',
    constraints: ['1 <= number of nodes <= 10^5'],
    hints: ['Collect root (if not leaf), left boundary going left (else right) down before leaves, all leaves via preorder, and right boundary bottom-up.'],
    executionSpec: { methodName: 'boundaryTraversal', params: [{ name: 'root', type: 'treenode' }], returnType: 'int[]' },
    inputs: [
      [[1, 2, 3, 4, 5, 6, 7, null, null, 8, 9]],
      [[1, 2, null, 4, 9, 6, 5, null, 3, null, null, null, null, 7, 8]],
      [[1]],
      [[1, 2]],
      [[1, null, 2, null, 3]],
      [[1, 2, 3]],
      [[20, 8, 22, 4, 12, null, 25, null, null, 10, 14]],
      [[10, 5, 15, 2, 7, 12, 20]],
      [[1, null, 2, 3, 4]],
      [[4, 2, 6, 1, 3, 5, 7]],
      [[1, 2, 3, null, 4, 5]]
    ],
    solve: (r) => {
      if (!r) return [];
      const isLeaf = (n) => !n.left && !n.right;
      const res = isLeaf(r) ? [] : [r.val];
      let cur = r.left;
      while (cur) { if (!isLeaf(cur)) res.push(cur.val); cur = cur.left || cur.right; }
      const addLeaves = (n) => { if (!n) return; if (isLeaf(n)) { res.push(n.val); return; } addLeaves(n.left); addLeaves(n.right); };
      addLeaves(r);
      const right = []; cur = r.right;
      while (cur) { if (!isLeaf(cur)) right.push(cur.val); cur = cur.right || cur.left; }
      return [...res, ...right.reverse()];
    }
  },
  {
    sr: 216,
    description: 'Given a Binary Tree `root`, return the diagonal traversal of its nodes (slope -1 diagonals top-right to bottom-left: move right along a diagonal and enqueue left children for the next diagonal).',
    constraints: ['1 <= number of nodes <= 10^5'],
    hints: ['Keep a queue of diagonal start nodes: from each node `cur`, walk `cur = cur.right` printing values while pushing `cur.left` into the queue.'],
    executionSpec: { methodName: 'diagonal', params: [{ name: 'root', type: 'treenode' }], returnType: 'int[]' },
    inputs: [[[8, 3, 10, 1, 6, null, 14, null, null, 4, 7, 13]], [[1, 2, 3, 4, 5, 6, 7]], [[1]], [[1, 2]], [[1, null, 2, null, 3]], [[1, 2, null, 3]], [[10, 5, 15, 2, 8]], [[4, 2, 6, 1, 3, 5, 7]], [[1, 2, 3, null, 4]], [[9, 4, 12, 2, 6, 10, 15]], [[5, 3, 7]]],
    solve: (r) => {
      if (!r) return [];
      const res = [], q = [r];
      while (q.length) {
        let cur = q.shift();
        while (cur) { if (cur.left) q.push(cur.left); res.push(cur.val); cur = cur.right; }
      }
      return res;
    }
  },
  {
    sr: 217,
    description: 'Given the `root` of a binary tree, calculate the vertical order traversal ordered by column left-to-right, then row top-to-bottom, breaking ties within the same `(row, col)` by sorting node values ascending.',
    constraints: ['1 <= number of nodes <= 1000', '0 <= Node.val <= 1000'],
    hints: ['DFS collecting `[col, row, val]` triples, sort by `(col, row, val)`, and group by `col`.'],
    executionSpec: { methodName: 'verticalTraversal', params: [{ name: 'root', type: 'treenode' }], returnType: 'list_int_arr' },
    inputs: [
      [[3, 9, 20, null, null, 15, 7]],
      [[1, 2, 3, 4, 5, 6, 7]],
      [[1, 2, 3, 4, 6, 5, 7]],
      [[1]],
      [[1, 2]],
      [[1, null, 2]],
      [[5, 3, 8, 1, 4, 7, 9]],
      [[0, 8, 1, null, null, 3, 2, null, 4, 5]],
      [[10, 20, 30]],
      [[1, 2, 3, null, 4, null, 5]],
      [[7, 7, 7, 7, 7]]
    ],
    solve: (r) => {
      const nodes = [];
      const dfs = (n, row, col) => { if (!n) return; nodes.push([col, row, n.val]); dfs(n.left, row + 1, col - 1); dfs(n.right, row + 1, col + 1); };
      dfs(r, 0, 0);
      nodes.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
      const res = []; let prev = Infinity;
      for (const [c, , v] of nodes) { if (c !== prev) { res.push([]); prev = c; } res[res.length - 1].push(v); }
      return res;
    }
  },
  {
    sr: 218,
    description: 'Given the `root` of a binary tree, return its maximum depth (number of nodes along the longest path from the root node down to the farthest leaf node).',
    constraints: ['0 <= number of nodes <= 10^4'],
    hints: ['Return `0` if null, else `1 + max(maxDepth(root.left), maxDepth(root.right))`.'],
    executionSpec: { methodName: 'maxDepth', params: [{ name: 'root', type: 'treenode' }], returnType: 'int' },
    inputs: [[[3, 9, 20, null, null, 15, 7]], [[1, null, 2]], [[]], [[1]], [[1, 2, 3, 4]], [[1, 2, null, 3, null, 4, null, 5]], [[5, 4, 8, 11, null, 13, 4]], [[1, 2, 3]], [[1, 2, 3, 4, 5, 6, 7]], [[10, null, 20, null, 30]], [[2]]],
    solve: (r) => { const d = (n) => (n ? 1 + Math.max(d(n.left), d(n.right)) : 0); return d(r); }
  },
  {
    sr: 219,
    description: 'Given the roots of two binary trees `p` and `q`, return `true` if they are structurally identical and all corresponding nodes have the same value.',
    constraints: ['0 <= number of nodes <= 100'],
    hints: ['Check `p == null && q == null`, then `p && q && p.val == q.val && isSameTree(p.left, q.left) && isSameTree(p.right, q.right)`.'],
    executionSpec: { methodName: 'isSameTree', params: [{ name: 'p', type: 'treenode' }, { name: 'q', type: 'treenode' }], returnType: 'bool' },
    inputs: [
      [[1, 2, 3], [1, 2, 3]],
      [[1, 2], [1, null, 2]],
      [[1, 2, 1], [1, 1, 2]],
      [[], []],
      [[1], []],
      [[1], [1]],
      [[1, 2, 3, 4, 5], [1, 2, 3, 4, 5]],
      [[1, 2, 3, 4], [1, 2, 3, 5]],
      [[5, 3, 8], [5, 3, 8]],
      [[10, null, 20], [10, 20]],
      [[0], [0]]
    ],
    solve: (p, q) => { const eq = (a, b) => (!a && !b) || (!!a && !!b && a.val === b.val && eq(a.left, b.left) && eq(a.right, b.right)); return eq(p, q); }
  },
  {
    sr: 220,
    description: 'Given the `root` of a binary tree, invert (mirror) the tree by swapping every node\'s left and right subtrees, and return its root.',
    constraints: ['0 <= number of nodes <= 100'],
    hints: ['Recursively swap `node.left` and `node.right` on every visited node.'],
    executionSpec: { methodName: 'invertTree', params: [{ name: 'root', type: 'treenode' }], returnType: 'treenode' },
    inputs: [[[4, 2, 7, 1, 3, 6, 9]], [[2, 1, 3]], [[]], [[1]], [[1, 2]], [[1, null, 2]], [[1, 2, 3, 4]], [[5, 3, 8, null, 4]], [[10, 20, 30, 40, 50]], [[1, 2, 3, null, null, 4, 5]], [[7]]],
    solve: (r) => { const inv = (n) => { if (!n) return null; [n.left, n.right] = [inv(n.right), inv(n.left)]; return n; }; return inv(r); }
  },
  {
    sr: 221,
    description: 'Given the `root` of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).',
    constraints: ['1 <= number of nodes <= 1000'],
    hints: ['Write helper `isMirror(a, b)`: `a.val == b.val && isMirror(a.left, b.right) && isMirror(a.right, b.left)`.'],
    executionSpec: { methodName: 'isSymmetric', params: [{ name: 'root', type: 'treenode' }], returnType: 'bool' },
    inputs: [
      [[1, 2, 2, 3, 4, 4, 3]],
      [[1, 2, 2, null, 3, null, 3]],
      [[1]],
      [[1, 2, 2]],
      [[1, 2, 3]],
      [[1, 2, 2, 3, null, null, 3]],
      [[1, 2, 2, null, 3, 3]],
      [[1, 2]],
      [[5, 1, 1, 2, 3, 3, 2]],
      [[5, 1, 1, 2, 3, 2, 3]],
      [[10, 20, 20, 30, null, 30]]
    ],
    solve: (r) => {
      const m = (a, b) => (!a && !b) || (!!a && !!b && a.val === b.val && m(a.left, b.right) && m(a.right, b.left));
      return !r || m(r.left, r.right);
    }
  },
  {
    sr: 222,
    description: 'Given the `root` of a binary tree, return the maximum width of the given tree — the maximum distance between the leftmost and rightmost non-null nodes on any single level (counting imaginary null nodes in between as in a complete binary tree).',
    constraints: ['1 <= number of nodes <= 3000'],
    hints: ['Track normalized 0-based level indices (`idx - minIdxAtLevel`) in BFS so indices stay small: left child gets `2 * idx`, right gets `2 * idx + 1`.'],
    executionSpec: { methodName: 'widthOfBinaryTree', params: [{ name: 'root', type: 'treenode' }], returnType: 'int' },
    inputs: [
      [[1, 3, 2, 5, 3, null, 9]],
      [[1, 3, 2, 5, null, null, 9, 6, null, 7]],
      [[1, 3, 2, 5]],
      [[1]],
      [[1, 2, null, 3, null, 4]],
      [[1, null, 2, null, 3]],
      [[1, 2, 3, 4, 5, 6, 7]],
      [[1, 2, 3, 4, null, null, 5]],
      [[10, 20, 30]],
      [[1, 2, 3, null, 4]],
      [[1, 1, 1, 1, null, null, 1, 1, null, null, 1]]
    ],
    solve: (r) => {
      let mx = 0n;
      const q = [[r, 0n]];
      while (q.length) {
        const sz = q.length, start = q[0][1];
        let first = 0n, last = 0n;
        for (let i = 0; i < sz; i++) {
          const [n, id] = q.shift();
          const cur = id - start;
          if (i === 0) first = cur;
          if (i === sz - 1) last = cur;
          if (n.left) q.push([n.left, cur * 2n]);
          if (n.right) q.push([n.right, cur * 2n + 1n]);
        }
        const w = last - first + 1n;
        if (w > mx) mx = w;
      }
      return Number(mx);
    }
  },
  {
    sr: 223,
    description: 'Given the `root` of a complete binary tree, return the number of nodes in the tree in less than O(n) time.',
    constraints: ['0 <= number of nodes <= 5 * 10^4', 'The tree is guaranteed to be complete'],
    hints: ['Compare left-spine depth and right-spine depth: if equal, the subtree is full with `(1 << h) - 1` nodes; else recurse on left and right subtrees.'],
    executionSpec: { methodName: 'countNodes', params: [{ name: 'root', type: 'treenode' }], returnType: 'int' },
    inputs: [[[1, 2, 3, 4, 5, 6]], [[]], [[1]], [[1, 2]], [[1, 2, 3]], [[1, 2, 3, 4]], [[1, 2, 3, 4, 5]], [[1, 2, 3, 4, 5, 6, 7]], [[1, 2, 3, 4, 5, 6, 7, 8]], [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]], [[42]]],
    solve: (r) => { const c = (n) => (n ? 1 + c(n.left) + c(n.right) : 0); return c(r); }
  },
  {
    sr: 224,
    description: 'Given the `root` of a binary tree, return the length of the diameter of the tree — the length (number of edges) of the longest path between any two nodes in the tree.',
    constraints: ['1 <= number of nodes <= 10^4'],
    hints: ['During postorder height DFS, update `best = max(best, leftHeight + rightHeight)` at each node.'],
    executionSpec: { methodName: 'diameterOfBinaryTree', params: [{ name: 'root', type: 'treenode' }], returnType: 'int' },
    inputs: [[[1, 2, 3, 4, 5]], [[1, 2]], [[1]], [[1, 2, null, 3, null, 4]], [[1, 2, 3, 4, 5, 6, 7]], [[1, null, 2, null, 3]], [[4, 2, null, 1, 3]], [[1, 2, 3, null, 4, null, 5]], [[10, 20, 30, 40, 50, null, null, 60]], [[5, 3, 8]], [[1, 2, 3, 4, null, null, 5, 6, null, null, 7]]],
    solve: (r) => {
      let best = 0;
      const h = (n) => { if (!n) return 0; const l = h(n.left), ri = h(n.right); best = Math.max(best, l + ri); return 1 + Math.max(l, ri); };
      h(r); return best;
    }
  },
  {
    sr: 225,
    description: 'Given a binary tree `root`, determine if it is height-balanced (for every node, the heights of left and right subtrees differ by at most 1).',
    constraints: ['0 <= number of nodes <= 5000'],
    hints: ['Return `-1` as a sentinel height whenever any subtree is unbalanced to achieve O(n) single-pass validation.'],
    executionSpec: { methodName: 'isBalanced', params: [{ name: 'root', type: 'treenode' }], returnType: 'bool' },
    inputs: [[[3, 9, 20, null, null, 15, 7]], [[1, 2, 2, 3, 3, null, null, 4, 4]], [[]], [[1]], [[1, 2]], [[1, 2, null, 3]], [[1, 2, 3, 4, 5, 6, 7]], [[1, 2, 2, 3, null, null, 3, 4, null, null, 4]], [[5, 3, 8, 1, 4]], [[1, null, 2, null, 3]], [[1, 2, 3, 4]]],
    solve: (r) => {
      const h = (n) => {
        if (!n) return 0;
        const l = h(n.left), ri = h(n.right);
        if (l < 0 || ri < 0 || Math.abs(l - ri) > 1) return -1;
        return 1 + Math.max(l, ri);
      };
      return h(r) >= 0;
    }
  },
  {
    sr: 226,
    description: 'Given the `root` of a binary tree and an integer `targetSum`, return `true` if the tree has a root-to-leaf path such that adding up all the values along the path equals `targetSum`.',
    constraints: ['0 <= number of nodes <= 5000', '-1000 <= Node.val, targetSum <= 1000'],
    hints: ['Subtract `root.val` from `targetSum`; return `true` at a leaf if remaining target equals 0.'],
    executionSpec: { methodName: 'hasPathSum', params: [{ name: 'root', type: 'treenode' }, { name: 'targetSum', type: 'int' }], returnType: 'bool' },
    inputs: [
      [[5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1], 22],
      [[1, 2, 3], 5],
      [[], 0],
      [[1], 1],
      [[1], 2],
      [[1, 2], 1],
      [[1, 2], 3],
      [[-2, null, -3], -5],
      [[5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1], 26],
      [[1, -2, -3, 1, 3, -2, null, -1], -1],
      [[10, 5, 15], 15]
    ],
    solve: (r, t) => {
      const f = (n, rem) => (!n ? false : !n.left && !n.right ? rem === n.val : f(n.left, rem - n.val) || f(n.right, rem - n.val));
      return f(r, t);
    }
  },
  {
    sr: 227,
    description: 'Given the `root` of a binary tree and `targetSum`, return all root-to-leaf paths where the sum of node values in the path equals `targetSum`.',
    constraints: ['0 <= number of nodes <= 5000'],
    hints: ['Maintain a current path list with DFS backtracking and push a copy when at a leaf with remaining sum 0.'],
    executionSpec: { methodName: 'pathSum', params: [{ name: 'root', type: 'treenode' }, { name: 'targetSum', type: 'int' }], returnType: 'list_int_arr', judgeMode: 'unordered_outer' },
    inputs: [
      [[5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1], 22],
      [[1, 2, 3], 5],
      [[1, 2], 0],
      [[], 0],
      [[1], 1],
      [[1, 2, 2], 3],
      [[-2, null, -3], -5],
      [[1, 2, 3, 4, 2], 5],
      [[10, 5, 15, 5, 5], 20],
      [[1, -2, -3, 1, 3, -2, null, -1], -1],
      [[3, 4, 5, 1, 2], 8]
    ],
    solve: (r, t) => {
      const res = [], cur = [];
      const d = (n, rem) => {
        if (!n) return;
        cur.push(n.val);
        if (!n.left && !n.right && rem === n.val) res.push([...cur]);
        else { d(n.left, rem - n.val); d(n.right, rem - n.val); }
        cur.pop();
      };
      d(r, t);
      return res;
    }
  },
  {
    sr: 228,
    description: 'You are given the `root` of a binary tree containing digits `0` to `9` only. Each root-to-leaf path represents a number. Return the total sum of all root-to-leaf numbers.',
    constraints: ['1 <= number of nodes <= 1000', '0 <= Node.val <= 9'],
    hints: ['Carry `curNum = curNum * 10 + node.val` down DFS and return `curNum` at leaf nodes.'],
    executionSpec: { methodName: 'sumNumbers', params: [{ name: 'root', type: 'treenode' }], returnType: 'int' },
    inputs: [[[1, 2, 3]], [[4, 9, 0, 5, 1]], [[0]], [[9]], [[1, 0]], [[1, 2, 3, 4, 5]], [[5, 3, 8, 1, 4, 7, 9]], [[1, null, 5]], [[2, 1, 4, null, 3]], [[1, 9, 9]], [[3, 0, 1]]],
    solve: (r) => {
      const d = (n, cur) => (!n ? 0 : (cur = cur * 10 + n.val, !n.left && !n.right ? cur : d(n.left, cur) + d(n.right, cur)));
      return d(r, 0);
    }
  },
  {
    sr: 229,
    description: 'Given the `root` of a binary tree, find the maximum value `v` for which there exist different nodes `a` and `b` where `v = |a.val - b.val|` and `a` is an ancestor of `b`.',
    constraints: ['2 <= number of nodes <= 5000', '0 <= Node.val <= 10^5'],
    hints: ['Pass `[minSoFar, maxSoFar]` along each root-to-leaf path; return `maxSoFar - minSoFar` at leaves.'],
    executionSpec: { methodName: 'maxAncestorDiff', params: [{ name: 'root', type: 'treenode' }], returnType: 'int' },
    inputs: [
      [[8, 3, 10, 1, 6, null, 14, null, null, 4, 7, 13]],
      [[1, null, 2, null, 0, 3]],
      [[2, 5]],
      [[10, 10, 10]],
      [[5, 1, 9]],
      [[0, 100]],
      [[50, 20, 80, 5, 30]],
      [[1, 2, 3, 4, 5]],
      [[100, 1, null, 200]],
      [[7, 3, 12, 1, 5]],
      [[4, 8, 5, 0, 1, null, 6]]
    ],
    solve: (r) => {
      const d = (n, mn, mx) => (!n ? mx - mn : Math.max(d(n.left, Math.min(mn, n.val), Math.max(mx, n.val)), d(n.right, Math.min(mn, n.val), Math.max(mx, n.val))));
      return d(r, r.val, r.val);
    }
  },
  {
    sr: 230,
    description: 'Given a binary tree `root`, find the lowest common ancestor (LCA) node of two given nodes `p` and `q` inside `root`.',
    constraints: ['2 <= number of nodes <= 10^5', 'All Node.val are unique', 'p != q and both exist in tree'],
    hints: ['Postorder DFS: if `root == p || root == q || !root` return `root`. If both left and right recursive calls return non-null, `root` is the LCA.'],
    executionSpec: { methodName: 'lowestCommonAncestor', params: [{ name: 'root', type: 'treenode' }, { name: 'p', type: 'treenode', isTreeNodeVal: true }, { name: 'q', type: 'treenode', isTreeNodeVal: true }], returnType: 'treenode', mode: 'tree_node_ref', returnNodeVal: true },
    inputs: [
      [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 5, 1],
      [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 5, 4],
      [[1, 2], 1, 2],
      [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 6, 4],
      [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 7, 8],
      [[1, 2, 3, 4, 5], 4, 5],
      [[1, 2, 3, 4, 5], 2, 3],
      [[10, 20, 30, 40, 50], 40, 10],
      [[5, 3, 8, 1, 4, 7, 9], 1, 9],
      [[5, 3, 8, 1, 4, 7, 9], 7, 9],
      [[1, 2, null, 3, null, 4], 3, 4]
    ],
    solve: (root, p, q) => {
      const lca = (n) => {
        if (!n || n === p || n === q) return n;
        const l = lca(n.left), r = lca(n.right);
        return l && r ? n : l || r;
      };
      return lca(root);
    }
  },
  {
    sr: 231,
    description: 'Given the `root` of a binary tree, find the maximum path sum of any non-empty sequence of nodes where each pair of adjacent nodes has an edge connecting them.',
    constraints: ['1 <= number of nodes <= 3 * 10^4', '-1000 <= Node.val <= 1000'],
    hints: ['At each node, compute `max(0, dfs(child))` contributions; update global max with `node.val + leftGain + rightGain` and return `node.val + max(leftGain, rightGain)`.'],
    executionSpec: { methodName: 'maxPathSum', params: [{ name: 'root', type: 'treenode' }], returnType: 'int' },
    inputs: [[[1, 2, 3]], [[-10, 9, 20, null, null, 15, 7]], [[-3]], [[2, -1]], [[1, -2, 3]], [[5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1]], [[-1, -2, -3]], [[10, 2, 10, 20, 1, null, -25, null, null, null, null, 3, 4]], [[1, 2, 3, 4, 5]], [[9, 6, -3, null, null, -6, 2, null, null, 2]], [[0]]],
    solve: (r) => {
      let best = -Infinity;
      const d = (n) => {
        if (!n) return 0;
        const l = Math.max(0, d(n.left)), ri = Math.max(0, d(n.right));
        best = Math.max(best, n.val + l + ri);
        return n.val + Math.max(l, ri);
      };
      d(r); return best;
    }
  },
  {
    sr: 232,
    description: 'Given the `root` of a binary tree and an integer `targetSum`, return the number of downward paths where the sum of the values along the path equals `targetSum`. Paths do not need to start at root or end at a leaf.',
    constraints: ['0 <= number of nodes <= 1000', '-10^9 <= Node.val <= 10^9'],
    hints: ['Track prefix sums along the current root-to-node DFS path in a hash map (seed with `{0: 1}`).'],
    executionSpec: { methodName: 'pathSum', params: [{ name: 'root', type: 'treenode' }, { name: 'targetSum', type: 'int' }], returnType: 'int' },
    inputs: [
      [[10, 5, -3, 3, 2, null, 11, 3, -2, null, 1], 8],
      [[5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1], 22],
      [[], 0],
      [[1], 1],
      [[1], 0],
      [[1, -2, -3, 1, 3, -2, null, -1], -1],
      [[1, 2, 3], 3],
      [[0, 1, 1], 1],
      [[1, 1, 1, 1], 2],
      [[5, 3, 2, 3, -2], 8],
      [[10, -5, 5], 5]
    ],
    solve: (r, t) => {
      const mp = new Map([[0, 1]]);
      const d = (n, s) => {
        if (!n) return 0;
        s += n.val;
        let cnt = mp.get(s - t) || 0;
        mp.set(s, (mp.get(s) || 0) + 1);
        cnt += d(n.left, s) + d(n.right, s);
        mp.set(s, mp.get(s) - 1);
        return cnt;
      };
      return d(r, 0);
    }
  },
  {
    sr: 233,
    description: 'Given a binary tree with unique node values and a starting `target` node value, fire starts at `target` at `t = 0` and spreads to connected parent and child nodes each second. Return the minimum time to burn the entire tree.',
    constraints: ['1 <= number of nodes <= 10^5', 'All Node.val are unique'],
    hints: ['Record parent pointers via BFS/DFS from `root`, locate `target` node, then run multi-directional BFS outward counting distance layers.'],
    executionSpec: { methodName: 'minTime', params: [{ name: 'root', type: 'treenode' }, { name: 'target', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 2, 3, 4, 5, null, 6, null, null, 7, 8, null, 9, null, null, null, null, null, 10], 8],
      [[1, 2, 3, 4, 5, null, 7, 8, null, 10], 10],
      [[1], 1],
      [[1, 2, 3], 1],
      [[1, 2, 3], 2],
      [[1, 2, null, 3, null, 4], 4],
      [[1, 2, null, 3, null, 4], 1],
      [[1, 2, 3, 4, 5, 6, 7], 4],
      [[10, 20, 30, null, 40], 40],
      [[5, 3, 8, 1, 4], 5],
      [[1, 2, 3, 4, null, null, 5], 5]
    ],
    solve: (r, target) => {
      const par = new Map(); let start = null;
      const q = [r];
      while (q.length) {
        const u = q.shift(); if (u.val === target) start = u;
        if (u.left) { par.set(u.left, u); q.push(u.left); }
        if (u.right) { par.set(u.right, u); q.push(u.right); }
      }
      const vis = new Set([start]); let qb = [start], time = -1;
      while (qb.length) {
        const nq = [];
        for (const u of qb) {
          for (const nb of [u.left, u.right, par.get(u)]) if (nb && !vis.has(nb)) { vis.add(nb); nq.push(nb); }
        }
        qb = nq; time++;
      }
      return Math.max(0, time);
    }
  },
  {
    sr: 234,
    description: 'Given the `root` of a binary tree, a reference to node `target`, and an integer `k`, return an array of values of all nodes at exact graph distance `k` from `target`.',
    constraints: ['1 <= number of nodes <= 500', 'All Node.val are unique', '0 <= k <= 1000'],
    hints: ['Map node -> parent using DFS/BFS, then run BFS starting at `target` stopping at level `k`.'],
    executionSpec: { methodName: 'distanceK', params: [{ name: 'root', type: 'treenode' }, { name: 'target', type: 'treenode', isTreeNodeVal: true }, { name: 'k', type: 'int' }], returnType: 'int[]', mode: 'tree_node_ref', judgeMode: 'unordered_array' },
    inputs: [
      [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 5, 2],
      [[1], 1, 3],
      [[1], 1, 0],
      [[0, 1, null, 3, 2], 2, 1],
      [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 5, 0],
      [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 3, 2],
      [[1, 2, 3, 4, 5, 6, 7], 4, 3],
      [[1, 2, 3, 4, 5], 2, 1],
      [[10, 20, 30], 20, 2],
      [[1, 2, null, 3, null, 4], 4, 3],
      [[5, 3, 8, 1, 4], 3, 2]
    ],
    solve: (r, target, k) => {
      const par = new Map();
      const dfs = (u, p) => { if (!u) return; if (p) par.set(u, p); dfs(u.left, u); dfs(u.right, u); };
      dfs(r, null);
      const vis = new Set([target]); let q = [target], dist = 0;
      while (q.length && dist < k) {
        const nq = [];
        for (const u of q) for (const nb of [u.left, u.right, par.get(u)]) if (nb && !vis.has(nb)) { vis.add(nb); nq.push(nb); }
        q = nq; dist++;
      }
      return dist === k ? q.map((n) => n.val) : [];
    }
  },
  {
    sr: 235,
    description: 'Given a binary tree `root` with unique values `1..n` and integers `startValue` and `destValue`, return the shortest step-by-step path string using `"L"` (left child), `"R"` (right child), and `"U"` (parent) from `startValue` to `destValue`.',
    constraints: ['2 <= n <= 10^5', 'All node values are distinct', 'startValue != destValue'],
    hints: ['Find paths from root to `startValue` and `destValue`, strip their common prefix (at LCA), convert `start` remaining moves to `"U"`s, and append `dest` moves.'],
    executionSpec: { methodName: 'getDirections', params: [{ name: 'root', type: 'treenode' }, { name: 'startValue', type: 'int' }, { name: 'destValue', type: 'int' }], returnType: 'string' },
    inputs: [
      [[5, 1, 2, 3, null, 6, 4], 3, 6],
      [[2, 1], 2, 1],
      [[2, 1], 1, 2],
      [[5, 1, 2, 3, null, 6, 4], 3, 4],
      [[5, 1, 2, 3, null, 6, 4], 6, 3],
      [[1, 2, 3, 4, 5, 6, 7], 4, 5],
      [[1, 2, 3, 4, 5, 6, 7], 2, 7],
      [[1, 2, null, 3, null, 4], 4, 1],
      [[1, null, 2, null, 3], 1, 3],
      [[10, 5, 15, 2, 7], 7, 2],
      [[3, 5, 1, 6, 2, 0, 8], 6, 8]
    ],
    solve: (r, s, d) => {
      const find = (n, tgt, path) => {
        if (!n) return false;
        if (n.val === tgt) return true;
        path.push('L'); if (find(n.left, tgt, path)) return true; path.pop();
        path.push('R'); if (find(n.right, tgt, path)) return true; path.pop();
        return false;
      };
      const ps = [], pd = [];
      find(r, s, ps); find(r, d, pd);
      let i = 0; while (i < ps.length && i < pd.length && ps[i] === pd[i]) i++;
      return 'U'.repeat(ps.length - i) + pd.slice(i).join('');
    }
  },
  {
    sr: 236,
    description: 'Given two binary trees `root1` and `root2`, merge them so overlapping nodes sum their values and non-null nodes take place of missing ones. Return the merged tree.',
    constraints: ['0 <= number of nodes <= 2000'],
    hints: ['Recursively build a node with `(r1 ? r1.val : 0) + (r2 ? r2.val : 0)` if either is non-null.'],
    executionSpec: { methodName: 'mergeTrees', params: [{ name: 'root1', type: 'treenode' }, { name: 'root2', type: 'treenode' }], returnType: 'treenode' },
    inputs: [
      [[1, 3, 2, 5], [2, 1, 3, null, 4, null, 7]],
      [[1], [1, 2]],
      [[], []],
      [[], [1]],
      [[1], []],
      [[1, 2, 3], [4, 5, 6]],
      [[1, 2], [1, null, 3]],
      [[-1, 5], [1, -5]],
      [[10, 20, 30], [5]],
      [[1, 2, 3, 4], [1, 2, 3, null, 5]],
      [[3, 1, 4], [2, 5]]
    ],
    solve: (a, b, { TreeNode }) => {
      const m = (x, y) => (!x ? y : !y ? x : new TreeNode(x.val + y.val, m(x.left, y.left), m(x.right, y.right)));
      return m(a, b);
    }
  },
  {
    sr: 237,
    description: 'Given a binary tree `root`, return `true` if every non-leaf node satisfies the Children Sum Property (`node.val == (left ? left.val : 0) + (right ? right.val : 0)`). Leaf nodes satisfy the property automatically.',
    constraints: ['1 <= number of nodes <= 10^5'],
    hints: ['Check leaf base case (`!node || (!node.left && !node.right)`), verify child sum, and recurse on both subtrees.'],
    executionSpec: { methodName: 'isSumProperty', params: [{ name: 'root', type: 'treenode' }], returnType: 'bool' },
    inputs: [
      [[35, 20, 15, 15, 5, 10, 5]],
      [[1, 4, 3, 5]],
      [[10]],
      [[10, 10]],
      [[10, null, 10]],
      [[10, 4, 6]],
      [[10, 4, 5]],
      [[20, 12, 8, 5, 7, 3, 5]],
      [[5, 2, 3, 1, 1]],
      [[5, 2, 3, 1, 2]],
      [[0, 0, 0]]
    ],
    solve: (r) => {
      const ok = (n) => {
        if (!n || (!n.left && !n.right)) return true;
        const sum = (n.left ? n.left.val : 0) + (n.right ? n.right.val : 0);
        return n.val === sum && ok(n.left) && ok(n.right);
      };
      return ok(r);
    }
  },
  {
    sr: 238,
    description: 'Given two integer arrays `preorder` and `inorder` of a binary tree with unique node values, construct and return the binary tree.',
    constraints: ['1 <= preorder.length <= 3000', 'All node values are unique'],
    hints: ['First element of `preorder` is the root; look up its index in `inorder` via a hash map to divide left and right subtree sizes.'],
    executionSpec: { methodName: 'buildTree', params: [{ name: 'preorder', type: 'int[]' }, { name: 'inorder', type: 'int[]' }], returnType: 'treenode' },
    inputs: [
      [[3, 9, 20, 15, 7], [9, 3, 15, 20, 7]],
      [[-1], [-1]],
      [[1, 2], [2, 1]],
      [[1, 2], [1, 2]],
      [[1, 2, 4, 5, 3, 6, 7], [4, 2, 5, 1, 6, 3, 7]],
      [[1, 2, 3], [3, 2, 1]],
      [[1, 2, 3], [1, 2, 3]],
      [[5, 3, 1, 4, 8, 7, 9], [1, 3, 4, 5, 7, 8, 9]],
      [[10, 20, 30], [20, 10, 30]],
      [[1, 2, 4, 3], [4, 2, 1, 3]],
      [[7, 2, 5], [2, 7, 5]]
    ],
    solve: (pre, ino, { TreeNode }) => {
      const idx = new Map(ino.map((v, i) => [v, i]));
      let pi = 0;
      const b = (l, r) => {
        if (l > r) return null;
        const val = pre[pi++], m = idx.get(val);
        return new TreeNode(val, b(l, m - 1), b(m + 1, r));
      };
      return b(0, ino.length - 1);
    }
  },
  {
    sr: 239,
    description: 'Given two integer arrays `inorder` and `postorder` of a binary tree with unique values, construct and return the binary tree.',
    constraints: ['1 <= inorder.length <= 3000', 'All node values are unique'],
    hints: ['Last element of `postorder` is the root. Build the **right** subtree before the **left** subtree when iterating `postorder` backward.'],
    executionSpec: { methodName: 'buildTree', params: [{ name: 'inorder', type: 'int[]' }, { name: 'postorder', type: 'int[]' }], returnType: 'treenode' },
    inputs: [
      [[9, 3, 15, 20, 7], [9, 15, 7, 20, 3]],
      [[-1], [-1]],
      [[2, 1], [2, 1]],
      [[1, 2], [2, 1]],
      [[4, 2, 5, 1, 6, 3, 7], [4, 5, 2, 6, 7, 3, 1]],
      [[3, 2, 1], [3, 2, 1]],
      [[1, 2, 3], [3, 2, 1]],
      [[1, 3, 4, 5, 7, 8, 9], [1, 4, 3, 7, 9, 8, 5]],
      [[20, 10, 30], [20, 30, 10]],
      [[4, 2, 1, 3], [4, 2, 3, 1]],
      [[2, 7, 5], [2, 5, 7]]
    ],
    solve: (ino, post, { TreeNode }) => {
      const idx = new Map(ino.map((v, i) => [v, i]));
      let pi = post.length - 1;
      const b = (l, r) => {
        if (l > r) return null;
        const val = post[pi--], m = idx.get(val);
        const rt = b(m + 1, r), lt = b(l, m - 1);
        return new TreeNode(val, lt, rt);
      };
      return b(0, ino.length - 1);
    }
  },
  {
    sr: 240,
    description: 'Given the `root` of a binary tree, flatten the tree into a right-skewed "linked list" in-place following preorder traversal order (`left` becomes `null`, `right` points to next preorder node).',
    constraints: ['0 <= number of nodes <= 2000'],
    hints: ['Morris-like rewiring: if `cur.left` exists, connect the rightmost node of `cur.left` to `cur.right`, then move `cur.left` to `cur.right`.'],
    executionSpec: { methodName: 'flatten', params: [{ name: 'root', type: 'treenode' }], returnType: 'void', mode: 'in_place' },
    inputs: [[[1, 2, 5, 3, 4, null, 6]], [[]], [[0]], [[1, 2]], [[1, null, 2]], [[1, 2, 3]], [[1, 2, 3, 4, 5, 6, 7]], [[5, 3, 8, 1, 4]], [[1, 2, null, 3]], [[1, 2, 3, null, 4]], [[10, 5, 15, null, null, 12, 20]]],
    solve: (r) => {
      let cur = r;
      while (cur) {
        if (cur.left) {
          let pred = cur.left;
          while (pred.right) pred = pred.right;
          pred.right = cur.right;
          cur.right = cur.left;
          cur.left = null;
        }
        cur = cur.right;
      }
    }
  },
  {
    sr: 241,
    description: 'Given a level-order comma-separated string representation of a binary tree `data` (where empty children are `"null"`, e.g. `"1,2,3,null,null,4,5"` or `""`), deserialize `data` back into a binary tree and return its `root`.',
    constraints: ['0 <= number of nodes <= 10^4'],
    hints: ['Split `data` by `","`, create root from index 0, and use a BFS queue to attach non-null left/right children sequentially.'],
    executionSpec: { methodName: 'deserialize', params: [{ name: 'data', type: 'string' }], returnType: 'treenode' },
    inputs: [
      ['1,2,3,null,null,4,5'],
      [''],
      ['1'],
      ['1,2'],
      ['1,null,2'],
      ['1,2,3,4,5,6,7'],
      ['-10,9,20,null,null,15,7'],
      ['5,3,8,1,4'],
      ['10,null,20,null,30'],
      ['4,2,7,1,3,6,9'],
      ['0']
    ],
    solve: (data, { TreeNode }) => {
      if (!data) return null;
      const p = data.split(',');
      if (!p.length || p[0] === 'null') return null;
      const r = new TreeNode(Number(p[0])), q = [r];
      let i = 1;
      while (q.length && i < p.length) {
        const u = q.shift();
        if (i < p.length && p[i] !== 'null') { u.left = new TreeNode(Number(p[i])); q.push(u.left); } i++;
        if (i < p.length && p[i] !== 'null') { u.right = new TreeNode(Number(p[i])); q.push(u.right); } i++;
      }
      return r;
    }
  },
  {
    sr: 242,
    description: 'Given the `root` of a binary search tree (BST) and an integer `val`, find the node in the BST with `node.val == val` and return the subtree rooted at that node (or `null` if not found).',
    constraints: ['1 <= number of nodes <= 5000'],
    hints: ['Move left when `val < root.val`, right when `val > root.val`, or return `root` when equal.'],
    executionSpec: { methodName: 'searchBST', params: [{ name: 'root', type: 'treenode' }, { name: 'val', type: 'int' }], returnType: 'treenode' },
    inputs: [
      [[4, 2, 7, 1, 3], 2],
      [[4, 2, 7, 1, 3], 5],
      [[4, 2, 7, 1, 3], 4],
      [[1], 1],
      [[1], 2],
      [[8, 3, 10, 1, 6, null, 14], 6],
      [[8, 3, 10, 1, 6, null, 14], 14],
      [[5, 2, 8, null, 4], 4],
      [[10, 5, 15], 1],
      [[2, 1, 3], 3],
      [[20, 10, 30, 5, 15], 10]
    ],
    solve: (r, v) => { while (r && r.val !== v) r = v < r.val ? r.left : r.right; return r; }
  },
  {
    sr: 243,
    description: 'Given the `root` of a non-empty Binary Search Tree, find and return the minimum element in the BST.',
    constraints: ['1 <= number of nodes <= 10^4'],
    hints: ['Keep following `root = root.left` until `root.left == null`; the leftmost node holds the minimum value.'],
    executionSpec: { methodName: 'minValue', params: [{ name: 'root', type: 'treenode' }], returnType: 'int' },
    inputs: [[[5, 4, 6, 3, null, null, 7, 1]], [[10, 5, 20, 2]], [[42]], [[9, null, 10, null, 11]], [[8, 3, 10, 1, 6]], [[20, 10, 30, 5, 15, 25, 35]], [[1, null, 2]], [[100, 50]], [[4, 2, 7, 1, 3]], [[50, 25, 75, 10]], [[-5, -10, 0]]],
    solve: (r) => { while (r.left) r = r.left; return r.val; }
  },
  {
    sr: 244,
    description: 'Given the `root` node of a BST and a value `val` not already in the BST, insert `val` as a new leaf node into the BST preserving the BST invariant, and return the root.',
    constraints: ['0 <= number of nodes <= 10^4', 'val does not exist in the BST'],
    hints: ['Walk left or right comparing `val` with `cur.val` and attach a new `TreeNode(val)` at the first `null` child slot reached.'],
    executionSpec: { methodName: 'insertIntoBST', params: [{ name: 'root', type: 'treenode' }, { name: 'val', type: 'int' }], returnType: 'treenode' },
    inputs: [
      [[4, 2, 7, 1, 3], 5],
      [[40, 20, 60, 10, 30, 50, 70], 25],
      [[], 5],
      [[10], 5],
      [[10], 15],
      [[4, 2, 7, 1, 3], 0],
      [[4, 2, 7, 1, 3], 8],
      [[8, 3, 10, 1, 6, null, 14], 4],
      [[5, 2, 8], 6],
      [[2, 1, 3], 4],
      [[100, 50, 150], 75]
    ],
    solve: (r, v, { TreeNode }) => {
      if (!r) return new TreeNode(v);
      let c = r;
      while (true) {
        if (v < c.val) { if (!c.left) { c.left = new TreeNode(v); break; } c = c.left; }
        else { if (!c.right) { c.right = new TreeNode(v); break; } c = c.right; }
      }
      return r;
    }
  },
  {
    sr: 245,
    description: 'Given a Binary Search Tree `root` and an integer `key`, return `[floor, ceil]` where `floor` is the greatest value `<= key` (`-1` if none) and `ceil` is the smallest value `>= key` (`-1` if none).',
    constraints: ['1 <= number of nodes <= 10^5', '0 <= Node.val, key <= 10^6'],
    hints: ['Descend the BST iteratively: if `cur.val == key` return `[key, key]`; record candidates on each left or right turn.'],
    executionSpec: { methodName: 'floorCeilBST', params: [{ name: 'root', type: 'treenode' }, { name: 'key', type: 'int' }], returnType: 'int[]' },
    inputs: [
      [[8, 5, 12, 4, 7, 10, 14], 6],
      [[8, 5, 12, 4, 7, 10, 14], 12],
      [[8, 5, 12, 4, 7, 10, 14], 2],
      [[8, 5, 12, 4, 7, 10, 14], 20],
      [[10], 10],
      [[10], 5],
      [[10], 15],
      [[5, 1, 7, null, 2, null, null, null, 3], 4],
      [[50, 30, 70, 20, 40, 60, 80], 55],
      [[20, 10, 30], 25],
      [[4, 2, 6, 1, 3, 5, 7], 3]
    ],
    solve: (r, key) => {
      let fl = -1, ce = -1, c = r;
      while (c) {
        if (c.val === key) return [key, key];
        if (c.val < key) { fl = c.val; c = c.right; } else { ce = c.val; c = c.left; }
      }
      return [fl, ce];
    }
  },
  {
    sr: 246,
    description: 'Given the `root` of a BST and a reference node `x` inside it, return the inorder successor node of `x` (the smallest node in the BST with value strictly greater than `x.val`), or `null` if none exists.',
    constraints: ['1 <= number of nodes <= 10^4', 'All values in BST are unique'],
    hints: ['Walk from `root`: whenever `cur.val > x.val`, save `succ = cur` and move left; else move right (`cur = cur.right`). Runs in O(h) time and O(1) space.'],
    executionSpec: { methodName: 'inorderSuccessor', params: [{ name: 'root', type: 'treenode' }, { name: 'x', type: 'treenode', isTreeNodeVal: true }], returnType: 'treenode', mode: 'tree_node_ref', returnNodeVal: true },
    inputs: [
      [[2, 1, 3], 1],
      [[20, 8, 22, 4, 12, null, null, 10, 14], 8],
      [[20, 8, 22, 4, 12, null, null, 10, 14], 14],
      [[20, 8, 22, 4, 12, null, null, 10, 14], 22],
      [[5, 3, 6, 2, 4, null, null, 1], 1],
      [[5, 3, 6, 2, 4, null, null, 1], 4],
      [[10], 10],
      [[10, 5, 15, 2, 7, 12, 20], 10],
      [[10, 5, 15, 2, 7, 12, 20], 7],
      [[10, 5, 15, 2, 7, 12, 20], 20],
      [[4, 2, 6, 1, 3, 5, 7], 3]
    ],
    solve: (root, x) => {
      let succ = null, c = root;
      while (c) { if (c.val > x.val) { succ = c; c = c.left; } else c = c.right; }
      return succ;
    }
  },
  {
    sr: 247,
    description: 'Given a Binary Search Tree `root`, find the lowest common ancestor (LCA) node of two given nodes `p` and `q` in the BST.',
    constraints: ['2 <= number of nodes <= 10^5', 'All Node.val are unique BST values'],
    hints: ['If both `p.val` and `q.val` are `< cur.val`, move left; if both `> cur.val`, move right; otherwise `cur` is the split point (LCA).'],
    executionSpec: { methodName: 'lowestCommonAncestor', params: [{ name: 'root', type: 'treenode' }, { name: 'p', type: 'treenode', isTreeNodeVal: true }, { name: 'q', type: 'treenode', isTreeNodeVal: true }], returnType: 'treenode', mode: 'tree_node_ref', returnNodeVal: true },
    inputs: [
      [[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 2, 8],
      [[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 2, 4],
      [[2, 1], 2, 1],
      [[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 3, 5],
      [[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 7, 9],
      [[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 0, 5],
      [[10, 5, 15, 2, 7], 2, 7],
      [[10, 5, 15, 2, 7], 2, 15],
      [[20, 10, 30, 5, 15, 25, 35], 5, 15],
      [[20, 10, 30, 5, 15, 25, 35], 25, 35],
      [[4, 2, 6], 2, 6]
    ],
    solve: (r, p, q) => {
      while (r) {
        if (p.val < r.val && q.val < r.val) r = r.left;
        else if (p.val > r.val && q.val > r.val) r = r.right;
        else return r;
      }
      return null;
    }
  },
  {
    sr: 248,
    description: 'Given the `root` of a binary tree, determine if it is a valid Binary Search Tree (strictly less on the entire left subtree, strictly greater on the entire right subtree).',
    constraints: ['1 <= number of nodes <= 10^4', '-2^31 <= Node.val <= 2^31 - 1'],
    hints: ['Pass valid open interval `(lo, hi)` using 64-bit bounds (or `-Infinity, +Infinity`) recursively, or check strictly increasing inorder traversal.'],
    executionSpec: { methodName: 'isValidBST', params: [{ name: 'root', type: 'treenode' }], returnType: 'bool' },
    inputs: [
      [[2, 1, 3]],
      [[5, 1, 4, null, null, 3, 6]],
      [[5, 4, 6, null, null, 3, 7]],
      [[1]],
      [[1, 1]],
      [[2147483647]],
      [[-2147483648, null, 2147483647]],
      [[10, 5, 15, 2, 7, 12, 20]],
      [[10, 5, 15, null, null, 6, 20]],
      [[3, 1, 5, 0, 2, 4, 6]],
      [[0, -1]]
    ],
    solve: (r) => {
      const ok = (n, lo, hi) => (!n ? true : n.val > lo && n.val < hi && ok(n.left, lo, n.val) && ok(n.right, n.val, hi));
      return ok(r, -Infinity, Infinity);
    }
  },
  {
    sr: 249,
    description: 'Given the `root` of a Binary Search Tree and a 1-indexed integer `k`, return the `k`-th smallest value among all nodes in the BST.',
    constraints: ['1 <= k <= number of nodes <= 10^4'],
    hints: ['Inorder traversal visits BST nodes in ascending order; stop on the `k`-th visited node.'],
    executionSpec: { methodName: 'kthSmallest', params: [{ name: 'root', type: 'treenode' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[3, 1, 4, null, 2], 1],
      [[5, 3, 6, 2, 4, null, null, 1], 3],
      [[1], 1],
      [[2, 1, 3], 2],
      [[2, 1, 3], 3],
      [[10, 5, 15, 2, 7, 12, 20], 5],
      [[10, 5, 15, 2, 7, 12, 20], 7],
      [[8, 3, 10, 1, 6, null, 14, null, null, 4, 7], 4],
      [[4, 2, 6, 1, 3, 5, 7], 1],
      [[4, 2, 6, 1, 3, 5, 7], 6],
      [[20, 10, 30], 2]
    ],
    solve: (r, k) => {
      let ans = 0, cnt = 0;
      const ino = (n) => { if (!n || cnt >= k) return; ino(n.left); if (++cnt === k) ans = n.val; ino(n.right); };
      ino(r);
      return ans;
    }
  },
  {
    sr: 250,
    description: 'Given a root node reference of a BST and a `key`, delete the node with the given key in the BST and return the updated root. When deleting a node with two children, replace it with its **inorder successor** (smallest node in its right subtree).',
    constraints: ['0 <= number of nodes <= 10^4', 'All values are unique'],
    hints: ['Locate the node recursively; on match with two children copy minimum of right subtree into `root.val` and recursively delete that minimum from `root.right`.'],
    executionSpec: { methodName: 'deleteNode', params: [{ name: 'root', type: 'treenode' }, { name: 'key', type: 'int' }], returnType: 'treenode' },
    inputs: [
      [[5, 3, 6, 2, 4, null, 7], 3],
      [[5, 3, 6, 2, 4, null, 7], 0],
      [[], 0],
      [[1], 1],
      [[5, 3, 6, 2, 4, null, 7], 5],
      [[5, 3, 6, 2, 4, null, 7], 7],
      [[5, 3, 6, 2, 4, null, 7], 6],
      [[10, 5, 15, 2, 7, 12, 20], 10],
      [[2, 1, 3], 2],
      [[4, 2, 6, 1, 3, 5, 7], 4],
      [[10, 5, null, 2], 5]
    ],
    solve: (r, key) => {
      const del = (n, k) => {
        if (!n) return null;
        if (k < n.val) n.left = del(n.left, k);
        else if (k > n.val) n.right = del(n.right, k);
        else {
          if (!n.left) return n.right;
          if (!n.right) return n.left;
          let s = n.right; while (s.left) s = s.left;
          n.val = s.val; n.right = del(n.right, s.val);
        }
        return n;
      };
      return del(r, key);
    }
  },
  {
    sr: 251,
    description: 'Given the `root` of a Binary Search Tree and an integer `k`, return `true` if there exist two distinct elements in the BST such that their sum is equal to `k`.',
    constraints: ['1 <= number of nodes <= 10^4'],
    hints: ['Use BST Iterator two-pointer (`next()` ascending + `before()` descending) for O(h) space, or collect complements in a HashSet.'],
    executionSpec: { methodName: 'findTarget', params: [{ name: 'root', type: 'treenode' }, { name: 'k', type: 'int' }], returnType: 'bool' },
    inputs: [
      [[5, 3, 6, 2, 4, null, 7], 9],
      [[5, 3, 6, 2, 4, null, 7], 28],
      [[1], 2],
      [[2, 1, 3], 4],
      [[2, 1, 3], 1],
      [[2, 1, 3], 3],
      [[10, 5, 15, 2, 7], 12],
      [[10, 5, 15, 2, 7], 20],
      [[4, 2, 6, 1, 3, 5, 7], 13],
      [[-5, -10, 0], -15],
      [[5, 3, 6, 2, 4, null, 7], 10]
    ],
    solve: (r, k) => {
      const s = new Set();
      const dfs = (n) => (!n ? false : s.has(k - n.val) || (s.add(n.val), dfs(n.left) || dfs(n.right)));
      return dfs(r);
    }
  },
  {
    sr: 252,
    description: 'Given an integer array `nums` sorted in strictly ascending order, convert it to a height-balanced BST by always picking the middle element `floor((left + right) / 2)` as root.',
    constraints: ['1 <= nums.length <= 10^4'],
    hints: ['Use divide and conquer on `[l, r]`, selecting `mid = Math.floor((l + r) / 2)` as root and recursing on `[l, mid - 1]` and `[mid + 1, r]`.'],
    executionSpec: { methodName: 'sortedArrayToBST', params: [{ name: 'nums', type: 'int[]' }], returnType: 'treenode' },
    inputs: [[[-10, -3, 0, 5, 9]], [[1, 3]], [[0]], [[1, 2, 3]], [[1, 2, 3, 4, 5, 6, 7]], [[-5, 0, 5]], [[1, 2, 3, 4]], [[10, 20, 30, 40, 50]], [[2, 4, 6, 8, 10, 12]], [[7, 8, 9]], [[-100, -50, 0, 50, 100]]],
    solve: (nums, { TreeNode }) => {
      const b = (l, r) => (l > r ? null : (() => { const m = (l + r) >> 1; return new TreeNode(nums[m], b(l, m - 1), b(m + 1, r)); })());
      return b(0, nums.length - 1);
    }
  },
  {
    sr: 253,
    description: 'Given an array of integers `preorder` representing the preorder traversal of a BST, construct the unique BST and return its root.',
    constraints: ['1 <= preorder.length <= 100', 'All values of preorder are unique'],
    hints: ['Pass an upper bound `bound` in DFS: if `preorder[i] > bound`, return `null`; otherwise construct node and recurse left with `val` bound and right with `bound`.'],
    executionSpec: { methodName: 'bstFromPreorder', params: [{ name: 'preorder', type: 'int[]' }], returnType: 'treenode' },
    inputs: [[[8, 5, 1, 7, 10, 12]], [[1, 3]], [[1]], [[4, 2]], [[10, 5, 1, 7, 40, 50]], [[5, 3, 2, 4, 8, 6, 9]], [[20, 10, 30]], [[3, 2, 1]], [[1, 2, 3]], [[6, 2, 0, 4, 3, 5, 8, 7, 9]], [[100, 50, 25, 75, 150]]],
    solve: (pre, { TreeNode }) => {
      let i = 0;
      const b = (hi) => { if (i >= pre.length || pre[i] > hi) return null; const v = pre[i++]; return new TreeNode(v, b(v), b(hi)); };
      return b(Infinity);
    }
  },
  {
    sr: 254,
    description: 'Given the `root` of a Binary Search Tree, return a balanced Binary Search Tree with the same node values (picking left-middle `floor((l + r) / 2)` when splitting sorted inorder array).',
    constraints: ['1 <= number of nodes <= 10^4'],
    hints: ['Extract sorted node values via inorder DFS, then reconstruct balanced BST from sorted array picking `mid = (l + r) >> 1`.'],
    executionSpec: { methodName: 'balanceBST', params: [{ name: 'root', type: 'treenode' }], returnType: 'treenode' },
    inputs: [
      [[1, null, 2, null, 3, null, 4]],
      [[2, 1, 3]],
      [[1]],
      [[1, null, 2]],
      [[3, 2, null, 1]],
      [[10, 5, null, 2, null, 1]],
      [[4, 2, 6, 1, 3, 5, 7]],
      [[1, null, 2, null, 3]],
      [[5, 1, null, null, 3, 2, 4]],
      [[10, null, 20, null, 30, null, 40]],
      [[8, 4, 12, 2]]
    ],
    solve: (r, { TreeNode }) => {
      const a = [];
      const ino = (n) => { if (!n) return; ino(n.left); a.push(n.val); ino(n.right); };
      ino(r);
      const b = (l, h) => (l > h ? null : (() => { const m = (l + h) >> 1; return new TreeNode(a[m], b(l, m - 1), b(m + 1, h)); })());
      return b(0, a.length - 1);
    }
  },
  {
    sr: 255,
    description: 'Given two Binary Search Trees `root1` and `root2`, return a sorted integer array containing all elements from both BSTs in non-decreasing order.',
    constraints: ['0 <= nodes in each tree <= 10^5'],
    hints: ['Perform inorder traversal on each BST to obtain two sorted arrays (or step two BST stacks simultaneously) and merge them in O(n1 + n2).'],
    executionSpec: { methodName: 'merge', params: [{ name: 'root1', type: 'treenode' }, { name: 'root2', type: 'treenode' }], returnType: 'int[]' },
    inputs: [
      [[5, 3, 6, 2, 4], [2, 1, 3, null, null, null, 7, 6]],
      [[12, 9, null, 6, 11], [8, 5, 10, 2]],
      [[], [1, 2]],
      [[2, 1, 4], [1, 0, 3]],
      [[], []],
      [[1], [1]],
      [[10, 5, 15], [20, 12, 30]],
      [[3, 1, 5], [4, 2, 6]],
      [[1, null, 8], [8, 1]],
      [[-5, -10, 0], [-3, null, 2]],
      [[4, 2, 6], [5]]
    ],
    solve: (a, b) => {
      const res = [], ino = (n) => { if (!n) return; ino(n.left); res.push(n.val); ino(n.right); };
      ino(a); ino(b);
      return res.sort((x, y) => x - y);
    }
  },
  {
    sr: 256,
    description: 'You are given the `root` of a BST where the values of exactly two nodes of the tree were swapped by mistake. Recover the tree in-place without changing its structure.',
    constraints: ['2 <= number of nodes <= 1000'],
    hints: ['During inorder traversal, record the first and second out-of-order pairs `prev.val > cur.val`, then swap `first.val` and `second.val`.'],
    executionSpec: { methodName: 'recoverTree', params: [{ name: 'root', type: 'treenode' }], returnType: 'void', mode: 'in_place' },
    inputs: [[[1, 3, null, null, 2]], [[3, 1, 4, null, null, 2]], [[2, 3, 1]], [[1, 2]], [[2, null, 1]], [[4, 2, 6, 1, 5, 3, 7]], [[5, 3, 9, -2147483648, 2]], [[10, 15, 5]], [[6, 8, 2, 0, 4]], [[2, 1, 4, null, null, 3]], [[5, 7, 6, 1, 4]]],
    solve: (r) => {
      let first = null, second = null, prev = null;
      const ino = (n) => {
        if (!n) return;
        ino(n.left);
        if (prev && prev.val > n.val) { if (!first) first = prev; second = n; }
        prev = n;
        ino(n.right);
      };
      ino(r);
      if (first && second) [first.val, second.val] = [second.val, first.val];
    }
  },
  {
    sr: 257,
    description: 'Given a binary tree `root`, find the size (number of nodes) of the largest subtree that is a valid Binary Search Tree (BST). A single leaf node is always a valid BST of size 1.',
    constraints: ['0 <= number of nodes <= 10^4'],
    hints: ['Postorder DFS returning `{isBst, size, minVal, maxVal}` from each subtree in O(n) time.'],
    executionSpec: { methodName: 'largestBst', params: [{ name: 'root', type: 'treenode' }], returnType: 'int' },
    inputs: [
      [[1, 4, 4, 6, 8]],
      [[6, 6, 2, null, 2, 1, 3]],
      [[5, 2, 4, 1, 3]],
      [[1]],
      [[]],
      [[10, 5, 15, 1, 8, null, 7]],
      [[2, 1, 3]],
      [[1, 4, 3, 2, 4, 2, 5, null, null, null, null, null, null, 4, 6]],
      [[20, 10, 30, 5, 15, 25, 35]],
      [[10, 20, 5]],
      [[8, 3, 10, 1, 6, 14]]
    ],
    solve: (r) => {
      let best = 0;
      const d = (n) => {
        if (!n) return [true, 0, Infinity, -Infinity];
        const [lb, ls, lmn, lmx] = d(n.left), [rb, rs, rmn, rmx] = d(n.right);
        if (lb && rb && n.val > lmx && n.val < rmn) {
          const sz = 1 + ls + rs;
          best = Math.max(best, sz);
          return [true, sz, Math.min(lmn, n.val), Math.max(rmx, n.val)];
        }
        return [false, 0, -Infinity, Infinity];
      };
      d(r);
      return best;
    }
  },
  {
    sr: 258,
    description: 'Implement a Trie (Prefix Tree) class `Trie` with `insert(word)`, `search(word)` (exact word match), and `startsWith(prefix)` (returns `true` if any previously inserted word begins with `prefix`).',
    constraints: ['1 <= word.length, prefix.length <= 2000', 'Lowercase English letters only'],
    hints: ['Store 26-slot child maps/arrays and an `isEnd` flag on each trie node.'],
    executionSpec: {
      mode: 'design',
      className: 'Trie',
      ctorParams: [],
      methods: [
        { name: 'insert', params: [{ name: 'word', type: 'string' }], returnType: 'void' },
        { name: 'search', params: [{ name: 'word', type: 'string' }], returnType: 'bool' },
        { name: 'startsWith', params: [{ name: 'prefix', type: 'string' }], returnType: 'bool' }
      ]
    },
    inputs: [
      [['Trie', 'insert', 'search', 'search', 'startsWith', 'insert', 'search'], [[], ['apple'], ['apple'], ['app'], ['app'], ['app'], ['app']]],
      [['Trie', 'search', 'startsWith'], [[], ['a'], ['a']]],
      [['Trie', 'insert', 'startsWith', 'search'], [[], ['hello'], ['hell'], ['hell']]],
      [['Trie', 'insert', 'insert', 'search', 'search'], [[], ['a'], ['ab'], ['a'], ['abc']]],
      [['Trie', 'insert', 'startsWith', 'startsWith'], [[], ['prepai'], ['prep'], ['prepaiz']]],
      [['Trie', 'insert', 'search', 'startsWith'], [[], ['cat'], ['car'], ['ca']]],
      [['Trie', 'insert', 'insert', 'search', 'startsWith'], [[], ['dog'], ['dodge'], ['dog'], ['dodg']]],
      [['Trie', 'insert', 'search', 'insert', 'search'], [[], ['z'], ['z'], ['zz'], ['zz']]],
      [['Trie', 'insert', 'startsWith', 'search'], [[], ['banana'], ['ban'], ['banana']]],
      [['Trie', 'insert', 'insert', 'search', 'startsWith'], [[], ['trie'], ['tree'], ['tr'], ['tr']]],
      [['Trie', 'insert', 'search', 'search'], [[], ['abc'], ['ab'], ['abc']]]
    ],
    solve: class Trie {
      constructor() { this.s = new Set(); this.p = new Set(); }
      insert(w) { this.s.add(w); for (let i = 1; i <= w.length; i++) this.p.add(w.slice(0, i)); }
      search(w) { return this.s.has(w); }
      startsWith(p) { return this.p.has(p); }
    }
  },
  {
    sr: 259,
    description: 'Design a `WordDictionary` supporting `addWord(word)` and `search(word)` where `word` may contain `\' . \'` wildcards matching any single lowercase letter.',
    constraints: ['1 <= word.length <= 25', 'At most 2 dots in search queries'],
    hints: ['Build a Trie and branch recursively across all existing children whenever encountering `\'.\'`.'],
    executionSpec: {
      mode: 'design',
      className: 'WordDictionary',
      ctorParams: [],
      methods: [
        { name: 'addWord', params: [{ name: 'word', type: 'string' }], returnType: 'void' },
        { name: 'search', params: [{ name: 'word', type: 'string' }], returnType: 'bool' }
      ]
    },
    inputs: [
      [['WordDictionary', 'addWord', 'addWord', 'addWord', 'search', 'search', 'search', 'search'], [[], ['bad'], ['dad'], ['mad'], ['pad'], ['bad'], ['.ad'], ['b..']]],
      [['WordDictionary', 'search'], [[], ['a']]],
      [['WordDictionary', 'addWord', 'search', 'search'], [[], ['a'], ['.'], ['..']]],
      [['WordDictionary', 'addWord', 'addWord', 'search', 'search'], [[], ['at'], ['and'], ['a.'], ['.at']]],
      [['WordDictionary', 'addWord', 'search', 'search'], [[], ['hello'], ['h.ll.'], ['h.llo.']]],
      [['WordDictionary', 'addWord', 'addWord', 'search', 'search'], [[], ['ab'], ['abc'], ['.b'], ['..']]],
      [['WordDictionary', 'addWord', 'search', 'addWord', 'search'], [[], ['car'], ['c.r'], ['bar'], ['.ar']]],
      [['WordDictionary', 'addWord', 'search'], [[], ['xyz'], ['...']]],
      [['WordDictionary', 'addWord', 'search', 'search'], [[], ['dot'], ['do.'], ['d.x']]],
      [['WordDictionary', 'addWord', 'addWord', 'search'], [[], ['test'], ['best'], ['.es.']]],
      [['WordDictionary', 'addWord', 'search', 'search'], [[], ['code'], ['c..e'], ['c.d']]]
    ],
    solve: class WordDictionary {
      constructor() { this.words = []; }
      addWord(w) { this.words.push(w); }
      search(p) { return this.words.some((w) => w.length === p.length && [...p].every((c, i) => c === '.' || c === w[i])); }
    }
  },
  {
    sr: 260,
    description: 'Given an array of strings `words`, find the longest string in `words` such that every proper prefix of it is also present in `words`. If multiple tie in length, return the lexicographically smallest one (or `""` if none).',
    constraints: ['1 <= words.length <= 10^4', 'Lowercase English letters only'],
    hints: ['Insert all strings into a Trie and check whether every node along a word\'s path is marked as `isEnd`.'],
    executionSpec: { methodName: 'longestString', params: [{ name: 'words', type: 'string[]' }], returnType: 'string' },
    inputs: [
      [['ab', 'a', 'abc', 'abd']],
      [['p', 'pr', 'pro', 'probl', 'problem', 'pros', 'process', 'processor']],
      [['n', 'ni', 'nin', 'ninj', 'ninja', 'ninga']],
      [['ab', 'bc']],
      [['a', 'b', 'ba', 'bca', 'bda', 'bdca']],
      [['w', 'wo', 'wor', 'worl', 'world']],
      [['z', 'a', 'ab', 'zx']],
      [['abc']],
      [['a', 'ap', 'app', 'appl', 'apple', 'apply']],
      [['b', 'bb', 'bbb', 'a', 'aa']],
      [['x', 'xy', 'xyz', 'w', 'wa', 'wab']]
    ],
    solve: (words) => {
      const set = new Set(words);
      let best = '';
      for (const w of words) {
        let ok = true;
        for (let i = 1; i < w.length; i++) if (!set.has(w.slice(0, i))) { ok = false; break; }
        if (ok && (w.length > best.length || (w.length === best.length && w < best))) best = w;
      }
      return best;
    }
  },
  {
    sr: 261,
    description: 'Given a string `s` of lowercase letters, count the total number of distinct substrings of `s`, **including the empty substring** (`""`).',
    constraints: ['1 <= s.length <= 1000'],
    hints: ['Insert all suffixes `s[i..]` into a Trie; each newly created Trie node adds 1 to the count (plus 1 for empty string).'],
    executionSpec: { methodName: 'countDistinctSubstring', params: [{ name: 's', type: 'string' }], returnType: 'int' },
    inputs: [['ababa'], ['ab'], ['a'], ['aaa'], ['abc'], ['abcd'], ['aab'], ['aba'], ['zzzz'], ['abab'], ['xyzx']],
    solve: (s) => {
      const set = new Set(['']);
      for (let i = 0; i < s.length; i++) for (let j = i + 1; j <= s.length; j++) set.add(s.slice(i, j));
      return set.size;
    }
  },
  {
    sr: 262,
    description: 'Given an `m x n` character grid `board` and an array of distinct strings `words`, return all words from `words` that can be formed in `board` by sequentially adjacent horizontal/vertical cells without reusing the same cell in a word.',
    constraints: ['1 <= m, n <= 12', '1 <= words.length <= 10^4'],
    hints: ['Build a Trie from `words` and DFS across the grid pruning branches not present in the Trie.'],
    executionSpec: { methodName: 'findWords', params: [{ name: 'board', type: 'char[][]' }, { name: 'words', type: 'string[]' }], returnType: 'list_str', judgeMode: 'unordered_array' },
    inputs: [
      [[['o', 'a', 'a', 'n'], ['e', 't', 'a', 'e'], ['i', 'h', 'k', 'r'], ['i', 'f', 'l', 'v']], ['oath', 'pea', 'eat', 'rain']],
      [[['a', 'b'], ['c', 'd']], ['abcb']],
      [[['a']], ['a', 'b']],
      [[['a', 'a']], ['aaa', 'aa', 'a']],
      [[['a', 'b'], ['c', 'd']], ['acdb', 'abdc', 'dcba']],
      [[['c', 'a', 't'], ['x', 'r', 's']], ['cat', 'car', 'rats', 'dog']],
      [[['p', 'r'], ['e', 'p']], ['prep', 'pe', 'rep']],
      [[['z', 'y'], ['x', 'w']], ['a']],
      [[['a', 'b', 'c'], ['d', 'e', 'f']], ['abc', 'abed', 'cfa']],
      [[['m', 'o'], ['o', 'n']], ['moon', 'mono', 'no']],
      [[['s', 'e', 'e']], ['see', 'es']]
    ],
    solve: (board, words) => {
      const m = board.length, n = board[0].length;
      const hasWord = (w) => {
        const vis = Array.from({ length: m }, () => new Uint8Array(n));
        const dfs = (r, c, idx) => {
          if (idx === w.length) return true;
          if (r < 0 || r >= m || c < 0 || c >= n || vis[r][c] || board[r][c] !== w[idx]) return false;
          vis[r][c] = 1;
          const ok = dfs(r + 1, c, idx + 1) || dfs(r - 1, c, idx + 1) || dfs(r, c + 1, idx + 1) || dfs(r, c - 1, idx + 1);
          vis[r][c] = 0;
          return ok;
        };
        for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (dfs(i, j, 0)) return true;
        return false;
      };
      return words.filter(hasWord);
    }
  },
  {
    sr: 263,
    description: 'Given an integer array `nums`, return the maximum result of `nums[i] XOR nums[j]` where `0 <= i <= j < nums.length`.',
    constraints: ['1 <= nums.length <= 2 * 10^5', '0 <= nums[i] <= 2^31 - 1'],
    hints: ['Insert binary representations from MSB (bit 30) to LSB into a Bitwise Trie and greedily choose the opposite bit when querying.'],
    executionSpec: { methodName: 'findMaximumXOR', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[3, 10, 5, 25, 2, 8]],
      [[14, 70, 53, 83, 49, 91, 36, 80, 92, 51, 66, 70]],
      [[0]],
      [[1, 2]],
      [[8, 10, 2]],
      [[4, 6, 7]],
      [[1, 1, 1]],
      [[10, 23, 20, 18, 1]],
      [[32, 18, 9]],
      [[1023, 1024]],
      [[5, 10, 15, 20]]
    ],
    solve: (nums) => {
      let mx = 0;
      for (let i = 0; i < nums.length; i++) for (let j = i; j < nums.length; j++) mx = Math.max(mx, nums[i] ^ nums[j]);
      return mx;
    }
  },
  {
    sr: 264,
    description: 'Given an array `nums` of non-negative integers and `queries` where `queries[i] = [x_i, m_i]`, for each query find `max(nums[j] ^ x_i)` over all elements `nums[j] <= m_i` (`-1` if no such element exists).',
    constraints: ['1 <= nums.length, queries.length <= 10^5', '0 <= nums[j], x_i, m_i <= 10^9'],
    hints: ['Offline queries: sort `nums` ascending and sort queries by `m_i` ascending, inserting `nums[j] <= m_i` incrementally into a Bitwise Trie before querying `x_i`.'],
    executionSpec: { methodName: 'maximizeXor', params: [{ name: 'nums', type: 'int[]' }, { name: 'queries', type: 'int[][]' }], returnType: 'int[]' },
    inputs: [
      [[0, 1, 2, 3, 4], [[3, 1], [1, 3], [5, 6]]],
      [[5, 2, 4, 6, 6, 3], [[12, 4], [8, 1], [6, 3]]],
      [[0], [[0, 0], [5, 0]]],
      [[10, 20], [[5, 5], [5, 10], [5, 25]]],
      [[1, 2, 3], [[4, 1], [4, 2], [4, 3]]],
      [[8, 4, 2, 1], [[7, 4], [15, 8], [3, 0]]],
      [[100, 200], [[50, 99], [50, 100]]],
      [[3, 5, 7], [[6, 5], [6, 7]]],
      [[0, 7, 15], [[8, 7], [8, 15]]],
      [[2, 4, 8, 16], [[1, 1], [1, 4], [1, 16]]],
      [[9, 8, 7], [[1, 8], [2, 9], [3, 6]]]
    ],
    solve: (nums, queries) => queries.map(([x, m]) => {
      let best = -1;
      for (const v of nums) if (v <= m) best = Math.max(best, v ^ x);
      return best;
    })
  }
];
