/**
 * Batch 1 (sr 1..64): Arrays, 2D Arrays, Basic Maths, Strings
 * Each problem includes >= 11 verified test cases and a reference solver.
 */

module.exports = [
  {
    sr: 1,
    description: 'Given an array `arr` of integers and a 0-based index `key`, return the element present at index `key` in `arr`.',
    constraints: ['1 <= arr.length <= 10^5', '0 <= key < arr.length', '-10^9 <= arr[i] <= 10^9'],
    hints: ['Arrays allow O(1) direct random access by index.', 'Simply return arr[key] directly without scanning.'],
    executionSpec: { methodName: 'findElementAtIndex', params: [{ name: 'arr', type: 'int[]' }, { name: 'key', type: 'int' }], returnType: 'int' },
    inputs: [
      [[10, 20, 30, 40, 50], 2],
      [[10, 20, 30, 40, 50, 60, 70], 4],
      [[5], 0],
      [[-5, -2, 0, 9, 14], 0],
      [[-5, -2, 0, 9, 14], 4],
      [[100, 200], 1],
      [[7, 7, 7, 7], 3],
      [[-1000000, 999999, 42], 1],
      [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 9],
      [[88, 12, 34, 56, 78, 90], 3],
      [[0, -1, 1, -2, 2], 2]
    ],
    solve: (arr, key) => arr[key]
  },
  {
    sr: 2,
    description: 'Given an integer array `arr`, find the minimum and maximum elements in the array and return them as a two-element list `[min, max]`.',
    constraints: ['1 <= arr.length <= 10^5', '-10^9 <= arr[i] <= 10^9'],
    hints: ['Initialize both mn and mx with arr[0].', 'Update both in a single linear pass for O(n) time and O(1) space.'],
    executionSpec: { methodName: 'getMinMax', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[3, 2, 1, 56, 10000, 167]],
      [[1, 345, 234, 21, 56789]],
      [[56789]],
      [[-5, -1, -99, -2]],
      [[0, 0, 0, 0]],
      [[10, -10]],
      [[-10, 10]],
      [[100, 90, 80, 70, 60]],
      [[1, 2, 3, 4, 5, 6]],
      [[-100000, 0, 100000]],
      [[42, 42, 7, 99, 7, 99]]
    ],
    solve: (arr) => [Math.min(...arr), Math.max(...arr)]
  },
  {
    sr: 3,
    description: 'Given an integer array `arr`, return the sum of all its elements.',
    constraints: ['1 <= arr.length <= 10^4', '-10^4 <= arr[i] <= 10^4'],
    hints: ['Accumulate values starting from 0 in a single loop.'],
    executionSpec: { methodName: 'arraySum', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 2, 3, 4]],
      [[1, 3, 3]],
      [[0]],
      [[-5, 5, -3, 3]],
      [[-10, -20, -30]],
      [[100]],
      [[10, 20, 30, 40, 50]],
      [[1, -1, 2, -2, 99]],
      [[7, 7, 7, 7, 7, 7]],
      [[1000, 2000, 3000]],
      [[-4, 8, -12, 16, -20]]
    ],
    solve: (arr) => arr.reduce((a, b) => a + b, 0)
  },
  {
    sr: 4,
    description: 'Given a non-negative integer `n`, return the sum of all its decimal digits.',
    constraints: ['0 <= n <= 10^9'],
    hints: ['Repeatedly extract the last digit using `n % 10` and divide `n` by `10`.'],
    executionSpec: { methodName: 'sumOfDigits', params: [{ name: 'n', type: 'int' }], returnType: 'int' },
    inputs: [[12], [23], [0], [9], [100000], [99999], [687], [12345], [50505], [987654321], [101]],
    solve: (n) => {
      let s = 0;
      while (n > 0) { s += n % 10; n = Math.floor(n / 10); }
      return s;
    }
  },
  {
    sr: 5,
    description: 'Given an array `arr`, determine if it is sorted in non-decreasing order (`arr[i] <= arr[i + 1]` for every valid `i`). Return `true` if sorted, otherwise `false`.',
    constraints: ['1 <= arr.length <= 10^5', '-10^9 <= arr[i] <= 10^9'],
    hints: ['Compare each adjacent pair `(arr[i-1], arr[i])`.', 'As soon as `arr[i] < arr[i-1]`, return false.'],
    executionSpec: { methodName: 'arraySortedOrNot', params: [{ name: 'arr', type: 'int[]' }], returnType: 'bool' },
    inputs: [
      [[10, 20, 30, 40, 50]],
      [[90, 80, 100, 70, 40, 30]],
      [[1]],
      [[1, 1, 1, 1]],
      [[1, 2, 2, 3, 4]],
      [[-10, -5, 0, 5]],
      [[5, 4, 3, 2, 1]],
      [[1, 2, 3, 2]],
      [[2, 1]],
      [[-100, -100, -50]],
      [[1, 3, 5, 7, 9, 8]]
    ],
    solve: (arr) => {
      for (let i = 1; i < arr.length; i++) if (arr[i] < arr[i - 1]) return false;
      return true;
    }
  },
  {
    sr: 6,
    description: 'Given an array `arr`, return an array containing alternate elements starting from index 0 (indices 0, 2, 4, ...).',
    constraints: ['1 <= arr.length <= 10^5', '-10^6 <= arr[i] <= 10^6'],
    hints: ['Iterate with step size `i += 2` starting from `i = 0`.'],
    executionSpec: { methodName: 'getAlternates', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[1, 2, 3, 4]],
      [[1, 2, 3, 4, 5]],
      [[42]],
      [[10, 20]],
      [[5, 10, 15, 20, 25, 30]],
      [[-1, -2, -3, -4, -5]],
      [[0, 1, 0, 1, 0, 1, 0]],
      [[9, 8, 7]],
      [[100, 200, 300, 400]],
      [[11, 22, 33, 44, 55, 66, 77]],
      [[-9, 9, -8, 8]]
    ],
    solve: (arr) => arr.filter((_, i) => i % 2 === 0)
  },
  {
    sr: 7,
    description: 'Given an integer array `nums` sorted in non-decreasing order, remove duplicates in-place such that each unique element appears only once and return the number of unique elements `k`.',
    constraints: ['1 <= nums.length <= 3 * 10^4', '-100 <= nums[i] <= 100', 'nums is sorted in non-decreasing order'],
    hints: ['Maintain a slow pointer `w` for the position of the next unique element.', 'Advance fast pointer `r` and copy `nums[r]` whenever it differs from `nums[w - 1]`.'],
    executionSpec: { methodName: 'removeDuplicates', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 1, 2]],
      [[0, 0, 1, 1, 1, 2, 2, 3, 3, 4]],
      [[1]],
      [[1, 1, 1, 1]],
      [[1, 2, 3, 4, 5]],
      [[-5, -5, -3, -1, -1, 0, 0, 2]],
      [[-100, 100]],
      [[2, 2]],
      [[1, 2, 2, 2, 3, 3]],
      [[0, 0, 0, 0, 1]],
      [[-10, -10, -9, -8, -8, -8, 0, 5, 5]]
    ],
    solve: (nums) => {
      let k = 1;
      for (let i = 1; i < nums.length; i++) if (nums[i] !== nums[k - 1]) nums[k++] = nums[i];
      return k;
    }
  },
  {
    sr: 8,
    description: 'Given an array of positive integers `arr`, return the second largest distinct element in the array. If no such element exists, return `-1`.',
    constraints: ['1 <= arr.length <= 10^5', '1 <= arr[i] <= 10^5'],
    hints: ['Track both `largest` and `secondLargest` initialized to `-1`.', 'Update only when encountering values strictly distinct from `largest`.'],
    executionSpec: { methodName: 'getSecondLargest', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[12, 35, 1, 10, 34, 1]],
      [[10, 5, 10]],
      [[10, 10, 10]],
      [[5]],
      [[1, 2]],
      [[2, 1]],
      [[100, 99, 98, 97]],
      [[5, 5, 4, 5]],
      [[7, 14, 21, 28, 35]],
      [[999, 1, 999, 998]],
      [[3, 3, 3, 2, 1]]
    ],
    solve: (arr) => {
      let first = -1, second = -1;
      for (const x of arr) {
        if (x > first) { second = first; first = x; }
        else if (x < first && x > second) second = x;
      }
      return second;
    }
  },
  {
    sr: 9,
    description: 'Reverse the given integer array `arr` in-place without allocating another array.',
    constraints: ['1 <= arr.length <= 10^5', '0 <= arr[i] <= 10^5'],
    hints: ['Use two pointers `left = 0` and `right = arr.length - 1`.', 'Swap elements while `left < right` and move inward.'],
    executionSpec: { methodName: 'reverseArray', params: [{ name: 'arr', type: 'int[]' }], returnType: 'void', mode: 'in_place' },
    inputs: [
      [[1, 4, 3, 2, 6, 5]],
      [[4, 5, 2]],
      [[1]],
      [[1, 2]],
      [[1, 2, 3, 4]],
      [[9, 9, 9]],
      [[0, 1, 0, 1, 0]],
      [[10, 20, 30, 40, 50, 60]],
      [[-5, 0, 5, 10]],
      [[100, 200, 300]],
      [[7, 6, 5, 4, 3, 2, 1]]
    ],
    solve: (arr) => { arr.reverse(); }
  },
  {
    sr: 10,
    description: 'Given an array `nums` containing `n` distinct numbers in the range `[0, n]`, return the only number in the range that is missing from the array.',
    constraints: ['n == nums.length', '1 <= n <= 10^4', '0 <= nums[i] <= n', 'All elements are unique'],
    hints: ['Expected sum is n*(n+1)/2, or XOR all indices 0..n with all values in nums.'],
    executionSpec: { methodName: 'missingNumber', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[3, 0, 1]],
      [[0, 1]],
      [[9, 6, 4, 2, 3, 5, 7, 0, 1]],
      [[0]],
      [[1]],
      [[1, 2, 3, 4]],
      [[0, 1, 2, 4]],
      [[2, 0]],
      [[4, 3, 2, 1]],
      [[0, 2, 3, 4, 5, 1]],
      [[5, 3, 1, 0, 2]]
    ],
    solve: (nums) => {
      const n = nums.length;
      return (n * (n + 1)) / 2 - nums.reduce((a, b) => a + b, 0);
    }
  },
  {
    sr: 11,
    description: 'Given an array `arr` consisting of only `0`s and `1`s, segregate all `0`s to the left side and all `1`s to the right side in-place.',
    constraints: ['1 <= arr.length <= 10^5', 'arr[i] is 0 or 1'],
    hints: ['Use two pointers at start and end, swapping misplaced `1` on the left with `0` on the right.'],
    executionSpec: { methodName: 'segregate0and1', params: [{ name: 'arr', type: 'int[]' }], returnType: 'void', mode: 'in_place' },
    inputs: [
      [[0, 0, 1, 1, 0]],
      [[1, 1, 1, 1]],
      [[0, 0, 0]],
      [[1, 0]],
      [[0, 1]],
      [[1, 0, 1, 0, 1, 0]],
      [[0]],
      [[1]],
      [[1, 1, 0, 0, 1, 0, 0]],
      [[0, 1, 0, 1, 0]],
      [[1, 1, 1, 0, 0, 0]]
    ],
    solve: (arr) => { arr.sort((a, b) => a - b); }
  },
  {
    sr: 12,
    description: 'Given a binary array `nums`, return the maximum number of consecutive `1`s in the array.',
    constraints: ['1 <= nums.length <= 10^5', 'nums[i] is either 0 or 1'],
    hints: ['Maintain a running streak `cur` that resets to 0 whenever a `0` is encountered.'],
    executionSpec: { methodName: 'findMaxConsecutiveOnes', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 1, 0, 1, 1, 1]],
      [[1, 0, 1, 1, 0, 1]],
      [[0]],
      [[1]],
      [[0, 0, 0, 0]],
      [[1, 1, 1, 1, 1]],
      [[1, 0, 0, 1, 1]],
      [[0, 1, 1, 1, 0]],
      [[1, 1, 0, 1, 1, 0, 1]],
      [[0, 0, 1]],
      [[1, 1, 1, 0, 1, 1, 1, 1]]
    ],
    solve: (nums) => {
      let cur = 0, best = 0;
      for (const x of nums) { cur = x === 1 ? cur + 1 : 0; best = Math.max(best, cur); }
      return best;
    }
  },
  {
    sr: 13,
    description: 'Given an array `arr` of positive integers, return `true` if every element in the array is a palindromic number, otherwise return `false`.',
    constraints: ['1 <= arr.length <= 10^4', '1 <= arr[i] <= 10^6'],
    hints: ['Check whether each number equals its digit-reversed value.'],
    executionSpec: { methodName: 'isPalinArray', params: [{ name: 'arr', type: 'int[]' }], returnType: 'bool' },
    inputs: [
      [[111, 222, 333, 444, 555]],
      [[121, 131, 20]],
      [[1]],
      [[12321, 4554, 7]],
      [[10]],
      [[99, 101, 202, 303]],
      [[12, 21]],
      [[1001, 2002, 3003]],
      [[5, 6, 7, 8, 9]],
      [[123, 321, 11]],
      [[44, 55, 66, 78]]
    ],
    solve: (arr) => arr.every((x) => { const s = String(x); return s === s.split('').reverse().join(''); })
  },
  {
    sr: 14,
    description: 'Given an integer array `nums`, move all `0`s to the end of it in-place while maintaining the relative order of the non-zero elements.',
    constraints: ['1 <= nums.length <= 10^4', '-2^31 <= nums[i] <= 2^31 - 1'],
    hints: ['Compact all non-zero elements to the front using a write index `w`, then fill remaining positions with `0`.'],
    executionSpec: { methodName: 'moveZeroes', params: [{ name: 'nums', type: 'int[]' }], returnType: 'void', mode: 'in_place' },
    inputs: [
      [[0, 1, 0, 3, 12]],
      [[0]],
      [[1]],
      [[0, 0, 1]],
      [[1, 2, 3]],
      [[0, 0, 0]],
      [[4, 2, 4, 0, 0, 3, 0, 5, 1, 0]],
      [[-1, 0, -2, 0, 3]],
      [[0, 5]],
      [[5, 0]],
      [[2, 1, 0, 0, 0, 9]]
    ],
    solve: (nums) => {
      let w = 0;
      for (const x of nums) if (x !== 0) nums[w++] = x;
      while (w < nums.length) nums[w++] = 0;
    }
  },
  {
    sr: 15,
    description: 'Given an array `nums` with objects colored red, white, or blue encoded as `0`, `1`, and `2`, sort them in-place so objects of the same color are adjacent in the order `0`, `1`, `2`. Solve in O(n) time and O(1) space.',
    constraints: ['1 <= nums.length <= 300', 'nums[i] is 0, 1, or 2'],
    hints: ['Dutch National Flag algorithm maintains 3 pointers: `low`, `mid`, and `high`.'],
    executionSpec: { methodName: 'sortColors', params: [{ name: 'nums', type: 'int[]' }], returnType: 'void', mode: 'in_place' },
    inputs: [
      [[2, 0, 2, 1, 1, 0]],
      [[2, 0, 1]],
      [[0]],
      [[1]],
      [[2]],
      [[0, 0, 0]],
      [[2, 2, 1, 1, 0, 0]],
      [[1, 2, 0, 1, 2, 0]],
      [[0, 1, 2]],
      [[2, 1, 0]],
      [[1, 0, 2, 2, 1, 0, 1]]
    ],
    solve: (nums) => {
      let l = 0, m = 0, h = nums.length - 1;
      while (m <= h) {
        if (nums[m] === 0) { [nums[l], nums[m]] = [nums[m], nums[l]]; l++; m++; }
        else if (nums[m] === 1) m++;
        else { [nums[m], nums[h]] = [nums[h], nums[m]]; h--; }
      }
    }
  },
  {
    sr: 16,
    description: 'Given an array `arr` of integers, find the first **0-based** equilibrium index where the sum of elements strictly to its left equals the sum of elements strictly to its right. Return `-1` if no such index exists.',
    constraints: ['1 <= arr.length <= 10^5', '-10^4 <= arr[i] <= 10^4'],
    hints: ['Compute `totalSum`, then iterate index `i` maintaining `leftSum`. Right sum equals `totalSum - leftSum - arr[i]`.'],
    executionSpec: { methodName: 'findEquilibrium', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 2, 0, 3]],
      [[1, 1, 1, 1]],
      [[-7, 1, 5, 2, -4, 3, 0]],
      [[42]],
      [[1, 7, 3, 6, 5, 6]],
      [[1, 2, 3]],
      [[2, 1, -1]],
      [[0, 0, 0, 0]],
      [[10, -10, 5]],
      [[3, 4, 8, -9, 20, 6]],
      [[1, 3, 5, 2, 2]]
    ],
    solve: (arr) => {
      const total = arr.reduce((a, b) => a + b, 0);
      let left = 0;
      for (let i = 0; i < arr.length; i++) {
        if (left === total - left - arr[i]) return i;
        left += arr[i];
      }
      return -1;
    }
  },
  {
    sr: 17,
    description: 'Given a signed 32-bit integer `x`, return `x` with its digits reversed. If reversing `x` causes the value to go outside the signed 32-bit integer range `[-2^31, 2^31 - 1]`, return `0`.',
    constraints: ['-2^31 <= x <= 2^31 - 1'],
    hints: ['Pop digits using modulo 10 (careful with negative numbers in C++/Java) and check 32-bit overflow before multiplying by 10.'],
    executionSpec: { methodName: 'reverse', params: [{ name: 'x', type: 'int' }], returnType: 'int' },
    inputs: [[123], [-123], [120], [0], [1534236469], [-2147483648], [1463847412], [-1463847412], [7], [-8], [1000000003]],
    solve: (x) => {
      const sign = x < 0 ? -1 : 1;
      let rev = Number(String(Math.abs(x)).split('').reverse().join('')) * sign;
      return rev < -2147483648 || rev > 2147483647 ? 0 : rev;
    }
  },
  {
    sr: 18,
    description: 'Given an integer array `arr`, return all leaders in `arr` from left to right. An element is a leader if it is greater than or equal to all elements to its right.',
    constraints: ['1 <= arr.length <= 10^5', '0 <= arr[i] <= 10^6'],
    hints: ['Scan from right to left while keeping track of `maxRight`. Any element >= `maxRight` is a leader.'],
    executionSpec: { methodName: 'leaders', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[16, 17, 4, 3, 5, 2]],
      [[10, 4, 2, 4, 1]],
      [[5, 10, 20, 40]],
      [[30, 10, 10, 5]],
      [[7]],
      [[1, 1, 1]],
      [[100, 90, 80, 70]],
      [[1, 2, 3, 4, 5]],
      [[61, 61, 17]],
      [[0, 0, 1]],
      [[50, 20, 30, 10, 15, 5]]
    ],
    solve: (arr) => {
      const out = [];
      let mx = -Infinity;
      for (let i = arr.length - 1; i >= 0; i--) {
        if (arr[i] >= mx) { out.push(arr[i]); mx = arr[i]; }
      }
      return out.reverse();
    }
  },
  {
    sr: 19,
    description: 'Given an array of `n` integers, modify elements in moves where each move increases one element by 1 so that the array becomes non-decreasing (`nums[i] >= nums[i-1]`). Return the minimum number of moves required (as a 64-bit integer).',
    constraints: ['1 <= nums.length <= 2 * 10^5', '1 <= nums[i] <= 10^9'],
    hints: ['Maintain `prev = nums[0]`. Whenever `nums[i] < prev`, you must increment `nums[i]` by `prev - nums[i]`.'],
    executionSpec: { methodName: 'minMovesIncreasing', params: [{ name: 'nums', type: 'int[]' }], returnType: 'long' },
    inputs: [
      [[3, 2, 5, 1, 7]],
      [[1, 1, 1, 1]],
      [[10]],
      [[5, 4, 3, 2, 1]],
      [[1, 2, 3, 4, 5]],
      [[1000000000, 1, 1]],
      [[2, 1]],
      [[4, 2, 5, 3]],
      [[1, 5, 2, 4, 3]],
      [[100, 10, 1]],
      [[6, 10, 4, 10, 2, 8]]
    ],
    solve: (nums) => {
      let moves = 0, mx = nums[0];
      for (let i = 1; i < nums.length; i++) {
        if (nums[i] < mx) moves += mx - nums[i];
        else mx = nums[i];
      }
      return moves;
    }
  },
  {
    sr: 20,
    description: 'Given a 0-indexed integer array `nums` of even length containing equal numbers of positive and negative integers, rearrange `nums` so that every consecutive pair has opposite signs, starting with a positive integer, while preserving the relative order of positives and negatives.',
    constraints: ['2 <= nums.length <= 2 * 10^5', 'nums.length is even', 'Equal count of positive and negative integers'],
    hints: ['Use two pointers `pos = 0` and `neg = 1` advancing by 2 as you place each element into a result array.'],
    executionSpec: { methodName: 'rearrangeArray', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[3, 1, -2, -5, 2, -4]],
      [[-1, 1]],
      [[1, -1]],
      [[28, -41, 22, -8, -37, 46, 35, -9, 18, -6, 19, -26]],
      [[-5, -2, 3, 4]],
      [[1, 2, 3, -1, -2, -3]],
      [[-10, -20, -30, 10, 20, 30]],
      [[5, -5, 6, -6]],
      [[-1, 2, -3, 4, -5, 6]],
      [[9, -1, -2, 8]],
      [[4, -4, -3, 3, 2, -2]]
    ],
    solve: (nums) => {
      const res = new Array(nums.length);
      let p = 0, n = 1;
      for (const x of nums) { if (x > 0) { res[p] = x; p += 2; } else { res[n] = x; n += 2; } }
      return res;
    }
  },
  {
    sr: 21,
    description: 'Given an array `arr`, cyclically rotate the array clockwise by one position in-place.',
    constraints: ['1 <= arr.length <= 10^5', '0 <= arr[i] <= 10^5'],
    hints: ['Save the last element `arr[n - 1]`, shift `arr[0..n-2]` right by 1, and place the saved value at `arr[0]`.'],
    executionSpec: { methodName: 'rotate', params: [{ name: 'arr', type: 'int[]' }], returnType: 'void', mode: 'in_place' },
    inputs: [
      [[1, 2, 3, 4, 5]],
      [[9, 8, 7, 6, 4, 2, 1, 3]],
      [[42]],
      [[1, 2]],
      [[0, 0, 1]],
      [[10, 20, 30]],
      [[-1, -2, -3, -4]],
      [[5, 5, 5, 5]],
      [[3, 1, 4, 1, 5]],
      [[11, 22, 33, 44]],
      [[7, 8]]
    ],
    solve: (arr) => {
      if (arr.length <= 1) return;
      const last = arr[arr.length - 1];
      for (let i = arr.length - 1; i > 0; i--) arr[i] = arr[i - 1];
      arr[0] = last;
    }
  },
  {
    sr: 22,
    description: 'Given an array `nums` of size `n`, return the majority element — the element that appears strictly more than `floor(n / 2)` times.',
    constraints: ['1 <= nums.length <= 5 * 10^4', 'Majority element always exists in the array'],
    hints: ['Boyer-Moore Voting Algorithm solves this in O(n) time and O(1) space.'],
    executionSpec: { methodName: 'majorityElement', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[3, 2, 3]],
      [[2, 2, 1, 1, 1, 2, 2]],
      [[1]],
      [[-1, -1, 2]],
      [[6, 5, 5]],
      [[8, 8, 7, 7, 7]],
      [[4, 4, 4, 4]],
      [[1, 2, 3, 2, 2]],
      [[10, 9, 10, 9, 10, 9, 10]],
      [[0, 0, 1]],
      [[99, 1, 2, 99, 99]]
    ],
    solve: (nums) => {
      let cand = 0, cnt = 0;
      for (const x of nums) {
        if (cnt === 0) cand = x;
        cnt += x === cand ? 1 : -1;
      }
      return cand;
    }
  },
  {
    sr: 23,
    description: 'Given an integer array `nums`, rotate the array to the right by `k` steps in-place (`k` is non-negative).',
    constraints: ['1 <= nums.length <= 10^5', '0 <= k <= 10^5'],
    hints: ['Reduce `k = k % n`, reverse the full array, reverse `[0, k - 1]`, and reverse `[k, n - 1]`.'],
    executionSpec: { methodName: 'rotate', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'void', mode: 'in_place' },
    inputs: [
      [[1, 2, 3, 4, 5, 6, 7], 3],
      [[-1, -100, 3, 99], 2],
      [[1], 0],
      [[1], 10],
      [[1, 2], 3],
      [[1, 2, 3, 4], 4],
      [[1, 2, 3, 4], 8],
      [[1, 2, 3, 4, 5], 1],
      [[10, 20, 30], 2],
      [[5, 6, 7, 8, 9], 7],
      [[0, 1, 2, 3, 4, 5], 0]
    ],
    solve: (nums, k) => {
      const n = nums.length;
      k %= n;
      const rev = (l, r) => { while (l < r) { [nums[l], nums[r]] = [nums[r], nums[l]]; l++; r--; } };
      rev(0, n - 1); rev(0, k - 1); rev(k, n - 1);
    }
  },
  {
    sr: 24,
    description: 'Given an integer array `nums`, reorder it in-place such that `nums[0] < nums[1] > nums[2] < nums[3] ...`. Place the smaller half reversed into even positions and larger half reversed into odd positions.',
    constraints: ['1 <= nums.length <= 5 * 10^4', 'Valid wiggle ordering is guaranteed to exist'],
    hints: ['Sort a copy ascending, then interleave `left = mid` downwards on even indices and `right = n - 1` downwards on odd indices.'],
    executionSpec: { methodName: 'wiggleSort', params: [{ name: 'nums', type: 'int[]' }], returnType: 'void', mode: 'in_place' },
    inputs: [
      [[1, 5, 1, 1, 6, 4]],
      [[1, 3, 2, 2, 3, 1]],
      [[1]],
      [[1, 2]],
      [[2, 1]],
      [[1, 2, 3, 4]],
      [[4, 5, 5, 6]],
      [[1, 1, 2, 1, 2, 2, 1]],
      [[5, 3, 1, 2, 6, 7, 8]],
      [[10, 1, 10, 2]],
      [[3, 5, 2, 1, 6, 4]]
    ],
    solve: (nums) => {
      const s = [...nums].sort((a, b) => a - b);
      const n = nums.length;
      let j = Math.floor((n - 1) / 2), k = n - 1;
      for (let i = 0; i < n; i++) nums[i] = i % 2 === 0 ? s[j--] : s[k--];
    }
  },
  {
    sr: 25,
    description: 'Given an integer array `nums` of size `n`, return all elements that appear strictly more than `floor(n / 3)` times.',
    constraints: ['1 <= nums.length <= 5 * 10^4', '-10^9 <= nums[i] <= 10^9'],
    hints: ['Extended Boyer-Moore Voting tracks at most 2 candidates and verifies their actual frequencies in a second pass.'],
    executionSpec: { methodName: 'majorityElement', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int[]', judgeMode: 'unordered_array' },
    inputs: [
      [[3, 2, 3]],
      [[1]],
      [[1, 2]],
      [[1, 1, 1, 3, 3, 2, 2, 2]],
      [[1, 2, 3]],
      [[0, 0, 0]],
      [[-1, -1, -1, 2, 2]],
      [[2, 2, 1, 3]],
      [[4, 4, 5, 5, 6]],
      [[1, 2, 1, 2, 1, 2]],
      [[7, 8, 9, 10]]
    ],
    solve: (nums) => {
      const m = new Map();
      for (const x of nums) m.set(x, (m.get(x) || 0) + 1);
      const thr = Math.floor(nums.length / 3);
      return [...m.entries()].filter(([, c]) => c > thr).map(([k]) => k).sort((a, b) => a - b);
    }
  },
  {
    sr: 26,
    description: 'Given an array `prices` where `prices[i]` is the price of a stock on day `i`, maximize your profit by choosing a single day to buy one stock and choosing a future day to sell it. Return the maximum profit (or `0` if none).',
    constraints: ['1 <= prices.length <= 10^5', '0 <= prices[i] <= 10^4'],
    hints: ['Track the minimum price seen so far while computing `price - minPrice` at each day.'],
    executionSpec: { methodName: 'maxProfit', params: [{ name: 'prices', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[7, 1, 5, 3, 6, 4]],
      [[7, 6, 4, 3, 1]],
      [[1]],
      [[1, 2]],
      [[2, 1]],
      [[3, 3, 5, 0, 0, 3, 1, 4]],
      [[2, 4, 1]],
      [[10, 2, 5, 1, 8]],
      [[1, 1, 1, 1]],
      [[0, 6, 3, 7]],
      [[9, 2, 4, 3, 8, 5]]
    ],
    solve: (prices) => {
      let mn = Infinity, best = 0;
      for (const p of prices) { mn = Math.min(mn, p); best = Math.max(best, p - mn); }
      return best;
    }
  },
  {
    sr: 27,
    description: 'Rearrange `nums` in-place into the lexicographically next greater permutation of numbers. If such arrangement is not possible, rearrange as the lowest possible order (sorted ascending).',
    constraints: ['1 <= nums.length <= 100', '0 <= nums[i] <= 100'],
    hints: ['Find the rightmost index `i` where `nums[i] < nums[i+1]`, swap `nums[i]` with the rightmost `nums[j] > nums[i]`, then reverse suffix `[i+1..]`.'],
    executionSpec: { methodName: 'nextPermutation', params: [{ name: 'nums', type: 'int[]' }], returnType: 'void', mode: 'in_place' },
    inputs: [
      [[1, 2, 3]],
      [[3, 2, 1]],
      [[1, 1, 5]],
      [[1]],
      [[1, 3, 2]],
      [[2, 3, 1]],
      [[1, 5, 8, 4, 7, 6, 5, 3, 1]],
      [[5, 4, 7, 5, 3, 2]],
      [[2, 2, 7, 5, 4, 3, 2, 2, 1]],
      [[1, 2]],
      [[4, 2, 0, 2, 3, 2, 0]]
    ],
    solve: (nums) => {
      let i = nums.length - 2;
      while (i >= 0 && nums[i] >= nums[i + 1]) i--;
      if (i >= 0) {
        let j = nums.length - 1;
        while (nums[j] <= nums[i]) j--;
        [nums[i], nums[j]] = [nums[j], nums[i]];
      }
      let l = i + 1, r = nums.length - 1;
      while (l < r) { [nums[l], nums[r]] = [nums[r], nums[l]]; l++; r--; }
    }
  },
  {
    sr: 28,
    description: 'Given an integer array `arr`, find the maximum value of `|arr[i] - arr[j]| + |i - j|` for `0 <= i, j < arr.length`.',
    constraints: ['1 <= arr.length <= 10^5', '-10^6 <= arr[i] <= 10^6'],
    hints: ['Expand the absolute values: `|arr[i] - arr[j]| + |i - j|` equals max of `(arr[i]+i)-(arr[j]+j)` and `(arr[i]-i)-(arr[j]-j)`.'],
    executionSpec: { methodName: 'maxValueOfExpression', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 2, 3, 1]],
      [[1, -1]],
      [[42]],
      [[-3, 1, -2, 4, 5]],
      [[1, 1, 1, 1]],
      [[10, 20, 30, 40]],
      [[40, 30, 20, 10]],
      [[0, -10, 5, -20, 15]],
      [[2, 2, 2]],
      [[5, -5, 5, -5]],
      [[-100, 0, 100]]
    ],
    solve: (arr) => {
      let mn1 = Infinity, mx1 = -Infinity, mn2 = Infinity, mx2 = -Infinity;
      for (let i = 0; i < arr.length; i++) {
        mn1 = Math.min(mn1, arr[i] + i); mx1 = Math.max(mx1, arr[i] + i);
        mn2 = Math.min(mn2, arr[i] - i); mx2 = Math.max(mx2, arr[i] - i);
      }
      return Math.max(mx1 - mn1, mx2 - mn2);
    }
  },
  {
    sr: 29,
    description: 'Given an unsorted integer array `nums`, return the smallest positive integer (`>= 1`) that is not present in `nums`. Solve in O(n) time and O(1) auxiliary space.',
    constraints: ['1 <= nums.length <= 10^5', '-2^31 <= nums[i] <= 2^31 - 1'],
    hints: ['Use cyclic sort to place every positive value `x` in `[1, n]` at index `x - 1`. First index `i` where `nums[i] != i + 1` gives answer `i + 1`.'],
    executionSpec: { methodName: 'firstMissingPositive', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 2, 0]],
      [[3, 4, -1, 1]],
      [[7, 8, 9, 11, 12]],
      [[1]],
      [[2]],
      [[1, 2, 3, 4, 5]],
      [[-5, -4, -3]],
      [[1, 1]],
      [[2, 1]],
      [[1, 2, 6, 3, 5, 4]],
      [[0, -1, 3, 1]]
    ],
    solve: (nums) => {
      const n = nums.length;
      for (let i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
          const t = nums[i] - 1;
          [nums[i], nums[t]] = [nums[t], nums[i]];
        }
      }
      for (let i = 0; i < n; i++) if (nums[i] !== i + 1) return i + 1;
      return n + 1;
    }
  },
  {
    sr: 30,
    description: 'Given a 2D integer matrix `grid`, return the sum of all elements in `grid`.',
    constraints: ['1 <= grid.length, grid[0].length <= 1000', '-10^4 <= grid[i][j] <= 10^4'],
    hints: ['Iterate rows and columns in a nested loop and accumulate values.'],
    executionSpec: { methodName: 'sumOfMatrix', params: [{ name: 'grid', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[1, 0, 1], [-8, 9, -2]]],
      [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]],
      [[[42]]],
      [[[-1, -2], [-3, -4]]],
      [[[0, 0], [0, 0]]],
      [[[1, -1, 1, -1]]],
      [[[5], [10], [15]]],
      [[[10, 20], [30, 40]]],
      [[[-5, 10], [-10, 5]]],
      [[[100, 200, 300]]],
      [[[3, 1, 4], [1, 5, 9]]]
    ],
    solve: (grid) => grid.reduce((s, r) => s + r.reduce((a, b) => a + b, 0), 0)
  },
  {
    sr: 31,
    description: 'Given an `N x N` binary matrix `A` where every row and every column is sorted in non-decreasing order (all `0`s before `1`s), count the total number of `0`s in `A`.',
    constraints: ['1 <= N <= 1000', 'A[i][j] is 0 or 1', 'Rows and columns are sorted non-decreasingly'],
    hints: ['Start from the bottom-left (or top-right) corner and step in O(N) time.'],
    executionSpec: { methodName: 'countZeros', params: [{ name: 'A', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[0, 0, 0], [0, 0, 1], [0, 1, 1]]],
      [[[1, 1], [1, 1]]],
      [[[0, 0], [0, 0]]],
      [[[0]]],
      [[[1]]],
      [[[0, 0, 1, 1], [0, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]]],
      [[[0, 1], [1, 1]]],
      [[[0, 0, 0, 0], [0, 0, 0, 1], [0, 0, 1, 1], [0, 1, 1, 1]]],
      [[[0, 1, 1], [0, 1, 1], [1, 1, 1]]],
      [[[0, 0, 1], [0, 0, 1], [0, 0, 1]]],
      [[[0, 0], [0, 1]]]
    ],
    solve: (A) => {
      const n = A.length;
      let r = 0, c = n - 1, cnt = 0;
      while (r < n && c >= 0) {
        if (A[r][c] === 0) { cnt += c + 1; r++; } else c--;
      }
      return cnt;
    }
  },
  {
    sr: 32,
    description: 'Given an `m x n` matrix `grid` which is sorted in non-increasing order both row-wise and column-wise, return the number of negative numbers in `grid`.',
    constraints: ['1 <= m, n <= 100', '-100 <= grid[i][j] <= 100'],
    hints: ['Start at the top-right cell; if negative, every element below in that column is also negative (`m - r`).'],
    executionSpec: { methodName: 'countNegatives', params: [{ name: 'grid', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[4, 3, 2, -1], [3, 2, 1, -1], [1, 1, -1, -2], [-1, -1, -2, -3]]],
      [[[3, 2], [1, 0]]],
      [[[-1]]],
      [[[5]]],
      [[[-1, -2], [-3, -4]]],
      [[[5, 1, 0], [-5, -5, -5]]],
      [[[3, -1, -3, -3, -3], [2, -2, -3, -3, -3], [1, -2, -3, -3, -3], [0, -3, -3, -3, -3]]],
      [[[0, 0], [0, -1]]],
      [[[10, 5, -1]]],
      [[[10], [5], [-2], [-4]]],
      [[[7, -3], [-2, -5]]]
    ],
    solve: (grid) => {
      const m = grid.length, n = grid[0].length;
      let r = 0, c = n - 1, ans = 0;
      while (r < m && c >= 0) {
        if (grid[r][c] < 0) { ans += m - r; c--; } else r++;
      }
      return ans;
    }
  },
  {
    sr: 33,
    description: 'Given a square matrix `mat`, return the sum of the matrix diagonals (include the center element only once if `n` is odd).',
    constraints: ['1 <= n <= 100', '1 <= mat[i][j] <= 100'],
    hints: ['Sum `mat[i][i] + mat[i][n - 1 - i]`, subtracting `mat[mid][mid]` if `n` is odd.'],
    executionSpec: { methodName: 'diagonalSum', params: [{ name: 'mat', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]],
      [[[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]]],
      [[[5]]],
      [[[7, 3, 1, 9], [3, 4, 6, 9], [6, 9, 6, 6], [9, 5, 8, 5]]],
      [[[1, 2], [3, 4]]],
      [[[0, 0, 0], [0, 9, 0], [0, 0, 0]]],
      [[[2, 0, 2], [0, 2, 0], [2, 0, 2]]],
      [[[10, 20], [30, 40]]],
      [[[1, 2, 3, 4, 5], [1, 2, 3, 4, 5], [1, 2, 3, 4, 5], [1, 2, 3, 4, 5], [1, 2, 3, 4, 5]]],
      [[[99]]],
      [[[4, 8], [6, 2]]]
    ],
    solve: (mat) => {
      const n = mat.length;
      let s = 0;
      for (let i = 0; i < n; i++) s += mat[i][i] + (i !== n - 1 - i ? mat[i][n - 1 - i] : 0);
      return s;
    }
  },
  {
    sr: 34,
    description: 'Given two `N x N` matrices `matrixA` and `matrixB`, return their element-wise sum matrix.',
    constraints: ['1 <= N <= 100', '-10^4 <= A[i][j], B[i][j] <= 10^4'],
    hints: ['Compute `C[i][j] = matrixA[i][j] + matrixB[i][j]` for all valid `(i, j)`.'],
    executionSpec: { methodName: 'addMatrices', params: [{ name: 'matrixA', type: 'int[][]' }, { name: 'matrixB', type: 'int[][]' }], returnType: 'int[][]' },
    inputs: [
      [[[1, 2], [3, 4]], [[4, 3], [2, 1]]],
      [[[1]], [[2]]],
      [[[0, 0], [0, 0]], [[5, -5], [3, -3]]],
      [[[-1, -2], [-3, -4]], [[1, 2], [3, 4]]],
      [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[9, 8, 7], [6, 5, 4], [3, 2, 1]]],
      [[[10, 20], [30, 40]], [[-10, -20], [-30, -40]]],
      [[[2, 2], [2, 2]], [[3, 3], [3, 3]]],
      [[[-5]], [[5]]],
      [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[1, 1, 1], [1, 1, 1], [1, 1, 1]]],
      [[[7, 8], [9, 10]], [[1, 1], [1, 1]]],
      [[[0]], [[0]]]
    ],
    solve: (a, b) => a.map((row, i) => row.map((v, j) => v + b[i][j]))
  },
  {
    sr: 35,
    description: 'Given two matrices `A` (size `m x k`) and `B` (size `k x n`), compute and return their matrix product `C = A * B` of size `m x n`.',
    constraints: ['1 <= m, k, n <= 100', 'A[0].length == B.length'],
    hints: ['Each cell `C[i][j]` equals `sum_{p=0..k-1} A[i][p] * B[p][j]`.'],
    executionSpec: { methodName: 'multiplyMatrices', params: [{ name: 'A', type: 'int[][]' }, { name: 'B', type: 'int[][]' }], returnType: 'int[][]' },
    inputs: [
      [[[1, 2], [3, 4]], [[1, 0], [0, 1]]],
      [[[1, 1, 1], [1, 1, 1], [1, 1, 1]], [[1, 1, 1], [1, 1, 1], [1, 1, 1]]],
      [[[2, 3]], [[4], [5]]],
      [[[4], [5]], [[2, 3]]],
      [[[1, 2, 3], [4, 5, 6]], [[7, 8], [9, 10], [11, 12]]],
      [[[0, 0], [0, 0]], [[5, 6], [7, 8]]],
      [[[-1, 2], [3, -4]], [[5, 6], [7, 8]]],
      [[[3]], [[7]]],
      [[[1, 0, 2], [-1, 3, 1]], [[3, 1], [2, 1], [1, 0]]],
      [[[2, 0], [0, 2]], [[1, 2], [3, 4]]],
      [[[1, -1], [-1, 1]], [[1, 1], [1, 1]]]
    ],
    solve: (A, B) => {
      const m = A.length, k = A[0].length, n = B[0].length;
      const C = Array.from({ length: m }, () => new Array(n).fill(0));
      for (let i = 0; i < m; i++)
        for (let p = 0; p < k; p++)
          for (let j = 0; j < n; j++) C[i][j] += A[i][p] * B[p][j];
      return C;
    }
  },
  {
    sr: 36,
    description: 'Given a 2D integer array `matrix`, return the transpose of `matrix` (flipped over its main diagonal, switching row and column indices).',
    constraints: ['1 <= m, n <= 1000', '-10^9 <= matrix[i][j] <= 10^9'],
    hints: ['Allocate an `n x m` matrix where `res[j][i] = matrix[i][j]`.'],
    executionSpec: { methodName: 'transpose', params: [{ name: 'matrix', type: 'int[][]' }], returnType: 'int[][]' },
    inputs: [
      [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]],
      [[[1, 2, 3], [4, 5, 6]]],
      [[[1]]],
      [[[1, 2, 3, 4]]],
      [[[1], [2], [3], [4]]],
      [[[-1, 0], [2, -3]]],
      [[[10, 20], [30, 40]]],
      [[[5, 6, 7], [8, 9, 10]]],
      [[[0, 0], [0, 0]]],
      [[[1, 2], [3, 4], [5, 6]]],
      [[[9, 8], [7, 6]]]
    ],
    solve: (matrix) => matrix[0].map((_, j) => matrix.map((row) => row[j]))
  },
  {
    sr: 37,
    description: 'Given an `m x n` `matrix`, return all elements of the matrix in clockwise spiral order.',
    constraints: ['1 <= m, n <= 10', '-100 <= matrix[i][j] <= 100'],
    hints: ['Maintain four boundaries `top`, `bottom`, `left`, `right` and shrink each boundary after traversing its edge.'],
    executionSpec: { methodName: 'spiralOrder', params: [{ name: 'matrix', type: 'int[][]' }], returnType: 'int[]' },
    inputs: [
      [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]],
      [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]],
      [[[7]]],
      [[[1, 2, 3, 4]]],
      [[[1], [2], [3], [4]]],
      [[[1, 2], [3, 4]]],
      [[[1, 2], [3, 4], [5, 6]]],
      [[[1, 2, 3], [4, 5, 6]]],
      [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]],
      [[[-1, -2, -3], [-4, -5, -6]]],
      [[[2, 5, 8], [4, 0, -1]]]
    ],
    solve: (matrix) => {
      const res = [];
      let top = 0, bot = matrix.length - 1, l = 0, r = matrix[0].length - 1;
      while (top <= bot && l <= r) {
        for (let c = l; c <= r; c++) res.push(matrix[top][c]);
        top++;
        for (let i = top; i <= bot; i++) res.push(matrix[i][r]);
        r--;
        if (top <= bot) { for (let c = r; c >= l; c--) res.push(matrix[bot][c]); bot--; }
        if (l <= r) { for (let i = bot; i >= top; i--) res.push(matrix[i][l]); l++; }
      }
      return res;
    }
  },
  {
    sr: 38,
    description: 'Given a 2D square matrix `mat` of size `n x n`, return all elements in anti-diagonal zig-zag order: diagonal 0 upward, diagonal 1 downward, alternating direction on each diagonal.',
    constraints: ['1 <= n <= 100', '-10^4 <= mat[i][j] <= 10^4'],
    hints: ['Group elements by diagonal `i + j = d`. Reverse elements on even diagonals (when scanning top-right to bottom-left) so every other diagonal alternates cleanly.'],
    executionSpec: { methodName: 'zigZagMatrix', params: [{ name: 'mat', type: 'int[][]' }], returnType: 'int[]' },
    inputs: [
      [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]],
      [[[1, 2], [3, 4]]],
      [[[5]]],
      [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]],
      [[[10, 20], [30, 40]]],
      [[[0, 1, 0], [1, 0, 1], [0, 1, 0]]],
      [[[-1, -2], [-3, -4]]],
      [[[7, 8, 9], [6, 5, 4], [3, 2, 1]]],
      [[[2, 4, 6], [8, 10, 12], [14, 16, 18]]],
      [[[1, 0], [0, 1]]],
      [[[99]]]
    ],
    solve: (mat) => {
      const m = mat.length, n = mat[0].length, res = [];
      for (let d = 0; d < m + n - 1; d++) {
        const tmp = [];
        let r = d < n ? 0 : d - n + 1;
        let c = d < n ? d : n - 1;
        while (r < m && c >= 0) tmp.push(mat[r++][c--]);
        if (d % 2 === 0) tmp.reverse();
        res.push(...tmp);
      }
      return res;
    }
  },
  {
    sr: 39,
    description: 'Given an `n x n` 2D `matrix` representing an image, rotate the image by 90 degrees clockwise in-place.',
    constraints: ['1 <= n <= 20', '-1000 <= matrix[i][j] <= 1000'],
    hints: ['Transpose the matrix in-place across its main diagonal, then reverse every row.'],
    executionSpec: { methodName: 'rotate', params: [{ name: 'matrix', type: 'int[][]' }], returnType: 'void', mode: 'in_place' },
    inputs: [
      [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]],
      [[[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]]],
      [[[1]]],
      [[[1, 2], [3, 4]]],
      [[[1, 0], [0, 1]]],
      [[[-1, -2], [-3, -4]]],
      [[[0, 1, 2], [3, 4, 5], [6, 7, 8]]],
      [[[9, 8], [7, 6]]],
      [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]],
      [[[5, 5], [5, 5]]],
      [[[10, 20, 30], [40, 50, 60], [70, 80, 90]]]
    ],
    solve: (matrix) => {
      const n = matrix.length;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
      for (let i = 0; i < n; i++) matrix[i].reverse();
    }
  },
  {
    sr: 40,
    description: 'Given two `n x n` binary matrices `mat` and `target`, return `true` if it is possible to make `mat` equal to `target` by rotating `mat` in 90-degree increments (0, 90, 180, or 270 degrees).',
    constraints: ['1 <= n <= 10', 'mat[i][j], target[i][j] are 0 or 1'],
    hints: ['Check equality across all 4 rotations: direct match, 90° clockwise, 180°, and 270° clockwise.'],
    executionSpec: { methodName: 'findRotation', params: [{ name: 'mat', type: 'int[][]' }, { name: 'target', type: 'int[][]' }], returnType: 'bool' },
    inputs: [
      [[[0, 1], [1, 0]], [[1, 0], [0, 1]]],
      [[[0, 1], [1, 1]], [[1, 0], [0, 1]]],
      [[[0, 0, 0], [0, 1, 0], [1, 1, 1]], [[1, 1, 1], [0, 1, 0], [0, 0, 0]]],
      [[[1]], [[1]]],
      [[[1]], [[0]]],
      [[[1, 0], [0, 0]], [[0, 0], [0, 1]]],
      [[[1, 1], [0, 0]], [[0, 0], [1, 1]]],
      [[[1, 0], [1, 1]], [[1, 1], [0, 1]]],
      [[[0, 1], [0, 0]], [[0, 0], [0, 1]]],
      [[[1, 1, 0], [1, 0, 0], [0, 0, 0]], [[0, 1, 1], [0, 0, 1], [0, 0, 0]]],
      [[[0, 0], [1, 1]], [[1, 0], [1, 0]]]
    ],
    solve: (mat, target) => {
      const n = mat.length;
      const eq = (m) => m.every((row, i) => row.every((v, j) => v === target[i][j]));
      let cur = mat.map((r) => [...r]);
      for (let k = 0; k < 4; k++) {
        if (eq(cur)) return true;
        cur = cur[0].map((_, j) => cur.map((r) => r[j]).reverse());
      }
      return false;
    }
  },
  {
    sr: 41,
    description: 'Given an `m x n` integer `matrix`, if an element is `0`, set its entire row and column to `0` in-place.',
    constraints: ['1 <= m, n <= 200', '-2^31 <= matrix[i][j] <= 2^31 - 1'],
    hints: ['Use the first row and first column as O(1) space markers after recording whether row 0 or column 0 originally contained any 0.'],
    executionSpec: { methodName: 'setZeroes', params: [{ name: 'matrix', type: 'int[][]' }], returnType: 'void', mode: 'in_place' },
    inputs: [
      [[[1, 1, 1], [1, 0, 1], [1, 1, 1]]],
      [[[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]],
      [[[1]]],
      [[[0]]],
      [[[1, 0]]],
      [[[1], [0], [1]]],
      [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]],
      [[[0, 0], [0, 0]]],
      [[[1, 2], [3, 0]]],
      [[[-1, 2, 3], [4, 0, 6], [0, 8, 9]]],
      [[[5, 6, 0, 8], [1, 2, 3, 4]]]
    ],
    solve: (matrix) => {
      const m = matrix.length, n = matrix[0].length;
      const rows = new Set(), cols = new Set();
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (matrix[i][j] === 0) { rows.add(i); cols.add(j); }
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (rows.has(i) || cols.has(j)) matrix[i][j] = 0;
    }
  },
  {
    sr: 42,
    description: 'Given a positive integer `n`, determine whether it is an Armstrong (narcissistic) number — equal to the sum of its digits each raised to the power of the total number of digits in `n`.',
    constraints: ['1 <= n <= 10^9'],
    hints: ['Count the number of digits `k`, then sum `Math.pow(digit, k)` across all digits and compare with `n`.'],
    executionSpec: { methodName: 'armstrongNumber', params: [{ name: 'n', type: 'int' }], returnType: 'bool' },
    inputs: [[153], [372], [370], [371], [407], [1], [1634], [9474], [100], [999], [54748]],
    solve: (n) => {
      const digits = String(n).split('').map(Number);
      const k = digits.length;
      return digits.reduce((s, d) => s + d ** k, 0) === n;
    }
  },
  {
    sr: 43,
    description: 'Given a positive integer `n`, return all positive divisors of `n` in strictly ascending order.',
    constraints: ['1 <= n <= 10^6'],
    hints: ['Iterate `d` from `1` up to `sqrt(n)`. Whenever `n % d == 0`, add `d` and (if `d != n/d`) `n/d`.'],
    executionSpec: { methodName: 'printDivisors', params: [{ name: 'n', type: 'int' }], returnType: 'int[]' },
    inputs: [[20], [1], [2], [12], [36], [97], [100], [15], [49], [64], [120]],
    solve: (n) => {
      const small = [], large = [];
      for (let d = 1; d * d <= n; d++) {
        if (n % d === 0) { small.push(d); if (d * d !== n) large.push(n / d); }
      }
      return [...small, ...large.reverse()];
    }
  },
  {
    sr: 44,
    description: 'Given a non-negative integer `n`, return `true` if `n` is a prime number, otherwise return `false`.',
    constraints: ['0 <= n <= 10^9'],
    hints: ['Numbers `<= 1` are not prime. Check divisibility from `2` up to `sqrt(n)`.'],
    executionSpec: { methodName: 'isPrime', params: [{ name: 'n', type: 'int' }], returnType: 'bool' },
    inputs: [[5], [25], [1], [0], [2], [3], [4], [97], [100], [7919], [1000000]],
    solve: (n) => {
      if (n < 2) return false;
      for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
      return true;
    }
  },
  {
    sr: 45,
    description: 'Given two positive integers `a` and `b`, find their Greatest Common Divisor (GCD / HCF).',
    constraints: ['1 <= a, b <= 10^9'],
    hints: ['Use Euclid\'s algorithm: `gcd(a, b) = b == 0 ? a : gcd(b, a % b)`.'],
    executionSpec: { methodName: 'gcd', params: [{ name: 'a', type: 'int' }, { name: 'b', type: 'int' }], returnType: 'int' },
    inputs: [[20, 28], [60, 36], [1, 1], [17, 19], [100, 10], [12, 12], [48, 18], [81, 27], [1000000000, 500000000], [54, 24], [13, 169]],
    solve: (a, b) => { while (b !== 0) { [a, b] = [b, a % b]; } return a; }
  },
  {
    sr: 46,
    description: 'Given a positive integer `N` (`>= 2`), return its prime factorization as a sorted list of prime factors in non-decreasing order (including repeated prime factors).',
    constraints: ['2 <= N <= 10^7'],
    hints: ['Trial-divide out `2`, then odd numbers up to `sqrt(N)`. If remaining `N > 1`, append it as well.'],
    executionSpec: { methodName: 'primeFactors', params: [{ name: 'N', type: 'int' }], returnType: 'int[]' },
    inputs: [[12], [100], [17], [2], [30], [64], [315], [997], [84], [210], [1024]],
    solve: (n) => {
      const f = [];
      for (let d = 2; d * d <= n; d++) { while (n % d === 0) { f.push(d); n /= d; } }
      if (n > 1) f.push(n);
      return f;
    }
  },
  {
    sr: 47,
    description: 'Given two integers `L` and `R`, count the number of prime numbers in the closed range `[L, R]`.',
    constraints: ['1 <= L <= R <= 2 * 10^5'],
    hints: ['Run Sieve of Eratosthenes up to `R` and count marked primes between `L` and `R`.'],
    executionSpec: { methodName: 'countPrimes', params: [{ name: 'L', type: 'int' }, { name: 'R', type: 'int' }], returnType: 'int' },
    inputs: [[1, 10], [5, 10], [1, 1], [2, 2], [10, 20], [1, 100], [50, 60], [14, 16], [1, 30], [100, 150], [2, 50]],
    solve: (L, R) => {
      const p = new Uint8Array(R + 1).fill(1);
      p[0] = p[1] = 0;
      for (let i = 2; i * i <= R; i++) if (p[i]) for (let j = i * i; j <= R; j += i) p[j] = 0;
      let c = 0;
      for (let i = Math.max(2, L); i <= R; i++) c += p[i];
      return c;
    }
  },
  {
    sr: 48,
    description: 'Given a string `s` consisting of lowercase English letters, find the maximum occurring character in `s`. If more than one character has the maximum frequency, return the lexicographically smallest one.',
    constraints: ['1 <= s.length <= 10^4', 's contains lowercase English letters only'],
    hints: ["Count occurrences using a 26-element array and scan 'a' through 'z' updating strictly when freq > best."],
    executionSpec: { methodName: 'getMaxOccuringChar', params: [{ name: 's', type: 'string' }], returnType: 'char' },
    inputs: [['testsample'], ['output'], ['a'], ['zzzz'], ['baab'], ['leetcode'], ['programming'], ['abacaba'], ['xyzzxy'], ['abcde'], ['mississippi']],
    solve: (s) => {
      const cnt = new Array(26).fill(0);
      for (const ch of s) cnt[ch.charCodeAt(0) - 97]++;
      let best = 0;
      for (let i = 1; i < 26; i++) if (cnt[i] > cnt[best]) best = i;
      return String.fromCharCode(97 + best);
    }
  },
  {
    sr: 49,
    description: 'Given a string `s`, remove all space characters (`\' \'`) from it and return the resulting string.',
    constraints: ['1 <= s.length <= 10^5'],
    hints: ['Build a new string skipping every `\' \'` character in O(n) time.'],
    executionSpec: { methodName: 'modify', params: [{ name: 's', type: 'string' }], returnType: 'string' },
    inputs: [['geeks  for geeks'], ['    g f g'], ['hello'], ['   '], ['a b c d e'], ['one  two   three'], [' noleading'], ['notrailing '], ['x'], ['keep_underscores and spaces'], ['a   b']],
    solve: (s) => s.replace(/ /g, '')
  },
  {
    sr: 50,
    description: 'Given a string `S` containing lowercase words separated by single spaces, return a string formed by taking the first letter of every word.',
    constraints: ['1 <= S.length <= 10^5', 'Words consist of lowercase English letters separated by single spaces'],
    hints: ['Add `S[0]` (if not space), then any character immediately preceded by a space.'],
    executionSpec: { methodName: 'firstAlphabet', params: [{ name: 'S', type: 'string' }], returnType: 'string' },
    inputs: [['geeks for geeks'], ['bad is good'], ['a'], ['hello world'], ['prepare for coding round'], ['the quick brown fox'], ['one'], ['alpha beta gamma'], ['x y z'], ['take u forward'], ['  leading and   multiple spaces']],
    solve: (S) => S.trim().split(/\s+/).filter(Boolean).map((w) => w[0]).join('')
  },
  {
    sr: 51,
    description: 'Given a string `S`, remove consecutive duplicate characters so no two adjacent characters in the result are the same.',
    constraints: ['1 <= S.length <= 10^5'],
    hints: ['Append `S[i]` to the result only if it differs from the last appended character.'],
    executionSpec: { methodName: 'removeConsecutiveCharacter', params: [{ name: 'S', type: 'string' }], returnType: 'string' },
    inputs: [['aabb'], ['aabaa'], ['a'], ['aaaaa'], ['abcde'], ['abccba'], ['mississippi'], ['xxyyzzxx'], ['abbaca'], ['aaabbbccc'], ['z']],
    solve: (S) => {
      let out = '';
      for (const c of S) if (!out || out[out.length - 1] !== c) out += c;
      return out;
    }
  },
  {
    sr: 52,
    description: 'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Return `true` if `s` is a palindrome.',
    constraints: ['1 <= s.length <= 2 * 10^5', 's consists of printable ASCII characters'],
    hints: ['Use two pointers skipping non-alphanumeric characters and compare case-insensitively.'],
    executionSpec: { methodName: 'isPalindrome', params: [{ name: 's', type: 'string' }], returnType: 'bool' },
    inputs: [
      ['A man, a plan, a canal: Panama'],
      ['race a car'],
      [' '],
      ['0P'],
      ['a.'],
      ['ab_a'],
      ['Madam'],
      ['12321'],
      ['No lemon, no melon!'],
      ['hello'],
      ['.,!']
    ],
    solve: (s) => {
      const c = s.toLowerCase().replace(/[^a-z0-9]/g, '');
      return c === c.split('').reverse().join('');
    }
  },
  {
    sr: 53,
    description: 'Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.',
    constraints: ['1 <= s.length, t.length <= 5 * 10^4', 's and t consist of lowercase English letters'],
    hints: ['Use a frequency array of size 26, incrementing for `s` and decrementing for `t`.'],
    executionSpec: { methodName: 'isAnagram', params: [{ name: 's', type: 'string' }, { name: 't', type: 'string' }], returnType: 'bool' },
    inputs: [
      ['anagram', 'nagaram'],
      ['rat', 'car'],
      ['a', 'a'],
      ['a', 'b'],
      ['ab', 'a'],
      ['listen', 'silent'],
      ['aacc', 'ccac'],
      ['triangle', 'integral'],
      ['evil', 'vile'],
      ['hello', 'world'],
      ['dormitory', 'dirtyroom']
    ],
    solve: (s, t) => s.length === t.length && s.split('').sort().join('') === t.split('').sort().join('')
  },
  {
    sr: 54,
    description: 'Given two strings `s` and `t`, determine if they are isomorphic — characters in `s` can be replaced with a one-to-one mapping to form `t` while preserving order.',
    constraints: ['1 <= s.length <= 5 * 10^4', 't.length == s.length'],
    hints: ['Verify bijection using two maps (`s -> t` and `t -> s`).'],
    executionSpec: { methodName: 'isIsomorphic', params: [{ name: 's', type: 'string' }, { name: 't', type: 'string' }], returnType: 'bool' },
    inputs: [
      ['egg', 'add'],
      ['foo', 'bar'],
      ['paper', 'title'],
      ['badc', 'baba'],
      ['a', 'b'],
      ['abab', 'baba'],
      ['abca', 'zbxz'],
      ['abca', 'zbxw'],
      ['13', '42'],
      ['bbbaaaba', 'aaabbbba'],
      ['xyz', 'xyz']
    ],
    solve: (s, t) => {
      if (s.length !== t.length) return false;
      const m1 = new Map(), m2 = new Map();
      for (let i = 0; i < s.length; i++) {
        if ((m1.has(s[i]) && m1.get(s[i]) !== t[i]) || (m2.has(t[i]) && m2.get(t[i]) !== s[i])) return false;
        m1.set(s[i], t[i]); m2.set(t[i], s[i]);
      }
      return true;
    }
  },
  {
    sr: 55,
    description: 'A fancy string is a string where no three consecutive characters are equal. Given string `s`, delete the minimum possible number of characters to make it fancy and return the final string.',
    constraints: ['1 <= s.length <= 10^5', 's consists only of lowercase English letters'],
    hints: ['Append `s[i]` only if the last two characters in your answer are not both equal to `s[i]`.'],
    executionSpec: { methodName: 'makeFancyString', params: [{ name: 's', type: 'string' }], returnType: 'string' },
    inputs: [['leeetcode'], ['aaabaaaa'], ['aab'], ['aaa'], ['a'], ['aaaaa'], ['abbbccdddeee'], ['xyzz'], ['aaabbb'], ['cccaaa'], ['abcdef']],
    solve: (s) => {
      let out = '';
      for (const c of s) {
        const n = out.length;
        if (n >= 2 && out[n - 1] === c && out[n - 2] === c) continue;
        out += c;
      }
      return out;
    }
  },
  {
    sr: 56,
    description: 'Given an input string `s`, reverse the order of the words. Collapse multiple spaces and remove leading/trailing spaces so words are separated by a single space.',
    constraints: ['1 <= s.length <= 10^4', 's contains English letters, digits, and spaces', 'There is at least one word in s'],
    hints: ['Trim outer spaces, split on one or more spaces, reverse the word list, and join by a single space.'],
    executionSpec: { methodName: 'reverseWords', params: [{ name: 's', type: 'string' }], returnType: 'string' },
    inputs: [
      ['the sky is blue'],
      ['  hello world  '],
      ['a good   example'],
      ['word'],
      ['  a  '],
      ['one two three four'],
      ['coding   round 2026'],
      ['prep ai   platform'],
      ['x y'],
      ['   alpha   beta   gamma   '],
      ['1 2 3']
    ],
    solve: (s) => s.trim().split(/\s+/).reverse().join(' ')
  },
  {
    sr: 57,
    description: 'Implement `myAtoi(s)` which converts a string to a 32-bit signed integer: skip leading spaces, read optional `+`/`-` sign, parse consecutive digits, and clamp out-of-range values to `[-2^31, 2^31 - 1]`.',
    constraints: ['0 <= s.length <= 200'],
    hints: ['Parse carefully step-by-step and check 32-bit bounds before multiplying `res * 10 + digit`.'],
    executionSpec: { methodName: 'myAtoi', params: [{ name: 's', type: 'string' }], returnType: 'int' },
    inputs: [
      ['42'],
      ['   -042'],
      ['1337c0d3'],
      ['0-1'],
      ['words and 987'],
      [''],
      ['-91283472332'],
      ['91283472332'],
      ['+1'],
      ['+-12'],
      ['   +0 123']
    ],
    solve: (s) => {
      let i = 0;
      while (i < s.length && s[i] === ' ') i++;
      let sign = 1;
      if (s[i] === '-' || s[i] === '+') { sign = s[i] === '-' ? -1 : 1; i++; }
      let num = 0;
      while (i < s.length && s[i] >= '0' && s[i] <= '9') {
        num = num * 10 + (s.charCodeAt(i) - 48);
        if (sign * num >= 2147483647) return 2147483647;
        if (sign * num <= -2147483648) return -2147483648;
        i++;
      }
      return sign * num;
    }
  },
  {
    sr: 58,
    description: 'Given a valid Roman numeral string `s` (containing `I, V, X, L, C, D, M`), convert it to an integer.',
    constraints: ['1 <= s.length <= 15', '1 <= value <= 3999'],
    hints: ['If the current symbol is smaller than the next symbol, subtract its value; otherwise add it.'],
    executionSpec: { methodName: 'romanToInt', params: [{ name: 's', type: 'string' }], returnType: 'int' },
    inputs: [['III'], ['LVIII'], ['MCMXCIV'], ['IV'], ['IX'], ['XL'], ['XC'], ['CD'], ['CM'], ['MMMCMXCIX'], ['DCXXI']],
    solve: (s) => {
      const v = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
      let ans = 0;
      for (let i = 0; i < s.length; i++) ans += v[s[i]] < (v[s[i + 1]] || 0) ? -v[s[i]] : v[s[i]];
      return ans;
    }
  },
  {
    sr: 59,
    description: 'Given two strings `s` and `goal`, return `true` if `s` can become `goal` after some number of cyclic left shifts on `s`.',
    constraints: ['1 <= s.length, goal.length <= 100', 's and goal consist of lowercase English letters'],
    hints: ['`goal` is a rotation of `s` iff `s.length == goal.length` and `goal` is a substring of `s + s`.'],
    executionSpec: { methodName: 'rotateString', params: [{ name: 's', type: 'string' }, { name: 'goal', type: 'string' }], returnType: 'bool' },
    inputs: [
      ['abcde', 'cdeab'],
      ['abcde', 'abced'],
      ['a', 'a'],
      ['a', 'b'],
      ['aa', 'a'],
      ['bbbacddceeb', 'ceebbbbacdd'],
      ['waterbottle', 'erbottlewat'],
      ['xyz', 'xyz'],
      ['abcd', 'dabc'],
      ['abc', 'acb'],
      ['rotation', 'tionrota']
    ],
    solve: (s, goal) => s.length === goal.length && (s + s).includes(goal)
  },
  {
    sr: 60,
    description: 'Write a function to find the longest common prefix string amongst an array of strings `strs`. If there is no common prefix, return an empty string `""`.',
    constraints: ['1 <= strs.length <= 200', '0 <= strs[i].length <= 200'],
    hints: ['Compare characters column by column across all strings until a mismatch or end of any string.'],
    executionSpec: { methodName: 'longestCommonPrefix', params: [{ name: 'strs', type: 'string[]' }], returnType: 'string' },
    inputs: [
      [['flower', 'flow', 'flight']],
      [['dog', 'racecar', 'car']],
      [['alone']],
      [['', 'abc']],
      [['ab', 'a']],
      [['prefix', 'prepare', 'predict']],
      [['same', 'same', 'same']],
      [['cir', 'car']],
      [['a', 'b']],
      [['interview', 'interact', 'internal']],
      [['abc', 'ab', 'a']]
    ],
    solve: (strs) => {
      let p = strs[0];
      for (let i = 1; i < strs.length; i++) {
        while (!strs[i].startsWith(p)) p = p.slice(0, -1);
      }
      return p;
    }
  },
  {
    sr: 61,
    description: 'Given a string `s`, return the longest palindromic substring in `s`.',
    constraints: ['1 <= s.length <= 1000', 's consists only of digits and English letters'],
    hints: ['Expand around all `2n - 1` centers (each character and each gap between characters) in O(n^2) time and O(1) space.'],
    executionSpec: { methodName: 'longestPalindrome', params: [{ name: 's', type: 'string' }], returnType: 'string' },
    inputs: [
      ['ababd'],
      ['cbbd'],
      ['a'],
      ['racecar'],
      ['abb'],
      ['bananas'],
      ['forgeeksskeegfor'],
      ['xabax'],
      ['cccc'],
      ['abcddcbaxyz'],
      ['12321']
    ],
    solve: (s) => {
      let start = 0, bestLen = 1;
      const expand = (l, r) => {
        while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }
        if (r - l - 1 > bestLen) { bestLen = r - l - 1; start = l + 1; }
      };
      for (let i = 0; i < s.length; i++) { expand(i, i); expand(i, i + 1); }
      return s.slice(start, start + bestLen);
    }
  },
  {
    sr: 62,
    description: 'Given two non-negative or signed numeric strings `s1` and `s2` that may be very large and include leading zeros, multiply them and return the result as a string without leading zeros.',
    constraints: ['1 <= s1.length, s2.length <= 200', 'Strings contain digits and optional leading `-` sign'],
    hints: ['Track final sign, multiply digit pairs at `i + j + 1`, carry properly, and strip leading zeros.'],
    executionSpec: { methodName: 'multiplyStrings', params: [{ name: 's1', type: 'string' }, { name: 's2', type: 'string' }], returnType: 'string' },
    inputs: [
      ['33', '2'],
      ['11', '23'],
      ['0', '4567'],
      ['-2', '3'],
      ['-12', '-12'],
      ['003', '004'],
      ['123', '456'],
      ['999', '999'],
      ['123456789', '987654321'],
      ['-0', '1234'],
      ['10000000000', '10000000000']
    ],
    solve: (s1, s2) => String(BigInt(s1) * BigInt(s2))
  },
  {
    sr: 63,
    description: 'Given a valid parentheses string `s`, return the maximum nesting depth of parentheses in `s`.',
    constraints: ['1 <= s.length <= 100', 's is a valid parentheses string'],
    hints: ['Increment depth on `\'(\'`, update maximum, and decrement on `\')\'`.'],
    executionSpec: { methodName: 'maxDepth', params: [{ name: 's', type: 'string' }], returnType: 'int' },
    inputs: [
      ['(1+(2*3)+((8)/4))+1'],
      ['(1)+((2))+(((3)))'],
      ['()(())((()()))'],
      ['1+2*3'],
      ['()'],
      ['((()))'],
      ['a(b(c(d(e)f)g)h)i'],
      ['()()()'],
      ['((a+b)*(c+d))'],
      ['0'],
      ['((((a))))']
    ],
    solve: (s) => {
      let cur = 0, mx = 0;
      for (const c of s) { if (c === '(') mx = Math.max(mx, ++cur); else if (c === ')') cur--; }
      return mx;
    }
  },
  {
    sr: 64,
    description: 'The beauty of a string is the difference in frequencies between its most frequent character and least frequent (present) character. Return the sum of beauty of all substrings of `s`.',
    constraints: ['1 <= s.length <= 500', 's consists only of lowercase English letters'],
    hints: ['For each starting index `i`, extend `j` incrementally maintaining character counts `[0..25]` and computing `maxFreq - minNonZeroFreq` in O(26).'],
    executionSpec: { methodName: 'beautySum', params: [{ name: 's', type: 'string' }], returnType: 'int' },
    inputs: [
      ['aabcb'],
      ['aabcbaa'],
      ['a'],
      ['abc'],
      ['aaaa'],
      ['aba'],
      ['zzzyx'],
      ['abba'],
      ['leetcode'],
      ['banana'],
      ['xyx']
    ],
    solve: (s) => {
      let ans = 0;
      for (let i = 0; i < s.length; i++) {
        const cnt = new Array(26).fill(0);
        for (let j = i; j < s.length; j++) {
          cnt[s.charCodeAt(j) - 97]++;
          let mx = 0, mn = Infinity;
          for (let k = 0; k < 26; k++) if (cnt[k] > 0) { mx = Math.max(mx, cnt[k]); mn = Math.min(mn, cnt[k]); }
          ans += mx - mn;
        }
      }
      return ans;
    }
  }
];
