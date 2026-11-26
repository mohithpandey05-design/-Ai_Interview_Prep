/**
 * Batch 2 (sr 65..126): Binary Search, Recursion, Sorting, OOPS
 */

module.exports = [
  {
    sr: 65,
    description: 'Given a sorted integer array `nums` in ascending order and a target integer `target`, return the index of `target` if it exists, otherwise return `-1`. Write an algorithm with O(log n) runtime complexity.',
    constraints: ['1 <= nums.length <= 10^4', 'All integers in nums are unique and sorted ascending'],
    hints: ['Maintain `lo = 0, hi = nums.length - 1` and halve the search interval on each step.'],
    executionSpec: { methodName: 'search', params: [{ name: 'nums', type: 'int[]' }, { name: 'target', type: 'int' }], returnType: 'int' },
    inputs: [
      [[-1, 0, 3, 5, 9, 12], 9],
      [[-1, 0, 3, 5, 9, 12], 2],
      [[5], 5],
      [[5], -5],
      [[1, 3, 5, 7, 9], 1],
      [[1, 3, 5, 7, 9], 9],
      [[1, 3, 5, 7, 9], 0],
      [[1, 3, 5, 7, 9], 10],
      [[-100, -50, -10, 0, 10, 50], -50],
      [[2, 4, 6, 8, 10, 12, 14], 8],
      [[1, 2], 2]
    ],
    solve: (nums, target) => nums.indexOf(target)
  },
  {
    sr: 66,
    description: 'Given a sorted array `arr` and an integer `target`, find the lower bound — the smallest 0-based index `i` such that `arr[i] >= target`. If all elements are smaller than `target`, return `arr.length`.',
    constraints: ['1 <= arr.length <= 10^5', 'arr is sorted in non-decreasing order'],
    hints: ['Binary search keeping `ans = arr.length`; whenever `arr[mid] >= target`, record `ans = mid` and search left.'],
    executionSpec: { methodName: 'lowerBound', params: [{ name: 'arr', type: 'int[]' }, { name: 'target', type: 'int' }], returnType: 'int' },
    inputs: [
      [[2, 3, 7, 10, 11, 11, 25], 9],
      [[2, 3, 7, 10, 11, 11, 25], 11],
      [[2, 3, 7, 10, 11, 11, 25], 100],
      [[2, 3, 7, 10], 1],
      [[1, 1, 1, 1], 1],
      [[5], 5],
      [[5], 6],
      [[5], 4],
      [[-10, -5, 0, 5, 10], -5],
      [[1, 2, 4, 6, 8], 5],
      [[10, 20, 30, 40], 40]
    ],
    solve: (arr, target) => {
      let l = 0, r = arr.length;
      while (l < r) { const m = (l + r) >> 1; if (arr[m] >= target) r = m; else l = m + 1; }
      return l;
    }
  },
  {
    sr: 67,
    description: 'Given a sorted array `arr` and an integer `target`, find the upper bound — the smallest 0-based index `i` such that `arr[i] > target`. If no element is strictly greater than `target`, return `arr.length`.',
    constraints: ['1 <= arr.length <= 10^5', 'arr is sorted in non-decreasing order'],
    hints: ['Binary search updating `ans = mid` and moving `hi = mid - 1` whenever `arr[mid] > target`.'],
    executionSpec: { methodName: 'upperBound', params: [{ name: 'arr', type: 'int[]' }, { name: 'target', type: 'int' }], returnType: 'int' },
    inputs: [
      [[2, 3, 7, 10, 11, 11, 25], 9],
      [[2, 3, 7, 10, 11, 11, 25], 11],
      [[2, 3, 7, 10, 11, 11, 25], 25],
      [[2, 3, 7], 1],
      [[1, 1, 1, 1], 1],
      [[5], 5],
      [[5], 4],
      [[-10, -5, 0, 5, 10], -5],
      [[1, 2, 4, 6, 8], 5],
      [[10, 20, 30, 40], 10],
      [[3, 3, 3, 5, 5, 9], 3]
    ],
    solve: (arr, target) => {
      let l = 0, r = arr.length;
      while (l < r) { const m = (l + r) >> 1; if (arr[m] > target) r = m; else l = m + 1; }
      return l;
    }
  },
  {
    sr: 68,
    description: 'Given a sorted array of distinct integers `nums` and a `target` value, return the index if `target` is found. If not, return the index where it would be if inserted in order.',
    constraints: ['1 <= nums.length <= 10^4', 'nums contains distinct values sorted ascending'],
    hints: ['Equivalent to computing the lower bound of `target` in `nums`.'],
    executionSpec: { methodName: 'searchInsert', params: [{ name: 'nums', type: 'int[]' }, { name: 'target', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 3, 5, 6], 5],
      [[1, 3, 5, 6], 2],
      [[1, 3, 5, 6], 7],
      [[1, 3, 5, 6], 0],
      [[1], 0],
      [[1], 2],
      [[-5, -2, 0, 3, 8], -3],
      [[2, 4, 6, 8, 10], 10],
      [[2, 4, 6, 8, 10], 1],
      [[10, 20, 30], 25],
      [[1, 2, 3, 4], 4]
    ],
    solve: (nums, target) => {
      let l = 0, r = nums.length;
      while (l < r) { const m = (l + r) >> 1; if (nums[m] >= target) r = m; else l = m + 1; }
      return l;
    }
  },
  {
    sr: 69,
    description: 'Given a sorted array `arr` and an integer `x`, find the 0-based index of the floor of `x` in `arr` — the largest index `i` such that `arr[i] <= x`. Return `-1` if no such element exists.',
    constraints: ['1 <= arr.length <= 10^5', 'arr is sorted non-decreasingly'],
    hints: ['Binary search updating `ans = mid` and moving `lo = mid + 1` whenever `arr[mid] <= x`.'],
    executionSpec: { methodName: 'findFloor', params: [{ name: 'arr', type: 'int[]' }, { name: 'x', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 2, 8, 10, 10, 12, 19], 5],
      [[1, 2, 8, 10, 10, 12, 19], 11],
      [[1, 2, 8, 10, 10, 12, 19], 0],
      [[1, 2, 8, 10, 10, 12, 19], 10],
      [[5], 5],
      [[5], 4],
      [[5], 6],
      [[2, 4, 6, 8], 10],
      [[1, 1, 1, 2, 3], 1],
      [[-10, -5, 0, 5], -6],
      [[3, 6, 9, 12], 8]
    ],
    solve: (arr, x) => {
      let l = 0, r = arr.length - 1, ans = -1;
      while (l <= r) { const m = (l + r) >> 1; if (arr[m] <= x) { ans = m; l = m + 1; } else r = m - 1; }
      return ans;
    }
  },
  {
    sr: 70,
    description: 'Given a sorted array `arr` and an integer `x`, return the 0-based index of the ceiling of `x` in `arr` — the smallest index `i` such that `arr[i] >= x`. Return `-1` if no such element exists.',
    constraints: ['1 <= arr.length <= 10^5', 'arr is sorted non-decreasingly'],
    hints: ['Binary search updating `ans = mid` and moving `hi = mid - 1` whenever `arr[mid] >= x`.'],
    executionSpec: { methodName: 'findCeil', params: [{ name: 'arr', type: 'int[]' }, { name: 'x', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 2, 8, 10, 11, 12, 19], 5],
      [[1, 2, 8, 10, 11, 12, 19], 20],
      [[1, 1, 2, 8, 10, 10, 12, 19], 2],
      [[1, 2, 8], 0],
      [[5], 5],
      [[5], 6],
      [[5], 4],
      [[1, 1, 1, 2], 1],
      [[-10, -5, 0, 5], -6],
      [[3, 6, 9, 12], 12],
      [[2, 4, 6, 8], 3]
    ],
    solve: (arr, x) => {
      let l = 0, r = arr.length - 1, ans = -1;
      while (l <= r) { const m = (l + r) >> 1; if (arr[m] >= x) { ans = m; r = m - 1; } else l = m + 1; }
      return ans;
    }
  },
  {
    sr: 71,
    description: 'You are playing the Guess Game on numbers `1` to `n`. Given upper bound `n` and the hidden target `pick`, locate `pick` using binary search over `[1, n]` by testing middle values against `pick`.',
    constraints: ['1 <= pick <= n <= 2^31 - 1'],
    hints: ['Simulate binary search from `1` to `n` using midpoint `lo + (hi - lo) / 2` to avoid 32-bit overflow.'],
    executionSpec: { methodName: 'guessNumber', params: [{ name: 'n', type: 'int' }, { name: 'pick', type: 'int' }], returnType: 'int' },
    inputs: [[10, 6], [1, 1], [2, 1], [2, 2], [100, 1], [100, 100], [100, 57], [2126753390, 1702766719], [1000, 333], [50, 25], [999999, 123456]],
    solve: (n, pick) => {
      let l = 1, r = n;
      while (l <= r) {
        const m = Math.floor(l + (r - l) / 2);
        if (m === pick) return m;
        if (m < pick) l = m + 1; else r = m - 1;
      }
      return -1;
    }
  },
  {
    sr: 72,
    description: 'Given a sorted binary array `arr` consisting only of `0`s and `1`s, return the 0-based index of the first `1` in `arr`. If no `1` exists, return `-1`.',
    constraints: ['1 <= arr.length <= 10^6', 'arr[i] is 0 or 1, sorted non-decreasingly'],
    hints: ['Binary search for the first occurrence of `1`.'],
    executionSpec: { methodName: 'firstIndex', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[0, 0, 0, 0, 0, 0, 1, 1, 1, 1]],
      [[0, 0, 0, 0]],
      [[1, 1, 1]],
      [[0, 1]],
      [[1]],
      [[0]],
      [[0, 0, 1]],
      [[0, 1, 1, 1, 1]],
      [[0, 0, 0, 0, 0, 1]],
      [[1, 1]],
      [[0, 0, 0, 1, 1, 1, 1]]
    ],
    solve: (arr) => arr.indexOf(1)
  },
  {
    sr: 73,
    description: 'Given an array `arr` of positive integers sorted in strictly increasing order and an integer `k`, return the `k`-th positive integer that is missing from this array.',
    constraints: ['1 <= arr.length <= 1000', '1 <= arr[i], k <= 1000'],
    hints: ['The number of missing integers strictly before `arr[i]` is `arr[i] - (i + 1)`. Binary search for the smallest index where missing count >= `k`.'],
    executionSpec: { methodName: 'findKthPositive', params: [{ name: 'arr', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[2, 3, 4, 7, 11], 5],
      [[1, 2, 3, 4], 2],
      [[5, 6, 7], 3],
      [[2], 1],
      [[1], 1],
      [[1, 3, 5, 7, 9], 4],
      [[10], 5],
      [[2, 3, 4, 7, 11], 1],
      [[1, 10, 20], 10],
      [[4, 5, 6, 7], 2],
      [[3, 10], 6]
    ],
    solve: (arr, k) => {
      let l = 0, r = arr.length;
      while (l < r) {
        const m = (l + r) >> 1;
        if (arr[m] - m - 1 >= k) r = m; else l = m + 1;
      }
      return l + k;
    }
  },
  {
    sr: 74,
    description: 'Suppose a sorted array of unique elements is rotated between 1 and `n` times. Given the rotated array `nums`, return the minimum element in O(log n) time.',
    constraints: ['1 <= nums.length <= 5000', 'All integers in nums are unique'],
    hints: ['Compare `nums[mid]` against `nums[hi]`: if `nums[mid] > nums[hi]`, minimum is in `(mid, hi]`; else in `[lo, mid]`.'],
    executionSpec: { methodName: 'findMin', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[3, 4, 5, 1, 2]],
      [[4, 5, 6, 7, 0, 1, 2]],
      [[11, 13, 15, 17]],
      [[1]],
      [[2, 1]],
      [[5, 1, 2, 3, 4]],
      [[2, 3, 4, 5, 1]],
      [[-3, -2, -1, -10, -5]],
      [[10, 20, 30, 40, 5]],
      [[1, 2, 3]],
      [[6, 7, 8, 9, 1, 2, 3, 4, 5]]
    ],
    solve: (nums) => Math.min(...nums)
  },
  {
    sr: 75,
    description: 'Given an array `nums` sorted in non-decreasing order, find the starting and ending 0-based positions of a given `target` value. If `target` is not found, return `[-1, -1]`.',
    constraints: ['0 <= nums.length <= 10^5', 'nums is sorted in non-decreasing order'],
    hints: ['Run binary search twice: once for the leftmost index (`lowerBound`) and once for the rightmost (`upperBound - 1`).'],
    executionSpec: { methodName: 'searchRange', params: [{ name: 'nums', type: 'int[]' }, { name: 'target', type: 'int' }], returnType: 'int[]' },
    inputs: [
      [[5, 7, 7, 8, 8, 10], 8],
      [[5, 7, 7, 8, 8, 10], 6],
      [[], 0],
      [[1], 1],
      [[1], 0],
      [[2, 2, 2, 2, 2], 2],
      [[1, 2, 3, 4, 5], 1],
      [[1, 2, 3, 4, 5], 5],
      [[1, 1, 2, 3, 3, 3, 4], 3],
      [[-5, -5, -1, 0, 2], -5],
      [[0, 0, 1, 2, 2], 2]
    ],
    solve: (nums, target) => [nums.indexOf(target), nums.lastIndexOf(target)]
  },
  {
    sr: 76,
    description: 'Given a rotated sorted array `nums` of distinct values and a `target` integer, return its 0-based index if found, or `-1` otherwise in O(log n) time.',
    constraints: ['1 <= nums.length <= 5000', 'All elements of nums are unique'],
    hints: ['At every `mid`, at least one half `[lo..mid]` or `[mid..hi]` is guaranteed to be sorted. Check if `target` lies inside the sorted half.'],
    executionSpec: { methodName: 'search', params: [{ name: 'nums', type: 'int[]' }, { name: 'target', type: 'int' }], returnType: 'int' },
    inputs: [
      [[4, 5, 6, 7, 0, 1, 2], 0],
      [[4, 5, 6, 7, 0, 1, 2], 3],
      [[1], 0],
      [[1], 1],
      [[3, 1], 1],
      [[3, 1], 3],
      [[5, 1, 3], 5],
      [[5, 1, 3], 3],
      [[6, 7, 1, 2, 3, 4, 5], 4],
      [[1, 3, 5], 1],
      [[7, 8, 9, 1, 2, 3], 8]
    ],
    solve: (nums, target) => nums.indexOf(target)
  },
  {
    sr: 77,
    description: 'Given a rotated sorted array `nums` (which may contain duplicates) and a `target`, return `true` if `target` exists in `nums`, or `false` otherwise.',
    constraints: ['1 <= nums.length <= 5000', 'nums may contain duplicates'],
    hints: ['When `nums[lo] == nums[mid] == nums[hi]`, shrink `lo++` and `hi--` before checking sorted halves.'],
    executionSpec: { methodName: 'search', params: [{ name: 'nums', type: 'int[]' }, { name: 'target', type: 'int' }], returnType: 'bool' },
    inputs: [
      [[2, 5, 6, 0, 0, 1, 2], 0],
      [[2, 5, 6, 0, 0, 1, 2], 3],
      [[1, 0, 1, 1, 1], 0],
      [[1, 1, 1, 1, 1, 1, 2, 1, 1], 2],
      [[1], 1],
      [[1], 2],
      [[3, 1, 1], 3],
      [[1, 1, 3, 1], 3],
      [[2, 2, 2, 0, 2, 2], 0],
      [[4, 5, 6, 6, 7, 0, 1, 2], 7],
      [[2, 2, 2, 2], 1]
    ],
    solve: (nums, target) => nums.includes(target)
  },
  {
    sr: 78,
    description: 'Given a sorted array `nums` consisting of only integers where every element appears exactly twice except for one element which appears exactly once, return that single element in O(log n) time and O(1) space.',
    constraints: ['1 <= nums.length <= 10^5', 'nums.length is odd'],
    hints: ['Before the single element, pairs start at even indices (`nums[even] == nums[even+1]`). Force `mid` even (`mid -= mid % 2`) to halve efficiently.'],
    executionSpec: { methodName: 'singleNonDuplicate', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 1, 2, 3, 3, 4, 4, 8, 8]],
      [[3, 3, 7, 7, 10, 11, 11]],
      [[1]],
      [[1, 2, 2]],
      [[1, 1, 2]],
      [[1, 1, 2, 2, 3, 4, 4]],
      [[0, 1, 1, 2, 2]],
      [[5, 5, 6, 6, 9]],
      [[-3, -3, -1, 0, 0]],
      [[10, 10, 20, 30, 30, 40, 40]],
      [[7, 8, 8, 9, 9]]
    ],
    solve: (nums) => nums.reduce((a, b) => a ^ b, 0)
  },
  {
    sr: 79,
    description: 'Given an ascending sorted rotated array `arr` of distinct integers rotated right `k` times, find the value of `k` (i.e., the index of the minimum element).',
    constraints: ['1 <= arr.length <= 10^5', 'All elements are distinct'],
    hints: ['The number of clockwise rotations equals the index of the minimum element in `arr`.'],
    executionSpec: { methodName: 'findKRotation', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[5, 1, 2, 3, 4]],
      [[1, 2, 3, 4, 5]],
      [[4, 5, 1, 2, 3]],
      [[1]],
      [[2, 1]],
      [[3, 4, 5, 6, 7, 1, 2]],
      [[10, 20, 30, 5]],
      [[15, 18, 2, 3, 6, 12]],
      [[7, 9, 11, 12, 5]],
      [[7, 9, 11, 12, 15]],
      [[2, 3, 4, 1]]
    ],
    solve: (arr) => arr.indexOf(Math.min(...arr))
  },
  {
    sr: 80,
    description: 'A peak element is strictly greater than its neighbors (assuming out-of-bounds neighbors are `-Infinity`). Given `nums`, return the index of any peak element in O(log n) time.',
    constraints: ['1 <= nums.length <= 1000', 'nums[i] != nums[i + 1] for all valid i'],
    hints: ['If `nums[mid] < nums[mid + 1]`, a peak must exist on the right side (`lo = mid + 1`); otherwise search `[lo, mid]`.'],
    executionSpec: { methodName: 'findPeakElement', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int', judgeMode: 'peak_index' },
    inputs: [
      [[1, 2, 3, 1]],
      [[1, 2, 1, 3, 5, 6, 4]],
      [[1]],
      [[1, 2]],
      [[2, 1]],
      [[1, 2, 3, 4, 5]],
      [[5, 4, 3, 2, 1]],
      [[1, 3, 2, 4, 1]],
      [[10, 20, 15, 2, 23, 90, 67]],
      [[-5, -2, -10]],
      [[3, 5, 2]]
    ],
    solve: (nums) => {
      let l = 0, r = nums.length - 1;
      while (l < r) { const m = (l + r) >> 1; if (nums[m] < nums[m + 1]) l = m + 1; else r = m; }
      return l;
    }
  },
  {
    sr: 81,
    description: 'Given an `m x n` matrix `grid` sorted in non-increasing order both row-wise and column-wise, count the total number of negative numbers using binary search or staircase scan.',
    constraints: ['1 <= m, n <= 100', '-100 <= grid[i][j] <= 100'],
    hints: ['Binary search the first negative value per row, or use an O(m + n) top-right staircase walk.'],
    executionSpec: { methodName: 'countNegatives', params: [{ name: 'grid', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[4, 3, 2, -1], [3, 2, 1, -1], [1, 1, -1, -2], [-1, -1, -2, -3]]],
      [[[3, 2], [1, 0]]],
      [[[-1]]],
      [[[1]]],
      [[[-5, -6], [-7, -8]]],
      [[[10, 5, -1, -2], [3, 0, -2, -3]]],
      [[[0, 0], [0, 0]]],
      [[[2, 1, -1]]],
      [[[5], [0], [-1], [-3]]],
      [[[8, 6, 4], [5, 3, -1], [2, -2, -4]]],
      [[[-1, -2, -3]]]
    ],
    solve: (grid) => grid.flat().filter((x) => x < 0).length
  },
  {
    sr: 82,
    description: 'Given a `m x n` binary matrix `mat`, return `[rowIndex, maxOnesCount]` for the 0-indexed row containing the maximum number of `1`s. If multiple rows tie, choose the smallest `rowIndex`.',
    constraints: ['1 <= m, n <= 100', 'mat[i][j] is either 0 or 1'],
    hints: ['Count `1`s in each row and update the answer only on a strictly larger count.'],
    executionSpec: { methodName: 'rowAndMaximumOnes', params: [{ name: 'mat', type: 'int[][]' }], returnType: 'int[]' },
    inputs: [
      [[[0, 1], [1, 0]]],
      [[[0, 0, 0], [0, 1, 1]]],
      [[[0, 0], [1, 1], [0, 0]]],
      [[[0]]],
      [[[1]]],
      [[[1, 1, 1], [1, 1, 1]]],
      [[[0, 0, 1], [0, 1, 1], [1, 1, 1]]],
      [[[1, 0, 1, 0], [0, 0, 1, 0], [1, 1, 1, 0]]],
      [[[0, 0], [0, 0]]],
      [[[1, 0], [1, 1], [0, 1]]],
      [[[0, 1, 0], [1, 0, 1], [1, 1, 1]]]
    ],
    solve: (mat) => {
      let bestRow = 0, bestCnt = -1;
      for (let i = 0; i < mat.length; i++) {
        const c = mat[i].reduce((a, b) => a + b, 0);
        if (c > bestCnt) { bestCnt = c; bestRow = i; }
      }
      return [bestRow, bestCnt];
    }
  },
  {
    sr: 83,
    description: 'Given an `m x n` integer `matrix` where each row is sorted non-decreasingly and the first integer of each row is greater than the last integer of the previous row, determine if `target` is in `matrix` in O(log(m * n)) time.',
    constraints: ['1 <= m, n <= 100', '-10^4 <= matrix[i][j], target <= 10^4'],
    hints: ['Treat the matrix as a flattened sorted array of size `m * n`: index `mid` maps to `matrix[Math.floor(mid / n)][mid % n]`.'],
    executionSpec: { methodName: 'searchMatrix', params: [{ name: 'matrix', type: 'int[][]' }, { name: 'target', type: 'int' }], returnType: 'bool' },
    inputs: [
      [[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3],
      [[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13],
      [[[1]], 1],
      [[[1]], 0],
      [[[1, 3]], 3],
      [[[1], [3], [5]], 5],
      [[[1, 2, 3], [4, 5, 6]], 7],
      [[[1, 2, 3], [4, 5, 6]], 0],
      [[[10, 20, 30], [40, 50, 60]], 40],
      [[[-5, -2], [0, 4]], -2],
      [[[1, 4, 7], [10, 14, 18], [22, 26, 30]], 18]
    ],
    solve: (mat, t) => mat.some((r) => r.includes(t))
  },
  {
    sr: 84,
    description: 'Given an `m x n` `matrix` where every row is sorted left-to-right and every column is sorted top-to-bottom, return `true` if `target` exists in `matrix`. Solve in O(m + n) time.',
    constraints: ['1 <= m, n <= 300', 'Rows and columns are sorted ascending'],
    hints: ['Start from the top-right cell `(0, n - 1)`. Move left if `val > target`, or down if `val < target`.'],
    executionSpec: { methodName: 'searchMatrix', params: [{ name: 'matrix', type: 'int[][]' }, { name: 'target', type: 'int' }], returnType: 'bool' },
    inputs: [
      [[[1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30]], 5],
      [[[1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30]], 20],
      [[[1]], 1],
      [[[1]], 2],
      [[[1, 4], [2, 5]], 2],
      [[[1, 4], [2, 5]], 3],
      [[[-5, -1], [0, 3]], -1],
      [[[1, 2, 3, 4]], 4],
      [[[1], [2], [3]], 3],
      [[[5, 10], [8, 15]], 15],
      [[[2, 5, 8], [3, 6, 9], [4, 7, 10]], 7]
    ],
    solve: (mat, t) => mat.some((r) => r.includes(t))
  },
  {
    sr: 85,
    description: 'Given a 0-indexed `m x n` matrix `mat` where no two adjacent cells are equal, find a peak element `mat[r][c]` that is strictly greater than its 4 orthogonal neighbors (with `-1` border) and return `[r, c]`. Test cases here have a unique strict 2D peak.',
    constraints: ['1 <= m, n <= 500', 'No two adjacent elements are equal'],
    hints: ['Binary search across columns: find the row of the maximum value in the middle column and compare with left/right neighbors.'],
    executionSpec: { methodName: 'findPeakGrid', params: [{ name: 'mat', type: 'int[][]' }], returnType: 'int[]' },
    inputs: [
      [[[1, 4], [3, 2]]],
      [[[10, 20, 15], [21, 30, 14], [7, 16, 32]]],
      [[[5]]],
      [[[1, 2, 3, 4, 5]]],
      [[[5], [4], [3], [2], [1]]],
      [[[10, 5], [2, 1]]],
      [[[1, 3, 2], [4, 9, 5], [2, 6, 1]]],
      [[[7, 8, 9], [6, 5, 10], [1, 2, 11]]],
      [[[1, 2], [4, 3]]],
      [[[100, 50, 20], [10, 5, 2]]],
      [[[1, 2, 3], [6, 5, 4], [7, 8, 20]]]
    ],
    solve: (mat) => {
      const m = mat.length, n = mat[0].length;
      let l = 0, r = n - 1;
      while (l <= r) {
        const mid = (l + r) >> 1;
        let maxRow = 0;
        for (let i = 1; i < m; i++) if (mat[i][mid] > mat[maxRow][mid]) maxRow = i;
        const left = mid > 0 ? mat[maxRow][mid - 1] : -1;
        const right = mid < n - 1 ? mat[maxRow][mid + 1] : -1;
        if (mat[maxRow][mid] > left && mat[maxRow][mid] > right) return [maxRow, mid];
        if (right > mat[maxRow][mid]) l = mid + 1; else r = mid - 1;
      }
      return [0, 0];
    }
  },
  {
    sr: 86,
    description: 'Given a row-wise sorted matrix `mat` of odd size `r x c`, return the overall median of all elements in the matrix without flattening into extra space.',
    constraints: ['1 <= r, c <= 400 (both odd)', '1 <= mat[i][j] <= 10^9'],
    hints: ['Binary search on value range `[minVal, maxVal]` counting how many elements per row are `<= mid` using `upperBound`.'],
    executionSpec: { methodName: 'median', params: [{ name: 'mat', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[1, 3, 5], [2, 6, 9], [3, 6, 9]]],
      [[[1, 3, 4], [2, 5, 6], [7, 8, 9]]],
      [[[5]]],
      [[[1], [2], [3]]],
      [[[1, 2, 3]]],
      [[[1, 5, 9], [2, 6, 10], [3, 7, 11]]],
      [[[1, 1, 1], [2, 2, 2], [3, 3, 3]]],
      [[[10, 20, 30], [15, 25, 35], [5, 12, 40]]],
      [[[2, 4, 6, 8, 10]]],
      [[[1, 4, 7], [2, 5, 8], [3, 6, 9]]],
      [[[100, 200, 300], [50, 150, 250], [10, 20, 30]]]
    ],
    solve: (mat) => {
      const a = mat.flat().sort((x, y) => x - y);
      return a[Math.floor(a.length / 2)];
    }
  },
  {
    sr: 87,
    description: 'Given a non-negative integer `x`, compute and return the integer square root of `x` rounded down (`floor(sqrt(x))`) without using built-in exponent functions.',
    constraints: ['0 <= x <= 2^31 - 1'],
    hints: ['Binary search in `[0, x]` checking if `mid * mid <= x` using 64-bit arithmetic.'],
    executionSpec: { methodName: 'mySqrt', params: [{ name: 'x', type: 'int' }], returnType: 'int' },
    inputs: [[4], [8], [0], [1], [2], [9], [15], [16], [2147395599], [2147483647], [1000000]],
    solve: (x) => Math.floor(Math.sqrt(x))
  },
  {
    sr: 88,
    description: 'Given a positive integer `num`, return `true` if `num` is a perfect square, otherwise return `false`. Do not use built-in square root functions.',
    constraints: ['1 <= num <= 2^31 - 1'],
    hints: ['Binary search for an integer `k` in `[1, num]` where `k * k == num`.'],
    executionSpec: { methodName: 'isPerfectSquare', params: [{ name: 'num', type: 'int' }], returnType: 'bool' },
    inputs: [[16], [14], [1], [4], [9], [2], [256], [808201], [2147395600], [2147483647], [10000]],
    solve: (num) => { const r = Math.round(Math.sqrt(num)); return r * r === num; }
  },
  {
    sr: 89,
    description: 'Given two positive integers `n` and `m`, return the integer `n`-th root of `m` (an integer `x` such that `x^n == m`). If no such integer exists, return `-1`.',
    constraints: ['1 <= n <= 30', '1 <= m <= 10^9'],
    hints: ['Binary search `x` in `[1, m]` while guarding `x^n` against overflow above `m`.'],
    executionSpec: { methodName: 'nthRoot', params: [{ name: 'n', type: 'int' }, { name: 'm', type: 'int' }], returnType: 'int' },
    inputs: [[2, 9], [3, 9], [3, 27], [4, 16], [1, 42], [5, 32], [5, 33], [10, 1024], [3, 1000000000], [6, 1], [4, 625]],
    solve: (n, m) => {
      if (m === 1 || n === 1) return m;
      let l = 1, r = m;
      while (l <= r) {
        const mid = Math.floor((l + r) / 2);
        let p = 1n;
        for (let i = 0; i < n; i++) { p *= BigInt(mid); if (p > BigInt(m)) break; }
        if (p === BigInt(m)) return mid;
        if (p < BigInt(m)) l = mid + 1; else r = mid - 1;
      }
      return -1;
    }
  },
  {
    sr: 90,
    description: 'Koko loves to eat bananas. There are `n` piles (`piles[i]` bananas each), and guards return in `h` hours. Choosing eating speed `k` bananas/hour (taking `ceil(pile / k)` hours per pile), return the minimum integer `k` so Koko finishes within `h` hours.',
    constraints: ['1 <= piles.length <= 10^4', 'piles.length <= h <= 10^9', '1 <= piles[i] <= 10^9'],
    hints: ['Binary search speed `k` in `[1, max(piles)]` since feasibility is monotonic in `k`.'],
    executionSpec: { methodName: 'minEatingSpeed', params: [{ name: 'piles', type: 'int[]' }, { name: 'h', type: 'int' }], returnType: 'int' },
    inputs: [
      [[3, 6, 7, 11], 8],
      [[30, 11, 23, 4, 20], 5],
      [[30, 11, 23, 4, 20], 6],
      [[1], 1],
      [[100], 10],
      [[100], 100],
      [[1, 1, 1, 1], 4],
      [[10, 20, 30, 40], 10],
      [[805306368, 805306368, 805306368], 1000000000],
      [[2, 2], 4],
      [[15, 25, 35], 7]
    ],
    solve: (piles, h) => {
      let l = 1, r = Math.max(...piles);
      while (l < r) {
        const m = Math.floor((l + r) / 2);
        const hrs = piles.reduce((s, p) => s + Math.ceil(p / m), 0);
        if (hrs <= h) r = m; else l = m + 1;
      }
      return l;
    }
  },
  {
    sr: 91,
    description: 'Given an array `nums` and an integer `threshold`, find the smallest positive integer divisor `d` such that the sum of `ceil(nums[i] / d)` over all elements is less than or equal to `threshold`.',
    constraints: ['1 <= nums.length <= 5 * 10^4', 'nums.length <= threshold <= 10^6'],
    hints: ['Binary search `d` in `[1, max(nums)]`. Smaller divisors increase the ceiling sum.'],
    executionSpec: { methodName: 'smallestDivisor', params: [{ name: 'nums', type: 'int[]' }, { name: 'threshold', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 2, 5, 9], 6],
      [[44, 22, 33, 11, 1], 5],
      [[21212, 10101, 12121], 1000000],
      [[2, 3, 5, 7, 11], 11],
      [[19], 5],
      [[10], 1],
      [[1, 1, 1], 3],
      [[100, 200, 300], 6],
      [[5, 10, 15, 20], 8],
      [[9, 8, 7], 3],
      [[12, 18, 24], 9]
    ],
    solve: (nums, threshold) => {
      let l = 1, r = Math.max(...nums);
      while (l < r) {
        const m = (l + r) >> 1;
        if (nums.reduce((s, x) => s + Math.ceil(x / m), 0) <= threshold) r = m; else l = m + 1;
      }
      return l;
    }
  },
  {
    sr: 92,
    description: 'Given train distances `dist` (each leg waits until the next integer hour except the final leg) and total allowed hours `hour` (`double`), return the minimum positive integer speed (in km/h) needed to arrive on time, or `-1` if impossible.',
    constraints: ['1 <= dist.length <= 10^5', '1 <= dist[i] <= 10^5', '0 < hour <= 10^9'],
    hints: ['Binary search speed in `[1, 10^7]`. For legs `0..n-2` take `ceil(dist[i] / speed)`, and exact `dist[n-1] / speed` for the final leg.'],
    executionSpec: { methodName: 'minSpeedOnTime', params: [{ name: 'dist', type: 'int[]' }, { name: 'hour', type: 'double' }], returnType: 'int' },
    inputs: [
      [[1, 3, 2], 6],
      [[1, 3, 2], 2.7],
      [[1, 3, 2], 1.9],
      [[1], 1.0],
      [[1], 0.5],
      [[1, 1, 100000], 2.01],
      [[5, 3, 4, 6, 2], 10.9],
      [[2, 2, 2], 3.0],
      [[2, 2, 2], 2.5],
      [[10, 20], 2.5],
      [[1, 9], 1.18]
    ],
    solve: (dist, hour) => {
      if (hour <= dist.length - 1) return -1;
      let l = 1, r = 10000000, ans = -1;
      while (l <= r) {
        const m = (l + r) >> 1;
        let t = 0;
        for (let i = 0; i < dist.length - 1; i++) t += Math.ceil(dist[i] / m);
        t += dist[dist.length - 1] / m;
        if (t <= hour + 1e-9) { ans = m; r = m - 1; } else l = m + 1;
      }
      return ans;
    }
  },
  {
    sr: 93,
    description: 'Given `bloomDay[i]` (day flower `i` blooms), make `m` bouquets using `k` adjacent bloomed flowers per bouquet. Return the minimum days to wait, or `-1` if impossible.',
    constraints: ['1 <= bloomDay.length <= 10^5', '1 <= bloomDay[i] <= 10^9', '1 <= m, k <= 10^6'],
    hints: ['If `m * k > bloomDay.length`, return `-1`. Otherwise binary search on days `[min(bloomDay), max(bloomDay)]`.'],
    executionSpec: { methodName: 'minDays', params: [{ name: 'bloomDay', type: 'int[]' }, { name: 'm', type: 'int' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 10, 3, 10, 2], 3, 1],
      [[1, 10, 3, 10, 2], 3, 2],
      [[7, 7, 7, 7, 12, 7, 7], 2, 3],
      [[1, 10, 2, 9, 3, 8, 4, 7, 5, 6], 4, 2],
      [[1000000000, 1000000000], 1, 1],
      [[5, 5, 5, 5], 2, 2],
      [[5, 5, 5], 2, 2],
      [[1, 2, 3, 4, 5], 1, 5],
      [[10, 20, 30, 40], 2, 1],
      [[2, 8, 4, 10, 6], 2, 2],
      [[1], 1, 1]
    ],
    solve: (bloomDay, m, k) => {
      if (m * k > bloomDay.length) return -1;
      let l = Math.min(...bloomDay), r = Math.max(...bloomDay);
      while (l < r) {
        const mid = Math.floor((l + r) / 2);
        let bouq = 0, run = 0;
        for (const d of bloomDay) { if (d <= mid) { run++; if (run === k) { bouq++; run = 0; } } else run = 0; }
        if (bouq >= m) r = mid; else l = mid + 1;
      }
      return l;
    }
  },
  {
    sr: 94,
    description: 'Given conveyor belt package weights `weights` in order and `days`, find the least weight capacity of a ship that allows shipping all packages in order within `days` days.',
    constraints: ['1 <= days <= weights.length <= 5 * 10^4', '1 <= weights[i] <= 500'],
    hints: ['Binary search ship capacity in `[max(weights), sum(weights)]` greedily counting required days.'],
    executionSpec: { methodName: 'shipWithinDays', params: [{ name: 'weights', type: 'int[]' }, { name: 'days', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5],
      [[3, 2, 2, 4, 1, 4], 3],
      [[1, 2, 3, 1, 1], 4],
      [[10], 1],
      [[5, 5, 5, 5], 4],
      [[5, 5, 5, 5], 1],
      [[7, 2, 5, 10, 8], 2],
      [[1, 2, 3, 4, 5], 2],
      [[10, 50, 100, 100, 50, 100, 100, 100], 5],
      [[3, 3, 3, 3, 3], 2],
      [[1, 4, 6, 8, 10], 3]
    ],
    solve: (weights, days) => {
      let l = Math.max(...weights), r = weights.reduce((a, b) => a + b, 0);
      while (l < r) {
        const m = Math.floor((l + r) / 2);
        let d = 1, cur = 0;
        for (const w of weights) { if (cur + w > m) { d++; cur = 0; } cur += w; }
        if (d <= days) r = m; else l = m + 1;
      }
      return l;
    }
  },
  {
    sr: 95,
    description: 'Given an array `arr` where `arr[i]` represents the number of pages in the `i`-th book and `k` students, allocate contiguous books to all `k` students (each student gets at least 1 book) so the maximum pages assigned to any student is minimized. Return `-1` if `k > arr.length`.',
    constraints: ['1 <= arr.length <= 10^5', '1 <= arr[i] <= 10^6', '1 <= k <= 10^5'],
    hints: ['Binary search maximum pages `mid` in `[max(arr), sum(arr)]` and greedily partition into students.'],
    executionSpec: { methodName: 'findPages', params: [{ name: 'arr', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[12, 34, 67, 90], 2],
      [[15, 17, 20], 5],
      [[22, 23, 67], 1],
      [[15, 10, 19, 10, 5, 18, 7], 5],
      [[10, 20, 30, 40], 2],
      [[10, 20, 30, 40], 4],
      [[5, 5, 5, 5], 2],
      [[25, 46, 28, 49, 24], 4],
      [[100], 1],
      [[100], 2],
      [[1, 2, 3, 4, 5, 6, 7, 8], 3]
    ],
    solve: (arr, k) => {
      if (k > arr.length) return -1;
      let l = Math.max(...arr), r = arr.reduce((a, b) => a + b, 0);
      while (l < r) {
        const m = Math.floor((l + r) / 2);
        let cnt = 1, cur = 0;
        for (const p of arr) { if (cur + p > m) { cnt++; cur = 0; } cur += p; }
        if (cnt <= k) r = m; else l = m + 1;
      }
      return l;
    }
  },
  {
    sr: 96,
    description: 'Given an integer array `nums` and an integer `k`, split `nums` into `k` non-empty contiguous subarrays such that the largest sum among these subarrays is minimized. Return this minimized largest sum.',
    constraints: ['1 <= nums.length <= 1000', '0 <= nums[i] <= 10^6', '1 <= k <= nums.length'],
    hints: ['Identical binary search structure to Book Allocation over `[max(nums), sum(nums)]`.'],
    executionSpec: { methodName: 'splitArray', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[7, 2, 5, 10, 8], 2],
      [[1, 2, 3, 4, 5], 2],
      [[1, 4, 4], 3],
      [[0, 0, 0], 2],
      [[10, 20, 30, 40], 1],
      [[10, 20, 30, 40], 4],
      [[2, 3, 1, 2, 4, 3], 5],
      [[100, 1, 1, 1, 100], 3],
      [[5], 1],
      [[1, 2, 3, 4, 5, 6], 3],
      [[9, 8, 7, 6, 5], 2]
    ],
    solve: (nums, k) => {
      let l = Math.max(...nums), r = nums.reduce((a, b) => a + b, 0);
      while (l < r) {
        const m = Math.floor((l + r) / 2);
        let cnt = 1, cur = 0;
        for (const x of nums) { if (cur + x > m) { cnt++; cur = 0; } cur += x; }
        if (cnt <= k) r = m; else l = m + 1;
      }
      return l;
    }
  },
  {
    sr: 97,
    description: 'Given `arr` representing lengths of `n` boards and `k` painters (each taking 1 unit time per unit length, painting contiguous boards only), return the minimum time to paint all boards.',
    constraints: ['1 <= arr.length <= 10^5', '1 <= arr[i] <= 10^5', '1 <= k <= 10^5'],
    hints: ['Binary search maximum length per painter in `[max(arr), sum(arr)]`.'],
    executionSpec: { methodName: 'minTime', params: [{ name: 'arr', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[5, 10, 30, 20, 15], 3],
      [[10, 20, 30, 40], 2],
      [[10, 10, 10, 10], 2],
      [[10, 20, 30], 5],
      [[50], 1],
      [[1, 8, 11, 3], 2],
      [[10, 20, 60, 50, 30, 40], 3],
      [[5, 5, 5], 3],
      [[12, 34, 67, 90], 2],
      [[4, 2, 6, 8], 2],
      [[100, 200, 300, 400], 1]
    ],
    solve: (arr, k) => {
      let l = Math.max(...arr), r = arr.reduce((a, b) => a + b, 0);
      while (l < r) {
        const m = Math.floor((l + r) / 2);
        let cnt = 1, cur = 0;
        for (const x of arr) { if (cur + x > m) { cnt++; cur = 0; } cur += x; }
        if (cnt <= k) r = m; else l = m + 1;
      }
      return l;
    }
  },
  {
    sr: 98,
    description: 'Given two sorted arrays `a` and `b` and a 1-based position `k`, find the `k`-th smallest element in their combined sorted union in O(log(min(n, m))) time.',
    constraints: ['1 <= a.length, b.length <= 10^5', '1 <= k <= a.length + b.length'],
    hints: ['Binary search the cut index `i` in the smaller array `a` such that `i + j == k` and boundary elements satisfy `a[i-1] <= b[j]` and `b[j-1] <= a[i]`.'],
    executionSpec: { methodName: 'kthElement', params: [{ name: 'a', type: 'int[]' }, { name: 'b', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[2, 3, 6, 7, 9], [1, 4, 8, 10], 5],
      [[100, 112, 256, 349, 770], [72, 86, 113, 119, 265, 445, 892], 7],
      [[1], [2], 1],
      [[1], [2], 2],
      [[1, 3, 5], [2, 4, 6], 4],
      [[1, 2, 3], [4, 5, 6], 6],
      [[10, 20], [5, 15, 25], 3],
      [[0, 0, 1], [0, 2], 4],
      [[-5, -1, 3], [-3, 0, 5], 2],
      [[1, 5, 9], [2, 3, 4], 1],
      [[1, 2, 3, 4, 5], [6, 7], 7]
    ],
    solve: (a, b, k) => [...a, ...b].sort((x, y) => x - y)[k - 1]
  },
  {
    sr: 99,
    description: 'Given an array `stalls` representing stall coordinates and `k` aggressive cows, assign the `k` cows to stalls such that the minimum distance between any two cows is maximized. Return this largest minimum distance.',
    constraints: ['2 <= stalls.length <= 10^5', '2 <= k <= stalls.length', '0 <= stalls[i] <= 10^8'],
    hints: ['Sort `stalls`, then binary search the minimum gap `d` in `[1, stalls[n-1] - stalls[0]]` greedily placing cows.'],
    executionSpec: { methodName: 'aggressiveCows', params: [{ name: 'stalls', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 2, 4, 8, 9], 3],
      [[10, 1, 2, 7, 5], 3],
      [[2, 12, 11, 3, 26, 7], 5],
      [[0, 100], 2],
      [[1, 2, 3, 4, 5], 3],
      [[1, 2, 3, 4, 5], 5],
      [[5, 17, 100, 11], 2],
      [[1, 4, 7, 10, 13], 4],
      [[3, 9, 15, 21, 27], 3],
      [[2, 6, 11, 14, 19, 25], 4],
      [[0, 5, 10, 15], 2]
    ],
    solve: (stalls, k) => {
      const s = [...stalls].sort((a, b) => a - b);
      let l = 1, r = s[s.length - 1] - s[0], ans = 0;
      while (l <= r) {
        const m = Math.floor((l + r) / 2);
        let cnt = 1, last = s[0];
        for (let i = 1; i < s.length; i++) if (s[i] - last >= m) { cnt++; last = s[i]; }
        if (cnt >= k) { ans = m; l = m + 1; } else r = m - 1;
      }
      return ans;
    }
  },
  {
    sr: 100,
    description: 'Given sorted positions `stations` of existing gas stations on the x-axis and `k` additional stations to add anywhere on `[stations[0], stations[n-1]]`, return the minimum possible maximum distance between adjacent stations (within 1e-5 precision).',
    constraints: ['2 <= stations.length <= 10^4', '0 <= k <= 10^5'],
    hints: ['Binary search real value `d` using `~60` iterations or eps `1e-6`, summing `floor((gap - 1e-9) / d)` extra stations needed per gap.'],
    executionSpec: { methodName: 'minMaxDist', params: [{ name: 'stations', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'double', judgeMode: 'float_tol' },
    inputs: [
      [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 9],
      [[3, 6, 12, 19, 33, 44, 67, 72, 89, 95], 2],
      [[1, 13, 17, 23], 5],
      [[0, 10], 1],
      [[0, 10], 3],
      [[0, 100], 0],
      [[1, 5, 10], 2],
      [[1, 2, 10], 3],
      [[2, 4, 8, 16], 4],
      [[0, 20, 40], 2],
      [[5, 15], 4]
    ],
    solve: (st, k) => {
      let l = 0, r = 0;
      for (let i = 1; i < st.length; i++) r = Math.max(r, st[i] - st[i - 1]);
      for (let it = 0; it < 80; it++) {
        const m = (l + r) / 2;
        if (m === 0) { l = m; continue; }
        let need = 0;
        for (let i = 1; i < st.length; i++) need += Math.floor((st[i] - st[i - 1] - 1e-9) / m);
        if (need <= k) r = m; else l = m;
      }
      return Number(r.toFixed(5));
    }
  },
  {
    sr: 101,
    description: 'Given two sorted arrays `nums1` and `nums2` of sizes `m` and `n`, return the median of the two sorted arrays in O(log(min(m, n))) time.',
    constraints: ['0 <= m, n <= 1000', '1 <= m + n <= 2000'],
    hints: ['Binary search partition `i` on the shorter array so left half size equals `(m + n + 1) / 2`.'],
    executionSpec: { methodName: 'findMedianSortedArrays', params: [{ name: 'nums1', type: 'int[]' }, { name: 'nums2', type: 'int[]' }], returnType: 'double', judgeMode: 'float_tol' },
    inputs: [
      [[1, 3], [2]],
      [[1, 2], [3, 4]],
      [[], [1]],
      [[2], []],
      [[0, 0], [0, 0]],
      [[1, 3, 5], [2, 4, 6]],
      [[-5, -2], [-1, 4, 8]],
      [[10, 20, 30], [40, 50]],
      [[1, 2, 3, 4], [5]],
      [[1, 10], [2, 3, 4, 5, 6]],
      [[7, 8, 9], [1, 2]]
    ],
    solve: (a, b) => {
      const m = [...a, ...b].sort((x, y) => x - y);
      const n = m.length;
      return n % 2 ? m[n >> 1] : (m[(n >> 1) - 1] + m[n >> 1]) / 2;
    }
  },
  {
    sr: 102,
    description: 'Given a positive integer `n`, generate an array containing numbers from `1` to `n` in increasing order using recursion (without loops).',
    constraints: ['1 <= n <= 1000'],
    hints: ['Recursively append `n` after solving for `n - 1`.'],
    executionSpec: { methodName: 'printNos', params: [{ name: 'n', type: 'int' }], returnType: 'int[]' },
    inputs: [[1], [2], [3], [5], [10], [7], [12], [15], [20], [4], [8]],
    solve: (n) => Array.from({ length: n }, (_, i) => i + 1)
  },
  {
    sr: 103,
    description: 'Given a positive integer `n`, return an array containing integers from `n` down to `1` using recursion (without loops).',
    constraints: ['1 <= n <= 1000'],
    hints: ['Append `n` before making the recursive call for `n - 1`.'],
    executionSpec: { methodName: 'printNosReverse', params: [{ name: 'n', type: 'int' }], returnType: 'int[]' },
    inputs: [[1], [2], [3], [5], [10], [7], [12], [15], [20], [4], [8]],
    solve: (n) => Array.from({ length: n }, (_, i) => n - i)
  },
  {
    sr: 104,
    description: 'Given a non-negative integer `n`, return the sum of the first `n` natural numbers (`1 + 2 + ... + n`) as a 64-bit integer.',
    constraints: ['0 <= n <= 10^9'],
    hints: ['Base case `n == 0 -> 0`; formula `n * (n + 1) / 2` avoids deep stack overflow on large `n`.'],
    executionSpec: { methodName: 'seriesSum', params: [{ name: 'n', type: 'int' }], returnType: 'long' },
    inputs: [[0], [1], [5], [10], [100], [1000], [50000], [100000], [123456], [7], [42]],
    solve: (n) => (n * (n + 1)) / 2
  },
  {
    sr: 105,
    description: 'Given a non-negative integer `n`, compute and return its factorial `n!` as a 64-bit integer.',
    constraints: ['0 <= n <= 20'],
    hints: ['Base case `0! = 1`; recursive step `n * factorial(n - 1)`.'],
    executionSpec: { methodName: 'factorial', params: [{ name: 'n', type: 'int' }], returnType: 'long' },
    inputs: [[0], [1], [2], [3], [5], [6], [8], [10], [12], [15], [18]],
    solve: (n) => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; }
  },
  {
    sr: 106,
    description: 'Given `n`, calculate the `n`-th Fibonacci number `F(n)` where `F(0) = 0, F(1) = 1`, and `F(n) = F(n - 1) + F(n - 2)` for `n > 1`.',
    constraints: ['0 <= n <= 40'],
    hints: ['Use memoized recursion or iterative bottom-up variables `a, b` to compute in O(n) time.'],
    executionSpec: { methodName: 'fib', params: [{ name: 'n', type: 'int' }], returnType: 'int' },
    inputs: [[0], [1], [2], [3], [4], [5], [10], [15], [20], [25], [30]],
    solve: (n) => {
      if (n <= 1) return n;
      let a = 0, b = 1;
      for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
      return b;
    }
  },
  {
    sr: 107,
    description: 'Using recursion (two-pointer swap from outer ends inward), reverse the given array `arr` in-place.',
    constraints: ['1 <= arr.length <= 10^4', '-10^6 <= arr[i] <= 10^6'],
    hints: ['Define `helper(l, r)` swapping `arr[l]` and `arr[r]` when `l < r` and recursing to `(l + 1, r - 1)`.'],
    executionSpec: { methodName: 'reverseArray', params: [{ name: 'arr', type: 'int[]' }], returnType: 'void', mode: 'in_place' },
    inputs: [
      [[1, 2, 3, 4]],
      [[5]],
      [[10, 20]],
      [[9, 8, 7, 6, 5]],
      [[-1, 0, 1]],
      [[3, 3, 3]],
      [[1, 4, 2, 8, 5, 7]],
      [[100, -100]],
      [[2, 4, 6, 8, 10]],
      [[0]],
      [[7, 1, 7, 2]]
    ],
    solve: (arr) => { arr.reverse(); }
  },
  {
    sr: 108,
    description: 'Implement `pow(x, n)` which calculates `x` raised to the power `n` (`x^n`) in O(log |n|) time using binary exponentiation.',
    constraints: ['-100.0 < x < 100.0', '-2^31 <= n <= 2^31 - 1', '-10^4 <= x^n <= 10^4'],
    hints: ['If `n < 0`, compute `1 / pow(x, -n)` using a 64-bit integer for `-n` to handle `-2^31` safely.'],
    executionSpec: { methodName: 'myPow', params: [{ name: 'x', type: 'double' }, { name: 'n', type: 'int' }], returnType: 'double', judgeMode: 'float_tol' },
    inputs: [
      [2.0, 10],
      [2.1, 3],
      [2.0, -2],
      [1.0, 2147483647],
      [-1.0, 2147483647],
      [-1.0, -2147483648],
      [0.0, 5],
      [5.0, 0],
      [0.5, 4],
      [-2.0, 3],
      [1.5, -2]
    ],
    solve: (x, n) => Number((x ** n).toFixed(5))
  },
  {
    sr: 109,
    description: 'A digit string is good if digits at even indices (0-indexed) are even (`0,2,4,6,8`) and digits at odd indices are prime (`2,3,5,7`). Given integer `n` (as string length), return the total number of good strings of length `n` modulo `10^9 + 7`.',
    constraints: ['1 <= n <= 10^9'],
    hints: ['Even positions count = `ceil(n / 2)` (5 choices each), odd positions count = `floor(n / 2)` (4 choices each). Compute `(5^even * 4^odd) % MOD`.'],
    executionSpec: { methodName: 'countGoodNumbers', params: [{ name: 'n', type: 'long' }], returnType: 'int' },
    inputs: [[1], [2], [3], [4], [5], [10], [50], [100], [1000], [1000000], [1000000000]],
    solve: (n) => {
      const MOD = 1000000007n;
      const modPow = (b, e) => {
        let r = 1n, base = b % MOD;
        while (e > 0n) { if (e & 1n) r = (r * base) % MOD; base = (base * base) % MOD; e >>= 1n; }
        return r;
      };
      const nb = BigInt(n);
      const even = (nb + 1n) / 2n, odd = nb / 2n;
      return Number((modPow(5n, even) * modPow(4n, odd)) % MOD);
    }
  },
  {
    sr: 110,
    description: 'Implement `myAtoi(s)` recursively: skip leading spaces, read optional sign, accumulate digits recursively, and clamp to 32-bit signed integer limits `[-2^31, 2^31 - 1]`.',
    constraints: ['0 <= s.length <= 200'],
    hints: ['Parse sign first, then recursively build `acc = acc * 10 + digit` while clamping on overflow.'],
    executionSpec: { methodName: 'myAtoi', params: [{ name: 's', type: 'string' }], returnType: 'int' },
    inputs: [[' -123'], [' 0012gfg4'], [' -042'], ['42'], ['   +99'], ['abc123'], ['-999999999999'], ['999999999999'], ['0'], ['-'], ['  -00015x']],
    solve: (s) => {
      let i = 0;
      while (i < s.length && s[i] === ' ') i++;
      let sign = 1;
      if (s[i] === '-' || s[i] === '+') { sign = s[i] === '-' ? -1 : 1; i++; }
      let res = 0;
      while (i < s.length && s[i] >= '0' && s[i] <= '9') {
        res = res * 10 + (s.charCodeAt(i) - 48);
        if (sign * res >= 2147483647) return 2147483647;
        if (sign * res <= -2147483648) return -2147483648;
        i++;
      }
      return sign * res;
    }
  },
  {
    sr: 111,
    description: 'Given an integer `n`, generate all binary strings of length `n` that do NOT contain two consecutive `1`s, returned in lexicographically ascending order.',
    constraints: ['1 <= n <= 16'],
    hints: ['Backtrack position by position: you can always append `"0"`, and append `"1"` only when the previous character was not `"1"`.'],
    executionSpec: { methodName: 'validStrings', params: [{ name: 'n', type: 'int' }], returnType: 'list_str' },
    inputs: [[1], [2], [3], [4], [5], [6], [7], [8], [9], [10], [11]],
    solve: (n) => {
      const out = [];
      const dfs = (cur) => {
        if (cur.length === n) { out.push(cur); return; }
        dfs(cur + '0');
        if (!cur.endsWith('1')) dfs(cur + '1');
      };
      dfs('');
      return out;
    }
  },
  {
    sr: 112,
    description: 'Given an integer array `arr` and target `x`, find the first 0-based index at which `x` occurs using linear search. If not present, return `-1`.',
    constraints: ['1 <= arr.length <= 10^5'],
    hints: ['Scan elements left-to-right and return the first index matching `x`.'],
    executionSpec: { methodName: 'search', params: [{ name: 'arr', type: 'int[]' }, { name: 'x', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 2, 3, 4], 3],
      [[10, 8, 30, 4, 5], 5],
      [[10, 8, 30], 6],
      [[42], 42],
      [[42], 7],
      [[5, 5, 5], 5],
      [[-3, -2, -1], -2],
      [[0, 1, 2, 3], 0],
      [[9, 7, 5, 3, 1], 1],
      [[100, 200, 300], 250],
      [[4, 2, 4, 2], 2]
    ],
    solve: (arr, x) => arr.indexOf(x)
  },
  {
    sr: 113,
    description: 'Given an array of integers `nums`, sort the array in ascending order using an O(n log n) sorting algorithm (such as Merge Sort or Heap Sort) and return the sorted array.',
    constraints: ['1 <= nums.length <= 5 * 10^4', '-5 * 10^4 <= nums[i] <= 5 * 10^4'],
    hints: ['Implement Merge Sort (divide, sort halves recursively, and merge in O(n)) for guaranteed O(n log n) worst-case runtime.'],
    executionSpec: { methodName: 'sortArray', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[5, 2, 3, 1]],
      [[5, 1, 1, 2, 0, 0]],
      [[1]],
      [[3, 2, 1]],
      [[-4, 0, 7, 4, 9, -5, -1, 0, -7, -1]],
      [[10, 9, 8, 7, 6, 5, 4, 3, 2, 1]],
      [[1, 2, 3, 4, 5]],
      [[2, 2, 2, 2]],
      [[-100, 100, -50, 50, 0]],
      [[42, 7, 19, 3, 88, 12]],
      [[0, -1, 1]]
    ],
    solve: (nums) => [...nums].sort((a, b) => a - b)
  },
  {
    sr: 114,
    description: 'Given an integer array `nums` of even length containing half even and half odd numbers, place all even numbers at even indices (`0, 2, ...`) and all odd numbers at odd indices (`1, 3, ...`) while preserving the relative order within evens and within odds.',
    constraints: ['2 <= nums.length <= 2 * 10^4', 'nums.length is even', 'Equal number of even and odd integers'],
    hints: ['Scan `nums` filling even slots `0, 2, ...` for even elements and odd slots `1, 3, ...` for odd elements.'],
    executionSpec: { methodName: 'sortArrayByParityII', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[4, 2, 5, 7]],
      [[2, 3]],
      [[3, 2]],
      [[1, 2, 3, 4, 5, 6]],
      [[0, 1, 2, 3]],
      [[8, 6, 4, 1, 3, 5]],
      [[7, 5, 3, 2, 4, 6]],
      [[10, 11]],
      [[0, 0, 1, 1]],
      [[9, 2, 7, 4]],
      [[12, 3, 14, 5, 16, 7]]
    ],
    solve: (nums) => {
      const out = new Array(nums.length);
      let e = 0, o = 1;
      for (const x of nums) { if (x % 2 === 0) { out[e] = x; e += 2; } else { out[o] = x; o += 2; } }
      return out;
    }
  },
  {
    sr: 115,
    description: 'Given an integer array `nums`, return the maximum difference between two successive elements in its sorted form. If `nums.length < 2`, return `0`. Aim for linear time using Pigeonhole/Bucket Sort.',
    constraints: ['1 <= nums.length <= 10^5', '0 <= nums[i] <= 10^9'],
    hints: ['Create `n - 1` buckets storing only `[min, max]` per bucket; the maximum gap must occur between adjacent non-empty buckets.'],
    executionSpec: { methodName: 'maximumGap', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[3, 6, 9, 1]],
      [[10]],
      [[1, 10000000]],
      [[1, 1, 1, 1]],
      [[1, 2, 3, 4, 5]],
      [[100, 3, 2, 1]],
      [[15, 2, 9, 20, 4]],
      [[0, 50]],
      [[7, 7, 20, 35, 35]],
      [[1000, 500, 10, 200]],
      [[4, 8, 12, 16, 40]]
    ],
    solve: (nums) => {
      if (nums.length < 2) return 0;
      const s = [...nums].sort((a, b) => a - b);
      let mx = 0;
      for (let i = 1; i < s.length; i++) mx = Math.max(mx, s[i] - s[i - 1]);
      return mx;
    }
  },
  {
    sr: 116,
    description: 'Given an array of integers `arr`, sort the array in decreasing order of frequency of elements. If two elements have the same frequency, the smaller value comes first.',
    constraints: ['1 <= arr.length <= 10^5', '1 <= arr[i] <= 10^5'],
    hints: ['Count frequencies with a hash map, then sort using comparator `(a, b) => freq[b] - freq[a] || a - b`.'],
    executionSpec: { methodName: 'sortByFreq', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[5, 5, 4, 6, 4]],
      [[9, 9, 9, 2, 5]],
      [[1]],
      [[3, 2, 1]],
      [[1, 1, 2, 2, 2, 3]],
      [[4, 4, 4, 1, 1, 1]],
      [[7, 8, 8, 7, 9, 9, 9]],
      [[2, 3, 2, 4, 5, 12, 2, 3, 3, 3, 12]],
      [[10, 20, 10, 20, 30]],
      [[5, 4, 3, 2, 1]],
      [[6, 6, 6, 6]]
    ],
    solve: (arr) => {
      const m = new Map();
      for (const x of arr) m.set(x, (m.get(x) || 0) + 1);
      return [...arr].sort((a, b) => m.get(b) - m.get(a) || a - b);
    }
  },
  {
    sr: 117,
    description: 'Given an array of `logs` (space-delimited identifier + content): reorder so letter-logs come before all digit-logs, letter-logs are sorted lexicographically by content then identifier, and digit-logs keep their original relative order.',
    constraints: ['1 <= logs.length <= 100', 'Each log has an alphanumeric id and at least one word'],
    hints: ['Separate letter-logs and digit-logs, sort letter-logs with a custom comparator on `[content, id]`, then concatenate.'],
    executionSpec: { methodName: 'reorderLogFiles', params: [{ name: 'logs', type: 'string[]' }], returnType: 'string[]' },
    inputs: [
      [['dig1 8 1 5 1', 'let1 art can', 'dig2 3 6', 'let2 own kit dig', 'let3 art zero']],
      [['a1 9 2 3 1', 'g1 act car', 'zo4 4 7', 'ab1 off key dog', 'a8 act zoo']],
      [['dig1 1 2 3']],
      [['let1 abc']],
      [['a2 act car', 'a1 act car']],
      [['z1 10', 'a1 20', 'b1 hello']],
      [['id1 x y', 'id2 a b', 'id3 1 2']],
      [['b1 foo', 'a1 foo', 'c1 bar']],
      [['d1 9', 'd2 1', 'l1 a']],
      [['k1 z', 'k2 a', 'k3 m']],
      [['log1 a b', 'log2 1', 'log3 a a']]
    ],
    solve: (logs) => {
      const lets = [], digs = [];
      for (const l of logs) {
        const sp = l.indexOf(' ');
        const rest = l.slice(sp + 1);
        if (rest[0] >= '0' && rest[0] <= '9') digs.push(l); else lets.push([l, l.slice(0, sp), rest]);
      }
      lets.sort((a, b) => (a[2] < b[2] ? -1 : a[2] > b[2] ? 1 : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0));
      return [...lets.map((x) => x[0]), ...digs];
    }
  },
  {
    sr: 118,
    description: 'Given an array of `intervals` where `intervals[i] = [start_i, end_i]`, merge all overlapping intervals and return an array of the non-overlapping intervals covering all intervals sorted by start.',
    constraints: ['1 <= intervals.length <= 10^4', 'intervals[i].length == 2'],
    hints: ['Sort intervals by start time, then linearly extend `res.back()[1]` whenever `cur[0] <= res.back()[1]`.'],
    executionSpec: { methodName: 'merge', params: [{ name: 'intervals', type: 'int[][]' }], returnType: 'int[][]' },
    inputs: [
      [[[1, 3], [2, 6], [8, 10], [15, 18]]],
      [[[1, 4], [4, 5]]],
      [[[1, 4], [0, 4]]],
      [[[1, 4], [2, 3]]],
      [[[5, 7]]],
      [[[1, 10], [2, 3], [4, 8], [9, 12]]],
      [[[1, 2], [3, 4], [5, 6]]],
      [[[6, 8], [1, 9], [2, 4], [4, 7]]],
      [[[0, 0], [1, 1]]],
      [[[2, 3], [4, 5], [6, 7], [8, 9], [1, 10]]],
      [[[1, 5], [5, 10], [10, 15]]]
    ],
    solve: (ivs) => {
      const s = [...ivs].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const res = [[...s[0]]];
      for (let i = 1; i < s.length; i++) {
        if (s[i][0] <= res[res.length - 1][1]) res[res.length - 1][1] = Math.max(res[res.length - 1][1], s[i][1]);
        else res.push([...s[i]]);
      }
      return res;
    }
  },
  {
    sr: 119,
    description: 'Given an array `arr`, count the number of inversions in the array (`i < j` and `arr[i] > arr[j]`). Solve in O(n log n) using Merge Sort.',
    constraints: ['1 <= arr.length <= 10^5', '1 <= arr[i] <= 10^4'],
    hints: ['During Merge Sort merge step, whenever `right[j] < left[i]`, add `(mid - i + 1)` to inversion count.'],
    executionSpec: { methodName: 'inversionCount', params: [{ name: 'arr', type: 'int[]' }], returnType: 'long' },
    inputs: [
      [[2, 4, 1, 3, 5]],
      [[2, 3, 4, 5, 6]],
      [[10, 10, 10]],
      [[5, 4, 3, 2, 1]],
      [[1]],
      [[2, 1]],
      [[1, 20, 6, 4, 5]],
      [[8, 4, 2, 1]],
      [[1, 3, 2, 3, 1]],
      [[10, 5, 15, 2]],
      [[3, 1, 4, 1, 5, 9]]
    ],
    solve: (arr) => {
      let inv = 0;
      const a = [...arr];
      const ms = (l, r) => {
        if (l >= r) return;
        const m = (l + r) >> 1;
        ms(l, m); ms(m + 1, r);
        const tmp = [];
        let i = l, j = m + 1;
        while (i <= m && j <= r) {
          if (a[i] <= a[j]) tmp.push(a[i++]);
          else { inv += m - i + 1; tmp.push(a[j++]); }
        }
        while (i <= m) tmp.push(a[i++]);
        while (j <= r) tmp.push(a[j++]);
        for (let k = 0; k < tmp.length; k++) a[l + k] = tmp[k];
      };
      ms(0, a.length - 1);
      return inv;
    }
  },
  {
    sr: 120,
    description: 'Given an integer array `nums`, return the number of important reverse pairs `(i, j)` where `0 <= i < j < nums.length` and `nums[i] > 2 * nums[j]`.',
    constraints: ['1 <= nums.length <= 5 * 10^4', '-2^31 <= nums[i] <= 2^31 - 1'],
    hints: ['Before merging sorted halves in Merge Sort, use two pointers to count pairs satisfying `nums[i] > 2L * nums[j]`.'],
    executionSpec: { methodName: 'reversePairs', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 3, 2, 3, 1]],
      [[2, 4, 3, 5, 1]],
      [[1]],
      [[5, 4, 3, 2, 1]],
      [[1, 2, 3, 4]],
      [[-5, -5]],
      [[2147483647, 2147483647, -2147483647]],
      [[10, 2, 1]],
      [[6, 3, 1]],
      [[100, 49, 24, 11]],
      [[5, 2, 1]]
    ],
    solve: (nums) => {
      let cnt = 0;
      const a = [...nums];
      const ms = (l, r) => {
        if (l >= r) return;
        const m = (l + r) >> 1;
        ms(l, m); ms(m + 1, r);
        let j = m + 1;
        for (let i = l; i <= m; i++) {
          while (j <= r && a[i] > 2 * a[j]) j++;
          cnt += j - (m + 1);
        }
        const sub = a.slice(l, r + 1).sort((x, y) => x - y);
        for (let k = 0; k < sub.length; k++) a[l + k] = sub[k];
      };
      ms(0, a.length - 1);
      return cnt;
    }
  },
  {
    sr: 121,
    description: 'Model a `BankAccount` class initialized with `owner` and `balance`. Implement `deposit(amount)` (adds positive amount and returns new balance), `withdraw(amount)` (deducts if `amount > 0 && amount <= balance`, returning `true`/`false`), `getBalance()`, and `getSummary()` returning `"owner:balance"`.',
    constraints: ['0 <= initial balance <= 10^7', 'All operations are valid types'],
    hints: ['Store `owner` and `balance` as instance attributes inside the constructor and validate positive amounts.'],
    executionSpec: {
      mode: 'design',
      className: 'BankAccount',
      ctorParams: [{ name: 'owner', type: 'string' }, { name: 'balance', type: 'int' }],
      methods: [
        { name: 'deposit', params: [{ name: 'amount', type: 'int' }], returnType: 'int' },
        { name: 'withdraw', params: [{ name: 'amount', type: 'int' }], returnType: 'bool' },
        { name: 'getBalance', params: [], returnType: 'int' },
        { name: 'getSummary', params: [], returnType: 'string' }
      ]
    },
    inputs: [
      [['BankAccount', 'deposit', 'withdraw', 'withdraw', 'getBalance', 'getSummary'], [['Alice', 100], [50], [80], [100], [], []]],
      [['BankAccount', 'withdraw', 'getBalance'], [['Bob', 0], [10], []]],
      [['BankAccount', 'deposit', 'deposit', 'getSummary'], [['Cara', 25], [25], [50], []]],
      [['BankAccount', 'withdraw', 'getSummary'], [['Dan', 50], [50], []]],
      [['BankAccount', 'deposit', 'withdraw', 'getBalance'], [['Eve', 1000], [0], [-10], []]],
      [['BankAccount', 'getSummary', 'deposit', 'withdraw', 'getBalance'], [['Fin', 10], [90], [100], []]],
      [['BankAccount', 'deposit', 'withdraw', 'withdraw', 'getSummary'], [['Gia', 500], [200], [300], [401], []]],
      [['BankAccount', 'getBalance'], [['Hal', 42], []]],
      [['BankAccount', 'withdraw', 'deposit', 'withdraw', 'getBalance'], [['Ivy', 10], [20], [50], [60], []]],
      [['BankAccount', 'deposit', 'getSummary'], [['Jay', 0], [999], []]],
      [['BankAccount', 'withdraw', 'withdraw', 'getBalance'], [['Kim', 100], [10], [20], []]]
    ],
    solve: class BankAccount {
      constructor(owner, balance) { this.owner = owner; this.bal = balance; }
      deposit(a) { if (a > 0) this.bal += a; return this.bal; }
      withdraw(a) { if (a > 0 && a <= this.bal) { this.bal -= a; return true; } return false; }
      getBalance() { return this.bal; }
      getSummary() { return `${this.owner}:${this.bal}`; }
    }
  },
  {
    sr: 122,
    description: 'Design a polymorphic `ShapeRegistry` that manages `Rectangle(w, h)`, `Square(s)`, and `RightTriangle(b, h)`. Support adding shapes via `addRectangle(w, h)`, `addSquare(s)`, `addRightTriangle(b, h)`, plus `count()` and `totalDoubleArea()` returning `sum(2 * area)` across all stored shapes (so areas remain exact integers).',
    constraints: ['1 <= w, h, s, b <= 10^4'],
    hints: ['Store double-areas directly (`2*w*h`, `2*s*s`, `b*h`) via polymorphic `doubleArea()` computation.'],
    executionSpec: {
      mode: 'design',
      className: 'ShapeRegistry',
      ctorParams: [],
      methods: [
        { name: 'addRectangle', params: [{ name: 'w', type: 'int' }, { name: 'h', type: 'int' }], returnType: 'void' },
        { name: 'addSquare', params: [{ name: 's', type: 'int' }], returnType: 'void' },
        { name: 'addRightTriangle', params: [{ name: 'b', type: 'int' }, { name: 'h', type: 'int' }], returnType: 'void' },
        { name: 'count', params: [], returnType: 'int' },
        { name: 'totalDoubleArea', params: [], returnType: 'int' }
      ]
    },
    inputs: [
      [['ShapeRegistry', 'addRectangle', 'addSquare', 'addRightTriangle', 'count', 'totalDoubleArea'], [[], [3, 4], [5], [4, 3], [], []]],
      [['ShapeRegistry', 'count', 'totalDoubleArea'], [[], [], []]],
      [['ShapeRegistry', 'addSquare', 'totalDoubleArea'], [[], [10], []]],
      [['ShapeRegistry', 'addRightTriangle', 'addRightTriangle', 'totalDoubleArea'], [[], [5, 5], [3, 3], []]],
      [['ShapeRegistry', 'addRectangle', 'count'], [[], [1, 1], []]],
      [['ShapeRegistry', 'addRectangle', 'addSquare', 'totalDoubleArea'], [[], [2, 6], [4], []]],
      [['ShapeRegistry', 'addRightTriangle', 'count', 'totalDoubleArea'], [[], [7, 2], [], []]],
      [['ShapeRegistry', 'addSquare', 'addSquare', 'count', 'totalDoubleArea'], [[], [2], [3], [], []]],
      [['ShapeRegistry', 'addRectangle', 'addRightTriangle', 'totalDoubleArea'], [[], [10, 5], [10, 5], []]],
      [['ShapeRegistry', 'addRectangle', 'addSquare', 'addRightTriangle', 'count'], [[], [1, 2], [3], [4, 5], []]],
      [['ShapeRegistry', 'addSquare', 'addRectangle', 'totalDoubleArea'], [[], [1], [100, 2], []]]
    ],
    solve: class ShapeRegistry {
      constructor() { this.items = []; }
      addRectangle(w, h) { this.items.push(2 * w * h); }
      addSquare(s) { this.items.push(2 * s * s); }
      addRightTriangle(b, h) { this.items.push(b * h); }
      count() { return this.items.length; }
      totalDoubleArea() { return this.items.reduce((a, b) => a + b, 0); }
    }
  },
  {
    sr: 123,
    description: 'Design an encapsulated `SecureVault` initialized with an integer `pin` and initial `balance`. Methods `deposit(pin, amount)`, `withdraw(pin, amount)`, and `changePin(oldPin, newPin)` require exact PIN match (returning `bool`), and `getBalance(pin)` returns the balance or `-1` on wrong PIN. Three consecutive failed PIN attempts lock the vault permanently.',
    constraints: ['PIN is a positive integer', 'balance >= 0'],
    hints: ['Keep private state (`pin`, `balance`, `fails`, `locked`); reset `fails = 0` on valid PIN, lock when `fails >= 3`.'],
    executionSpec: {
      mode: 'design',
      className: 'SecureVault',
      ctorParams: [{ name: 'pin', type: 'int' }, { name: 'balance', type: 'int' }],
      methods: [
        { name: 'deposit', params: [{ name: 'pin', type: 'int' }, { name: 'amount', type: 'int' }], returnType: 'bool' },
        { name: 'withdraw', params: [{ name: 'pin', type: 'int' }, { name: 'amount', type: 'int' }], returnType: 'bool' },
        { name: 'getBalance', params: [{ name: 'pin', type: 'int' }], returnType: 'int' },
        { name: 'changePin', params: [{ name: 'oldPin', type: 'int' }, { name: 'newPin', type: 'int' }], returnType: 'bool' }
      ]
    },
    inputs: [
      [['SecureVault', 'deposit', 'withdraw', 'getBalance'], [[1234, 100], [1234, 50], [1234, 80], [1234]]],
      [['SecureVault', 'getBalance', 'getBalance', 'getBalance', 'getBalance'], [[1111, 500], [2222], [3333], [4444], [1111]]],
      [['SecureVault', 'getBalance', 'getBalance', 'deposit', 'getBalance'], [[1111, 200], [2222], [2222], [1111, 50], [1111]]],
      [['SecureVault', 'changePin', 'getBalance', 'getBalance'], [[1000, 50], [1000, 2000], [1000], [2000]]],
      [['SecureVault', 'withdraw', 'getBalance'], [[9999, 100], [9999, 200], [9999]]],
      [['SecureVault', 'deposit', 'withdraw', 'getBalance'], [[5555, 0], [5555, -10], [5555, 0], [5555]]],
      [['SecureVault', 'changePin', 'changePin', 'changePin', 'deposit'], [[12, 10], [99, 34], [99, 34], [99, 34], [12, 100]]],
      [['SecureVault', 'withdraw', 'deposit', 'withdraw', 'getBalance'], [[777, 100], [777, 100], [777, 25], [777, 25], [777]]],
      [['SecureVault', 'deposit', 'getBalance'], [[42, 10], [42, 90], [42]]],
      [['SecureVault', 'changePin', 'withdraw', 'getBalance'], [[1, 300], [1, 2], [2, 100], [2]]],
      [['SecureVault', 'withdraw', 'withdraw', 'getBalance'], [[88, 50], [11, 10], [88, 20], [88]]]
    ],
    solve: class SecureVault {
      constructor(pin, bal) { this.pin = pin; this.bal = bal; this.fails = 0; this.locked = false; }
      _auth(p) {
        if (this.locked) return false;
        if (p !== this.pin) { if (++this.fails >= 3) this.locked = true; return false; }
        this.fails = 0;
        return true;
      }
      deposit(p, amt) { if (!this._auth(p) || amt <= 0) return false; this.bal += amt; return true; }
      withdraw(p, amt) { if (!this._auth(p) || amt <= 0 || amt > this.bal) return false; this.bal -= amt; return true; }
      getBalance(p) { return this._auth(p) ? this.bal : -1; }
      changePin(op, np) { if (!this._auth(op)) return false; this.pin = np; return true; }
    }
  },
  {
    sr: 124,
    description: 'Design an interface-driven `NotificationDispatcher` supporting channel adapters (`"email"`, `"sms"`, `"push"`). Implement `subscribe(channel, user)`, `unsubscribe(channel, user)`, `send(channel)` returning how many unique subscribed users received that dispatch, and `totalSent()` returning cumulative dispatches across all `send` calls.',
    constraints: ['channel is non-empty string', 'Duplicate subscriptions to same (channel, user) count once'],
    hints: ['Map each channel name to a Set of subscriber IDs and increment a counter by set size on `send(channel)`.'],
    executionSpec: {
      mode: 'design',
      className: 'NotificationDispatcher',
      ctorParams: [],
      methods: [
        { name: 'subscribe', params: [{ name: 'channel', type: 'string' }, { name: 'user', type: 'string' }], returnType: 'void' },
        { name: 'unsubscribe', params: [{ name: 'channel', type: 'string' }, { name: 'user', type: 'string' }], returnType: 'void' },
        { name: 'send', params: [{ name: 'channel', type: 'string' }], returnType: 'int' },
        { name: 'totalSent', params: [], returnType: 'int' }
      ]
    },
    inputs: [
      [['NotificationDispatcher', 'subscribe', 'subscribe', 'subscribe', 'send', 'unsubscribe', 'send', 'totalSent'], [[], ['email', 'u1'], ['email', 'u2'], ['sms', 'u1'], ['email'], ['email', 'u1'], ['email'], []]],
      [['NotificationDispatcher', 'send', 'totalSent'], [[], ['push'], []]],
      [['NotificationDispatcher', 'subscribe', 'subscribe', 'send'], [[], ['sms', 'a'], ['sms', 'a'], ['sms']]],
      [['NotificationDispatcher', 'subscribe', 'unsubscribe', 'send', 'totalSent'], [[], ['push', 'x'], ['push', 'y'], ['push'], []]],
      [['NotificationDispatcher', 'subscribe', 'unsubscribe', 'send'], [[], ['email', 'u1'], ['email', 'u1'], ['email']]],
      [['NotificationDispatcher', 'subscribe', 'send', 'send', 'totalSent'], [[], ['sms', 'k'], ['sms'], ['sms'], []]],
      [['NotificationDispatcher', 'subscribe', 'subscribe', 'send', 'send', 'totalSent'], [[], ['email', 'u1'], ['push', 'u2'], ['email'], ['push'], []]],
      [['NotificationDispatcher', 'unsubscribe', 'totalSent'], [[], ['email', 'ghost'], []]],
      [['NotificationDispatcher', 'subscribe', 'subscribe', 'subscribe', 'send'], [[], ['push', 'a'], ['push', 'b'], ['push', 'c'], ['push']]],
      [['NotificationDispatcher', 'subscribe', 'send', 'unsubscribe', 'send', 'totalSent'], [[], ['email', 'u1'], ['email'], ['email', 'u1'], ['email'], []]],
      [['NotificationDispatcher', 'subscribe', 'send', 'send'], [[], ['a', '1'], ['a'], ['b']]]
    ],
    solve: class NotificationDispatcher {
      constructor() { this.ch = new Map(); this.sent = 0; }
      subscribe(c, u) { if (!this.ch.has(c)) this.ch.set(c, new Set()); this.ch.get(c).add(u); }
      unsubscribe(c, u) { if (this.ch.has(c)) this.ch.get(c).delete(u); }
      send(c) { const k = this.ch.has(c) ? this.ch.get(c).size : 0; this.sent += k; return k; }
      totalSent() { return this.sent; }
    }
  },
  {
    sr: 125,
    description: 'Design a shared `ConfigRegistry` simulating Singleton configuration storage: implement `set(key, value)`, `get(key)` (returning `value` or `-1` if missing), `increment(key)` (increments existing or initializes to `1` and returns the new value), `has(key)` returning `bool`, and `size()` returning number of distinct keys.',
    constraints: ['Keys are strings', 'Values are integers'],
    hints: ['Store key-value pairs in a shared map state inside your singleton instance/store.'],
    executionSpec: {
      mode: 'design',
      className: 'ConfigRegistry',
      ctorParams: [],
      methods: [
        { name: 'set', params: [{ name: 'key', type: 'string' }, { name: 'value', type: 'int' }], returnType: 'void' },
        { name: 'get', params: [{ name: 'key', type: 'string' }], returnType: 'int' },
        { name: 'increment', params: [{ name: 'key', type: 'string' }], returnType: 'int' },
        { name: 'has', params: [{ name: 'key', type: 'string' }], returnType: 'bool' },
        { name: 'size', params: [], returnType: 'int' }
      ]
    },
    inputs: [
      [['ConfigRegistry', 'set', 'get', 'increment', 'has', 'size'], [[], ['retries', 3], ['retries'], ['retries'], ['retries'], []]],
      [['ConfigRegistry', 'get', 'has', 'size'], [[], ['missing'], ['missing'], []]],
      [['ConfigRegistry', 'increment', 'increment', 'get', 'size'], [[], ['hits'], ['hits'], ['hits'], []]],
      [['ConfigRegistry', 'set', 'set', 'get', 'size'], [[], ['a', 10], ['a', 20], ['a'], []]],
      [['ConfigRegistry', 'set', 'set', 'has', 'size'], [[], ['x', 1], ['y', 2], ['z'], []]],
      [['ConfigRegistry', 'increment', 'has', 'get'], [[], ['k'], ['k'], ['k']]],
      [['ConfigRegistry', 'set', 'increment', 'get'], [[], ['port', 8079], ['port'], ['port']]],
      [['ConfigRegistry', 'size', 'set', 'size'], [[], [], ['mode', 1], []]],
      [['ConfigRegistry', 'set', 'set', 'set', 'size'], [[], ['a', 1], ['b', 2], ['c', 3], []]],
      [['ConfigRegistry', 'get', 'increment', 'get'], [[], ['t'], ['t'], ['t']]],
      [['ConfigRegistry', 'has', 'increment', 'has'], [[], ['v'], ['v'], ['v']]]
    ],
    solve: class ConfigRegistry {
      constructor() { this.m = new Map(); }
      set(k, v) { this.m.set(k, v); }
      get(k) { return this.m.has(k) ? this.m.get(k) : -1; }
      increment(k) { const v = (this.m.get(k) || 0) + 1; this.m.set(k, v); return v; }
      has(k) { return this.m.has(k); }
      size() { return this.m.size; }
    }
  },
  {
    sr: 126,
    description: 'Implement a Factory Pattern class `VehicleFactory` that produces and prices transport vehicles by type: `"bike"` (base 10, perKm 5), `"car"` (base 30, perKm 12), `"truck"` (base 80, perKm 25). Implement `dispatch(type, km)` (records creation and returns `base + perKm * km`, or `-1` if unknown type) and `countType(type)`.',
    constraints: ['km >= 0'],
    hints: ['Use a factory lookup mapping vehicle types to `{base, perKm}` strategies and track per-type creation counts.'],
    executionSpec: {
      mode: 'design',
      className: 'VehicleFactory',
      ctorParams: [],
      methods: [
        { name: 'dispatch', params: [{ name: 'type', type: 'string' }, { name: 'km', type: 'int' }], returnType: 'int' },
        { name: 'countType', params: [{ name: 'type', type: 'string' }], returnType: 'int' }
      ]
    },
    inputs: [
      [['VehicleFactory', 'dispatch', 'dispatch', 'dispatch', 'countType', 'countType'], [[], ['car', 10], ['bike', 4], ['car', 2], ['car'], ['truck']]],
      [['VehicleFactory', 'dispatch', 'countType'], [[], ['bus', 5], ['bus']]],
      [['VehicleFactory', 'dispatch', 'dispatch', 'countType'], [[], ['truck', 0], ['truck', 10], ['truck']]],
      [['VehicleFactory', 'dispatch', 'countType'], [[], ['bike', 0], ['bike']]],
      [['VehicleFactory', 'countType', 'dispatch', 'countType'], [[], ['car'], ['car', 1], ['car']]],
      [['VehicleFactory', 'dispatch', 'dispatch', 'dispatch', 'countType'], [[], ['bike', 5], ['car', 5], ['truck', 5], ['bike']]],
      [['VehicleFactory', 'dispatch', 'dispatch', 'countType'], [[], ['unknown', 10], ['car', 3], ['unknown']]],
      [['VehicleFactory', 'dispatch', 'countType'], [[], ['truck', 100], ['truck']]],
      [['VehicleFactory', 'dispatch', 'dispatch', 'countType'], [[], ['bike', 1], ['bike', 2], ['bike']]],
      [['VehicleFactory', 'dispatch', 'countType'], [[], ['car', 50], ['car']]],
      [['VehicleFactory', 'dispatch', 'dispatch', 'countType'], [[], ['truck', 4], ['car', 4], ['truck']]]
    ],
    solve: class VehicleFactory {
      constructor() { this.c = new Map(); this.r = { bike: [10, 5], car: [30, 12], truck: [80, 25] }; }
      dispatch(t, km) { if (!this.r[t]) return -1; this.c.set(t, (this.c.get(t) || 0) + 1); const [b, p] = this.r[t]; return b + p * km; }
      countType(t) { return this.c.get(t) || 0; }
    }
  }
];
