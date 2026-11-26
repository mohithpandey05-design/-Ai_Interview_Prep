/**
 * Batch 6 (sr 265..308): Hashmaps, Heaps / Priority Queues, Prefix Sum
 * Each problem includes >= 11 verified test cases and a reference solver.
 */

module.exports = [
  {
    sr: 265,
    description: 'Given an integer array `nums`, return `true` if any value appears at least twice in the array, and `false` if every element is distinct.',
    constraints: ['1 <= nums.length <= 10^5', '-10^9 <= nums[i] <= 10^9'],
    hints: ['Insert elements into a hash set and return `true` as soon as an element already exists.'],
    executionSpec: { methodName: 'containsDuplicate', params: [{ name: 'nums', type: 'int[]' }], returnType: 'bool' },
    inputs: [
      [[1, 2, 3, 1]],
      [[1, 2, 3, 4]],
      [[1, 1, 1, 3, 3, 4, 3, 2, 4, 2]],
      [[0]],
      [[5, 5]],
      [[-1, -2, -3, -1]],
      [[10, 20, 30, 40, 50]],
      [[7, 8, 9, 7]],
      [[100, -100]],
      [[0, 0]],
      [[1, 2, 3, 4, 5, 6, 7, 8, 9]]
    ],
    solve: (nums) => new Set(nums).size !== nums.length
  },
  {
    sr: 266,
    description: 'Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.',
    constraints: ['1 <= s.length, t.length <= 5 * 10^4', 's and t consist of lowercase English letters'],
    hints: ['Count character frequencies in `s` using a hash map or 26-bucket array, then subtract frequencies for `t`.'],
    executionSpec: { methodName: 'isAnagram', params: [{ name: 's', type: 'string' }, { name: 't', type: 'string' }], returnType: 'bool' },
    inputs: [
      ['anagram', 'nagaram'],
      ['rat', 'car'],
      ['a', 'a'],
      ['a', 'ab'],
      ['listen', 'silent'],
      ['triangle', 'integral'],
      ['aacc', 'ccac'],
      ['hello', 'bello'],
      ['dormitory', 'dirtyroom'],
      ['zz', 'zz'],
      ['abc', 'cba']
    ],
    solve: (s, t) => {
      if (s.length !== t.length) return false;
      const cnt = {};
      for (const c of s) cnt[c] = (cnt[c] || 0) + 1;
      for (const c of t) {
        if (!cnt[c]) return false;
        cnt[c]--;
      }
      return true;
    }
  },
  {
    sr: 267,
    description: 'Given an array of integers `arr`, return `true` if the number of occurrences of each value in the array is unique, or `false` otherwise.',
    constraints: ['1 <= arr.length <= 1000', '-1000 <= arr[i] <= 1000'],
    hints: ['Build a frequency map of `arr`, then check if all frequency values form a set of the same size.'],
    executionSpec: { methodName: 'uniqueOccurrences', params: [{ name: 'arr', type: 'int[]' }], returnType: 'bool' },
    inputs: [
      [[1, 2, 2, 1, 1, 3]],
      [[1, 2]],
      [[-3, 0, 1, -3, 1, 1, 1, -3, 10, 0]],
      [[5]],
      [[1, 1, 2, 2]],
      [[1, 1, 1, 2, 2, 3]],
      [[0, 0, 0]],
      [[1, 2, 3]],
      [[4, 4, 5, 5, 5, 6]],
      [[-1, -1, -2, -2, -2]],
      [[7, 8, 8, 9, 9, 9]]
    ],
    solve: (arr) => {
      const m = new Map();
      for (const x of arr) m.set(x, (m.get(x) || 0) + 1);
      const freqs = [...m.values()];
      return new Set(freqs).size === freqs.length;
    }
  },
  {
    sr: 268,
    description: 'Given an integer array `arr`, return the number of distinct elements present in `arr`.',
    constraints: ['1 <= arr.length <= 10^5', '-10^9 <= arr[i] <= 10^9'],
    hints: ['Insert all elements into a hash set and return the size of the set.'],
    executionSpec: { methodName: 'countDistinct', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[10, 20, 20, 10, 30, 10]],
      [[1, 1, 1, 1]],
      [[1, 2, 3, 4, 5]],
      [[42]],
      [[-1, -1, 0, 1, 1]],
      [[5, 6, 7, 5, 6]],
      [[100, 200, 300]],
      [[0, 0, 0]],
      [[9, 8, 7, 6, 5, 4]],
      [[2, 4, 2, 4, 2]],
      [[-5, -4, -3, -2, -1]]
    ],
    solve: (arr) => new Set(arr).size
  },
  {
    sr: 269,
    description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume each input has exactly one solution.',
    constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i], target <= 10^9'],
    hints: ['Store `value -> index` in a hash map while iterating; check if `target - nums[i]` is already in the map.'],
    executionSpec: { methodName: 'twoSum', params: [{ name: 'nums', type: 'int[]' }, { name: 'target', type: 'int' }], returnType: 'int[]', judgeMode: 'unordered_array' },
    inputs: [
      [[2, 7, 11, 15], 9],
      [[3, 2, 4], 6],
      [[3, 3], 6],
      [[1, 5, 3, 7], 8],
      [[-1, -2, -3, -4, -5], -8],
      [[0, 4, 3, 0], 0],
      [[10, 20, 30, 40], 70],
      [[5, 75, 25], 100],
      [[-10, 15, 3, 7], 5],
      [[1, 2, 3, 4, 5], 9],
      [[100, -50, 25, 75], 50]
    ],
    solve: (nums, target) => {
      const m = new Map();
      for (let i = 0; i < nums.length; i++) {
        const comp = target - nums[i];
        if (m.has(comp)) return [m.get(comp), i];
        m.set(nums[i], i);
      }
      return [];
    }
  },
  {
    sr: 270,
    description: 'Given two integer arrays `nums1` and `nums2`, return an array of their unique intersection elements (in sorted ascending order or any order).',
    constraints: ['1 <= nums1.length, nums2.length <= 1000', '0 <= nums1[i], nums2[i] <= 1000'],
    hints: ['Convert `nums1` to a hash set, then collect elements from `nums2` that appear in the set into a result set.'],
    executionSpec: { methodName: 'intersection', params: [{ name: 'nums1', type: 'int[]' }, { name: 'nums2', type: 'int[]' }], returnType: 'int[]', judgeMode: 'unordered_array' },
    inputs: [
      [[1, 2, 2, 1], [2, 2]],
      [[4, 9, 5], [9, 4, 9, 8, 4]],
      [[1, 2, 3], [4, 5, 6]],
      [[1], [1]],
      [[1, 1, 1], [1, 1]],
      [[0, 5, 10], [10, 0, 20]],
      [[3, 1, 2], [2, 3, 1]],
      [[7, 8], [8, 9]],
      [[10, 20, 30], [30, 40, 50]],
      [[2, 4, 6, 8], [1, 3, 5, 7]],
      [[5, 5, 6, 7], [7, 5]]
    ],
    solve: (a, b) => {
      const s = new Set(a);
      const out = new Set();
      for (const x of b) if (s.has(x)) out.add(x);
      return [...out].sort((x, y) => x - y);
    }
  },
  {
    sr: 271,
    description: 'Given an integer array `nums` and an integer `k`, return the number of pairs `(i, j)` where `i < j` such that `|nums[i] - nums[j]| == k`.',
    constraints: ['1 <= nums.length <= 200', '1 <= nums[i] <= 100', '1 <= k <= 99'],
    hints: ['Track frequency of numbers seen so far and add `freq[x - k] + freq[x + k]` for each element `x`.'],
    executionSpec: { methodName: 'countKDifference', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 2, 2, 1], 1],
      [[1, 3], 3],
      [[3, 2, 1, 5, 4], 2],
      [[1, 1, 1], 1],
      [[1, 4, 1, 4], 3],
      [[5, 10, 15, 20], 5],
      [[7], 2],
      [[2, 4, 6, 8, 10], 2],
      [[10, 1, 10, 1], 9],
      [[3, 3, 5, 5], 2],
      [[1, 2, 3, 4], 1]
    ],
    solve: (nums, k) => {
      const freq = new Map();
      let ans = 0;
      for (const x of nums) {
        ans += (freq.get(x - k) || 0) + (freq.get(x + k) || 0);
        freq.set(x, (freq.get(x) || 0) + 1);
      }
      return ans;
    }
  },
  {
    sr: 272,
    description: 'Design a HashMap (`MyHashMap`) without using built-in hash table libraries. Support `put(key, value)`, `get(key)` (returns `-1` if missing), and `remove(key)`.',
    constraints: ['0 <= key, value <= 10^6', 'At most 10^4 calls'],
    hints: ['Use an array of buckets with separate chaining (linked list or dynamic array per bucket `key % B`).'],
    executionSpec: {
      mode: 'design',
      className: 'MyHashMap',
      ctorParams: [],
      methods: [
        { name: 'put', params: [{ name: 'key', type: 'int' }, { name: 'value', type: 'int' }], returnType: 'void' },
        { name: 'get', params: [{ name: 'key', type: 'int' }], returnType: 'int' },
        { name: 'remove', params: [{ name: 'key', type: 'int' }], returnType: 'void' }
      ]
    },
    inputs: [
      [['MyHashMap', 'put', 'put', 'get', 'get', 'put', 'get', 'remove', 'get'], [[], [1, 1], [2, 2], [1], [3], [2, 1], [2], [2], [2]]],
      [['MyHashMap', 'get', 'put', 'get'], [[], [5], [5, 10], [5]]],
      [['MyHashMap', 'put', 'remove', 'get'], [[], [10, 20], [10], [10]]],
      [['MyHashMap', 'put', 'put', 'get', 'get'], [[], [0, 100], [0, 200], [0], [1]]],
      [['MyHashMap', 'remove', 'get'], [[], [99], [99]]],
      [['MyHashMap', 'put', 'put', 'put', 'get', 'remove', 'get'], [[], [7, 70], [14, 140], [21, 210], [14], [14], [14]]],
      [['MyHashMap', 'put', 'get', 'put', 'get'], [[], [1000, 1], [1000], [1000, 999], [1000]]],
      [['MyHashMap', 'put', 'put', 'remove', 'get', 'get'], [[], [3, 30], [4, 40], [3], [3], [4]]],
      [['MyHashMap', 'put', 'get', 'remove', 'put', 'get'], [[], [8, 8], [8], [8], [8, 16], [8]]],
      [['MyHashMap', 'put', 'put', 'get', 'remove', 'get'], [[], [1, 10], [1001, 20], [1001], [1], [1001]]],
      [['MyHashMap', 'put', 'get'], [[], [42, 0], [42]]]
    ],
    solve: class MyHashMap {
      constructor() { this.m = new Map(); }
      put(k, v) { this.m.set(k, v); }
      get(k) { return this.m.has(k) ? this.m.get(k) : -1; }
      remove(k) { this.m.delete(k); }
    }
  },
  {
    sr: 273,
    description: 'Given an array of strings `strs`, group the anagrams together. Return the groups in any order.',
    constraints: ['1 <= strs.length <= 10^4', '0 <= strs[i].length <= 100', 'strs[i] consists of lowercase English letters'],
    hints: ['Use the sorted string (or 26-count signature) as the hash map key for grouping.'],
    executionSpec: { methodName: 'groupAnagrams', params: [{ name: 'strs', type: 'string[]' }], returnType: 'list_str_arr', judgeMode: 'unordered_nested' },
    inputs: [
      [['eat', 'tea', 'tan', 'ate', 'nat', 'bat']],
      [['']],
      [['a']],
      [['ab', 'ba', 'abc', 'cba', 'bca']],
      [['listen', 'silent', 'hello']],
      [['rat', 'tar', 'art']],
      [['aa', 'aa', 'a']],
      [['cat', 'dog', 'tac', 'god', 'act']],
      [['x', 'y', 'z']],
      [['abc', 'def', 'fed', 'cab']],
      [['loop', 'pool', 'polo', 'solo']]
    ],
    solve: (strs) => {
      const m = new Map();
      for (const s of strs) {
        const k = [...s].sort().join('');
        if (!m.has(k)) m.set(k, []);
        m.get(k).push(s);
      }
      return [...m.values()];
    }
  },
  {
    sr: 274,
    description: 'Given an unsorted array of integers `nums`, return the length of the longest consecutive elements sequence in `O(n)` time.',
    constraints: ['0 <= nums.length <= 10^5', '-10^9 <= nums[i] <= 10^9'],
    hints: ['Put all numbers into a hash set; only start counting streaks from numbers `x` where `x - 1` is not in the set.'],
    executionSpec: { methodName: 'longestConsecutive', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[100, 4, 200, 1, 3, 2]],
      [[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]],
      [[]],
      [[1]],
      [[1, 2, 0, 1]],
      [[9, 1, 4, 7, 3, -1, 0, 5, 8, -1, 6]],
      [[10, 20, 30]],
      [[-3, -2, -1, 0, 1]],
      [[5, 5, 5, 5]],
      [[10, 5, 12, 3, 55, 30, 4, 11, 2]],
      [[1, 3, 5, 2, 4]]
    ],
    solve: (nums) => {
      const s = new Set(nums);
      let best = 0;
      for (const x of s) {
        if (!s.has(x - 1)) {
          let y = x;
          while (s.has(y)) y++;
          best = Math.max(best, y - x);
        }
      }
      return best;
    }
  },
  {
    sr: 275,
    description: 'Given an array of integers `nums` and an integer `k`, return the total number of contiguous subarrays whose sum equals `k`.',
    constraints: ['1 <= nums.length <= 2 * 10^4', '-1000 <= nums[i] <= 1000', '-10^7 <= k <= 10^7'],
    hints: ['Maintain running prefix sum `pref` and a frequency map of prior prefix sums; add `freq[pref - k]` at each step.'],
    executionSpec: { methodName: 'subarraySum', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 1, 1], 2],
      [[1, 2, 3], 3],
      [[1, -1, 0], 0],
      [[3, 4, 7, 2, -3, 1, 4, 2], 7],
      [[1], 1],
      [[1], 0],
      [[0, 0, 0, 0], 0],
      [[-1, -1, 1], 0],
      [[2, 3, 5], 5],
      [[10, 2, -2, -20, 10], -10],
      [[1, 2, 1, 2, 1], 3]
    ],
    solve: (nums, k) => {
      const m = new Map([[0, 1]]);
      let sum = 0, ans = 0;
      for (const x of nums) {
        sum += x;
        ans += m.get(sum - k) || 0;
        m.set(sum, (m.get(sum) || 0) + 1);
      }
      return ans;
    }
  },
  {
    sr: 276,
    description: 'Given an integer array `arr` containing positive, negative, or zero integers, return the length of the longest subarray with sum equal to `0`.',
    constraints: ['1 <= arr.length <= 10^5', '-10^4 <= arr[i] <= 10^4'],
    hints: ['Store the earliest index where each prefix sum occurs. If `pref` repeats at `i`, subarray `(first[pref]+1 .. i)` sums to 0.'],
    executionSpec: { methodName: 'maxLenZeroSum', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[15, -2, 2, -8, 1, 7, 10, 23]],
      [[2, 10, 4]],
      [[1, 0, -4, 3, 1, 0]],
      [[0]],
      [[0, 0, 0]],
      [[1, -1]],
      [[1, 2, -3, 3]],
      [[-1, 1, -1, 1]],
      [[5, -5, 10, -10]],
      [[1, 2, 3, 4]],
      [[4, -2, -2, 1, -1]]
    ],
    solve: (arr) => {
      const first = new Map([[0, -1]]);
      let sum = 0, best = 0;
      for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
        if (first.has(sum)) best = Math.max(best, i - first.get(sum));
        else first.set(sum, i);
      }
      return best;
    }
  },
  {
    sr: 277,
    description: 'Given an array of integers `arr` and an integer `k`, count the total number of subarrays having bitwise XOR of all elements equal to `k`.',
    constraints: ['1 <= arr.length <= 10^5', '0 <= arr[i], k <= 10^5'],
    hints: ['Track prefix XOR `xr` and count occurrences of `xr ^ k` seen so far in a hash map.'],
    executionSpec: { methodName: 'subarrayXor', params: [{ name: 'arr', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[4, 2, 2, 6, 4], 6],
      [[5, 6, 7, 8, 9], 5],
      [[1, 1, 1, 1], 0],
      [[0, 0, 0], 0],
      [[3, 3], 0],
      [[1, 2, 3], 3],
      [[4], 4],
      [[4], 5],
      [[2, 5, 6, 7], 3],
      [[1, 3, 5, 7], 2],
      [[8, 4, 2, 1], 15]
    ],
    solve: (arr, k) => {
      const m = new Map([[0, 1]]);
      let xr = 0, ans = 0;
      for (const x of arr) {
        xr ^= x;
        ans += m.get(xr ^ k) || 0;
        m.set(xr, (m.get(xr) || 0) + 1);
      }
      return ans;
    }
  },
  {
    sr: 278,
    description: 'Given an integer array `nums` and an integer `k`, return the number of non-empty subarrays that have a sum divisible by `k`.',
    constraints: ['1 <= nums.length <= 3 * 10^4', '-10^4 <= nums[i] <= 10^4', '2 <= k <= 10^4'],
    hints: ['Normalize prefix sum remainder as `((sum % k) + k) % k` and count matching earlier remainders.'],
    executionSpec: { methodName: 'subarraysDivByK', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[4, 5, 0, -2, -3, 1], 5],
      [[5], 9],
      [[5], 5],
      [[-1, 2, 9], 2],
      [[2, -2, 2, -4], 6],
      [[0, 0, 0], 3],
      [[1, 2, 3, 4, 5], 3],
      [[7, -7], 7],
      [[3, 6, 9], 3],
      [[1, 1, 1], 2],
      [[-5, 5, -5], 5]
    ],
    solve: (nums, k) => {
      const m = new Map([[0, 1]]);
      let sum = 0, ans = 0;
      for (const x of nums) {
        sum += x;
        const r = ((sum % k) + k) % k;
        ans += m.get(r) || 0;
        m.set(r, (m.get(r) || 0) + 1);
      }
      return ans;
    }
  },
  {
    sr: 279,
    description: 'Given an integer array `nums` and an integer `k`, return `true` if `nums` has a good subarray of length at least 2 whose elements sum up to a multiple of `k`.',
    constraints: ['1 <= nums.length <= 10^5', '0 <= nums[i] <= 10^9', '1 <= k <= 2^31 - 1'],
    hints: ['Store the first index of each remainder `sum % k`; if the same remainder appears at index `i` with `i - first[r] >= 2`, return `true`.'],
    executionSpec: { methodName: 'checkSubarraySum', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'bool' },
    inputs: [
      [[23, 2, 4, 6, 7], 6],
      [[23, 2, 6, 4, 7], 6],
      [[23, 2, 6, 4, 7], 13],
      [[0, 0], 1],
      [[5, 0, 0, 0], 3],
      [[6], 6],
      [[1, 0], 2],
      [[1, 2, 3], 5],
      [[23, 2, 4, 6, 6], 7],
      [[1, 3, 6, 0, 9, 6, 9], 7],
      [[2, 4], 3]
    ],
    solve: (nums, k) => {
      const m = new Map([[0, -1]]);
      let sum = 0;
      for (let i = 0; i < nums.length; i++) {
        sum += nums[i];
        const r = sum % k;
        if (m.has(r)) {
          if (i - m.get(r) >= 2) return true;
        } else {
          m.set(r, i);
        }
      }
      return false;
    }
  },
  {
    sr: 280,
    description: 'Given an integer array `nums` and an integer `k`, return the maximum length of a subarray that sums to `k`. If there is none, return `0`.',
    constraints: ['1 <= nums.length <= 2 * 10^5', '-10^4 <= nums[i] <= 10^4', '-10^9 <= k <= 10^9'],
    hints: ['Keep a hash map mapping prefix sum to its earliest index; check `pref - k` at each index.'],
    executionSpec: { methodName: 'maxSubArrayLen', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, -1, 5, -2, 3], 3],
      [[-2, -1, 2, 1], 1],
      [[1, 2, 3], 10],
      [[10, 5, 2, 7, 1, -10], 15],
      [[-5, 8, -14, 2, 4, 12], -5],
      [[1], 1],
      [[0, 0, 0], 0],
      [[3, 1, -1, 2], 3],
      [[2, 3, 1, 2, 4, 3], 7],
      [[-1, 1, -1, 1, 5], 5],
      [[4, 2, 2, -4, 4], 4]
    ],
    solve: (nums, k) => {
      const first = new Map([[0, -1]]);
      let sum = 0, best = 0;
      for (let i = 0; i < nums.length; i++) {
        sum += nums[i];
        if (first.has(sum - k)) best = Math.max(best, i - first.get(sum - k));
        if (!first.has(sum)) first.set(sum, i);
      }
      return best;
    }
  },
  {
    sr: 281,
    description: 'Given an integer array `nums` and an integer `k`, return the `k` most frequent elements. You may return the answer in any order.',
    constraints: ['1 <= nums.length <= 10^5', 'k is in the range [1, number of unique elements]'],
    hints: ['Count frequencies with a hash map, then use bucket sort by frequency (1..n) or a min-heap of size k.'],
    executionSpec: { methodName: 'topKFrequent', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int[]', judgeMode: 'unordered_array' },
    inputs: [
      [[1, 1, 1, 2, 2, 3], 2],
      [[1], 1],
      [[4, 1, -1, 2, -1, 2, 3], 2],
      [[5, 5, 5, 6, 6, 7], 1],
      [[1, 2, 3, 4], 4],
      [[7, 7, 8, 8, 9, 9, 9], 2],
      [[0, 0, 1, 2, 2, 2], 2],
      [[10, 20, 10, 30, 10, 20], 2],
      [[-5, -5, -1, -1, -1, 0], 2],
      [[3, 3, 3, 2, 2, 1], 3],
      [[9, 9, 8, 7, 7, 7], 1]
    ],
    solve: (nums, k) => {
      const m = new Map();
      for (const x of nums) m.set(x, (m.get(x) || 0) + 1);
      return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, k).map(e => e[0]);
    }
  },
  {
    sr: 282,
    description: 'Design a data structure `LRUCache` that follows Least Recently Used (LRU) eviction with capacity `capacity`. Support `get(key)` (returns value or `-1`) and `put(key, value)` in O(1) average time.',
    constraints: ['1 <= capacity <= 3000', '0 <= key <= 10^4', '0 <= value <= 10^5'],
    hints: ['Combine a hash map with a doubly linked list (or JavaScript `Map` insertion order) to move accessed keys to most-recent in O(1).'],
    executionSpec: {
      mode: 'design',
      className: 'LRUCache',
      ctorParams: [{ name: 'capacity', type: 'int' }],
      methods: [
        { name: 'get', params: [{ name: 'key', type: 'int' }], returnType: 'int' },
        { name: 'put', params: [{ name: 'key', type: 'int' }, { name: 'value', type: 'int' }], returnType: 'void' }
      ]
    },
    inputs: [
      [['LRUCache', 'put', 'put', 'get', 'put', 'get', 'put', 'get', 'get', 'get'], [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]],
      [['LRUCache', 'put', 'get', 'put', 'put', 'get', 'get'], [[1], [1, 10], [1], [2, 20], [3, 30], [2], [3]]],
      [['LRUCache', 'get', 'put', 'get'], [[2], [1], [1, 5], [1]]],
      [['LRUCache', 'put', 'put', 'put', 'get', 'get'], [[2], [1, 1], [1, 10], [2, 2], [1], [2]]],
      [['LRUCache', 'put', 'put', 'get', 'put', 'get'], [[2], [2, 1], [1, 1], [2], [4, 1], [1]]],
      [['LRUCache', 'put', 'put', 'put', 'put', 'get', 'get'], [[3], [1, 1], [2, 2], [3, 3], [4, 4], [1], [2]]],
      [['LRUCache', 'put', 'get', 'put', 'get', 'get'], [[2], [1, 1], [1], [2, 2], [1], [2]]],
      [['LRUCache', 'put', 'put', 'put', 'get'], [[1], [5, 5], [5, 6], [6, 7], [5]]],
      [['LRUCache', 'put', 'put', 'get', 'put', 'put', 'get'], [[2], [1, 1], [2, 2], [1], [2, 20], [3, 3], [1]]],
      [['LRUCache', 'put', 'get', 'get'], [[2], [10, 100], [10], [20]]],
      [['LRUCache', 'put', 'put', 'get', 'get', 'put', 'get'], [[2], [1, 1], [2, 2], [2], [1], [3, 3], [2]]]
    ],
    solve: class LRUCache {
      constructor(cap) { this.cap = cap; this.m = new Map(); }
      get(k) {
        if (!this.m.has(k)) return -1;
        const v = this.m.get(k); this.m.delete(k); this.m.set(k, v); return v;
      }
      put(k, v) {
        if (this.m.has(k)) this.m.delete(k);
        else if (this.m.size >= this.cap) this.m.delete(this.m.keys().next().value);
        this.m.set(k, v);
      }
    }
  },
  {
    sr: 283,
    description: 'Design a `LFUCache` with capacity `capacity` supporting `get(key)` and `put(key, value)` in O(1) time. Evict the least frequently used key (tie-break by least recently used).',
    constraints: ['1 <= capacity <= 10^4', '0 <= key <= 10^5', '0 <= value <= 10^9'],
    hints: ['Maintain `key -> {val, freq}`, `freq -> OrderedSet(keys)`, and `minFreq`.'],
    executionSpec: {
      mode: 'design',
      className: 'LFUCache',
      ctorParams: [{ name: 'capacity', type: 'int' }],
      methods: [
        { name: 'get', params: [{ name: 'key', type: 'int' }], returnType: 'int' },
        { name: 'put', params: [{ name: 'key', type: 'int' }, { name: 'value', type: 'int' }], returnType: 'void' }
      ]
    },
    inputs: [
      [['LFUCache', 'put', 'put', 'get', 'put', 'get', 'get', 'put', 'get', 'get', 'get'], [[2], [1, 1], [2, 2], [1], [3, 3], [2], [3], [4, 4], [1], [3], [4]]],
      [['LFUCache', 'put', 'get', 'put', 'get', 'get'], [[1], [1, 10], [1], [2, 20], [1], [2]]],
      [['LFUCache', 'get', 'put', 'get'], [[2], [1], [1, 5], [1]]],
      [['LFUCache', 'put', 'put', 'put', 'get', 'get'], [[2], [1, 1], [2, 2], [3, 3], [1], [3]]],
      [['LFUCache', 'put', 'put', 'get', 'get', 'put', 'get', 'get'], [[2], [1, 1], [2, 2], [1], [1], [3, 3], [2], [1]]],
      [['LFUCache', 'put', 'put', 'put', 'get', 'get', 'put', 'get'], [[2], [1, 1], [2, 2], [2, 20], [2], [1], [3, 3], [1]]],
      [['LFUCache', 'put', 'put', 'put', 'get', 'get', 'get'], [[3], [1, 1], [2, 2], [3, 3], [1], [2], [3]]],
      [['LFUCache', 'put', 'put', 'get', 'put', 'put', 'get', 'get'], [[2], [1, 1], [2, 2], [2], [1, 10], [3, 3], [1], [2]]],
      [['LFUCache', 'put', 'get', 'put', 'get'], [[2], [7, 7], [7], [8, 8], [8]]],
      [['LFUCache', 'put', 'put', 'get', 'put', 'get', 'get'], [[2], [3, 1], [2, 1], [2], [4, 4], [2], [3]]],
      [['LFUCache', 'put', 'put', 'put', 'put', 'get'], [[2], [1, 1], [2, 2], [1, 11], [3, 3], [1]]]
    ],
    solve: class LFUCache {
      constructor(cap) { this.cap = cap; this.kv = new Map(); this.kf = new Map(); this.fk = new Map(); this.minF = 0; }
      _touch(k) {
        const f = this.kf.get(k);
        const s = this.fk.get(f); s.delete(k);
        if (s.size === 0) { this.fk.delete(f); if (this.minF === f) this.minF++; }
        const nf = f + 1; this.kf.set(k, nf);
        if (!this.fk.has(nf)) this.fk.set(nf, new Set());
        this.fk.get(nf).add(k);
      }
      get(k) { if (!this.kv.has(k)) return -1; this._touch(k); return this.kv.get(k); }
      put(k, v) {
        if (this.cap <= 0) return;
        if (this.kv.has(k)) { this.kv.set(k, v); this._touch(k); return; }
        if (this.kv.size >= this.cap) {
          const s = this.fk.get(this.minF);
          const ev = s.values().next().value;
          s.delete(ev); if (s.size === 0) this.fk.delete(this.minF);
          this.kv.delete(ev); this.kf.delete(ev);
        }
        this.kv.set(k, v); this.kf.set(k, 1); this.minF = 1;
        if (!this.fk.has(1)) this.fk.set(1, new Set());
        this.fk.get(1).add(k);
      }
    }
  },
  {
    sr: 284,
    description: 'Given an integer array `arr` representing a binary tree in level-order, return `true` if it satisfies the min-heap property (`arr[i] <= arr[2*i+1]` and `arr[i] <= arr[2*i+2]`), otherwise `false`.',
    constraints: ['1 <= arr.length <= 10^5'],
    hints: ['Check every internal node `i` from `0` to `floor(n/2) - 1` against its existing children.'],
    executionSpec: { methodName: 'isMinHeap', params: [{ name: 'arr', type: 'int[]' }], returnType: 'bool' },
    inputs: [
      [[10, 15, 14, 25, 30]],
      [[10, 5, 14, 25, 30]],
      [[1, 2, 3, 4, 5, 6]],
      [[1]],
      [[5, 5, 5]],
      [[2, 3, 4, 1]],
      [[-10, -5, 0, 1, 2]],
      [[90, 15, 10, 7, 12, 2]],
      [[3, 4, 5, 6, 7]],
      [[1, 10, 2, 11, 12, 1]],
      [[0, 0, 1]]
    ],
    solve: (arr) => {
      for (let i = 0; i < Math.floor(arr.length / 2); i++) {
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < arr.length && arr[i] > arr[l]) return false;
        if (r < arr.length && arr[i] > arr[r]) return false;
      }
      return true;
    }
  },
  {
    sr: 285,
    description: 'Given an array `arr` representing a valid Min Heap, convert it in-place into a Max Heap using bottom-up heapify and return the resulting array.',
    constraints: ['1 <= arr.length <= 10^5'],
    hints: ['Run max-heapify from the last non-leaf node `floor(n/2) - 1` down to `0`.'],
    executionSpec: { methodName: 'convertMinToMaxHeap', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[1, 2, 3, 4]],
      [[3, 5, 9, 6, 8, 20, 10, 12, 18, 9]],
      [[1]],
      [[1, 3, 2]],
      [[2, 4, 3, 8, 5]],
      [[0, 1, 2, 3, 4, 5, 6]],
      [[10, 20, 30]],
      [[-5, -2, -3, 0, 1]],
      [[5, 5, 5]],
      [[1, 2, 4, 3, 5]],
      [[1, 10, 20, 30, 40, 50, 60]]
    ],
    solve: (arr) => {
      const a = [...arr], n = a.length;
      const heapify = (i) => {
        while (true) {
          let lg = i, l = 2 * i + 1, r = 2 * i + 2;
          if (l < n && a[l] > a[lg]) lg = l;
          if (r < n && a[r] > a[lg]) lg = r;
          if (lg === i) break;
          [a[i], a[lg]] = [a[lg], a[i]];
          i = lg;
        }
      };
      for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(i);
      return a;
    }
  },
  {
    sr: 286,
    description: 'Implement a `MinHeap` class supporting `insert(val)`, `extractMin()` (returns `-1` if empty), `getMin()` (returns `-1` if empty), and `size()`.',
    constraints: ['1 <= calls <= 10^4', '0 <= val <= 10^9'],
    hints: ['Store elements in an array; sift up on insert and sift down after swapping root with last element on extractMin.'],
    executionSpec: {
      mode: 'design',
      className: 'MinHeap',
      ctorParams: [],
      methods: [
        { name: 'insert', params: [{ name: 'val', type: 'int' }], returnType: 'void' },
        { name: 'extractMin', params: [], returnType: 'int' },
        { name: 'getMin', params: [], returnType: 'int' },
        { name: 'size', params: [], returnType: 'int' }
      ]
    },
    inputs: [
      [['MinHeap', 'insert', 'insert', 'insert', 'getMin', 'extractMin', 'getMin', 'size'], [[], [5], [2], [8], [], [], [], []]],
      [['MinHeap', 'getMin', 'extractMin', 'size'], [[], [], [], []]],
      [['MinHeap', 'insert', 'extractMin', 'extractMin'], [[], [10], [], []]],
      [['MinHeap', 'insert', 'insert', 'insert', 'extractMin', 'extractMin', 'extractMin'], [[], [3], [1], [2], [], [], []]],
      [['MinHeap', 'insert', 'insert', 'getMin', 'insert', 'getMin'], [[], [10], [20], [], [5], []]],
      [['MinHeap', 'insert', 'insert', 'insert', 'size', 'extractMin', 'size'], [[], [7], [7], [3], [], [], []]],
      [['MinHeap', 'insert', 'extractMin', 'insert', 'getMin'], [[], [100], [], [50], []]],
      [['MinHeap', 'insert', 'insert', 'insert', 'insert', 'extractMin', 'getMin'], [[], [9], [4], [7], [1], [], []]],
      [['MinHeap', 'insert', 'getMin', 'extractMin', 'size'], [[], [0], [], [], []]],
      [['MinHeap', 'insert', 'insert', 'extractMin', 'insert', 'extractMin'], [[], [15], [10], [], [12], []]],
      [['MinHeap', 'insert', 'insert', 'insert', 'getMin'], [[], [30], [20], [10], []]]
    ],
    solve: class MinHeap {
      constructor() { this.h = []; }
      insert(v) {
        this.h.push(v);
        let i = this.h.length - 1;
        while (i > 0) {
          const p = (i - 1) >> 1;
          if (this.h[p] <= this.h[i]) break;
          [this.h[p], this.h[i]] = [this.h[i], this.h[p]];
          i = p;
        }
      }
      extractMin() {
        if (!this.h.length) return -1;
        const mn = this.h[0], last = this.h.pop();
        if (this.h.length) {
          this.h[0] = last;
          let i = 0, n = this.h.length;
          while (true) {
            let sm = i, l = 2 * i + 1, r = 2 * i + 2;
            if (l < n && this.h[l] < this.h[sm]) sm = l;
            if (r < n && this.h[r] < this.h[sm]) sm = r;
            if (sm === i) break;
            [this.h[i], this.h[sm]] = [this.h[sm], this.h[i]];
            i = sm;
          }
        }
        return mn;
      }
      getMin() { return this.h.length ? this.h[0] : -1; }
      size() { return this.h.length; }
    }
  },
  {
    sr: 287,
    description: 'You are given an array of integers `stones` where `stones[i]` is the weight of the `i`-th stone. On each turn, smash the two heaviest stones `x <= y`: if `x != y`, push `y - x`. Return the weight of the last remaining stone (or `0` if none remain).',
    constraints: ['1 <= stones.length <= 30', '1 <= stones[i] <= 1000'],
    hints: ['Repeatedly pop the two largest elements from a max-heap and push their non-zero difference.'],
    executionSpec: { methodName: 'lastStoneWeight', params: [{ name: 'stones', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[2, 7, 4, 1, 8, 1]],
      [[1]],
      [[2, 2]],
      [[10, 4, 2, 10]],
      [[3, 7, 2]],
      [[9, 3, 2, 10]],
      [[5, 5, 5, 5]],
      [[1, 3]],
      [[8, 10, 4]],
      [[7, 6, 7, 6, 9]],
      [[100, 50, 25]]
    ],
    solve: (stones) => {
      const a = [...stones];
      while (a.length > 1) {
        a.sort((x, y) => x - y);
        const y = a.pop(), x = a.pop();
        if (y !== x) a.push(y - x);
      }
      return a.length ? a[0] : 0;
    }
  },
  {
    sr: 288,
    description: 'Given an integer array `nums` and an integer `k`, return the `k`-th largest element in the array.',
    constraints: ['1 <= k <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    hints: ['Maintain a min-heap of size `k` (or use Quickselect).'],
    executionSpec: { methodName: 'findKthLargest', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[3, 2, 1, 5, 6, 4], 2],
      [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4],
      [[1], 1],
      [[-1, 2, 0], 1],
      [[-1, 2, 0], 3],
      [[7, 6, 5, 4, 3, 2, 1], 5],
      [[5, 5, 5, 5], 2],
      [[10, 20, 30, 40], 1],
      [[10, 20, 30, 40], 4],
      [[99, 99], 1],
      [[2, 1], 2]
    ],
    solve: (nums, k) => [...nums].sort((a, b) => b - a)[k - 1]
  },
  {
    sr: 289,
    description: 'Given an array of `points` where `points[i] = [xi, yi]` and an integer `k`, return the `k` closest points to the origin `[0, 0]`.',
    constraints: ['1 <= k <= points.length <= 10^4', '-10^4 <= xi, yi <= 10^4'],
    hints: ['Compare squared Euclidean distances `x*x + y*y` using a max-heap of size `k` or partial sort.'],
    executionSpec: { methodName: 'kClosest', params: [{ name: 'points', type: 'int[][]' }, { name: 'k', type: 'int' }], returnType: 'int[][]', judgeMode: 'unordered_outer' },
    inputs: [
      [[[1, 3], [-2, 2]], 1],
      [[[3, 3], [5, -1], [-2, 4]], 2],
      [[[0, 1], [1, 0]], 2],
      [[[1, 1]], 1],
      [[[2, 2], [1, 1], [3, 3]], 1],
      [[[-5, 4], [-6, -5], [4, 6]], 2],
      [[[0, 0], [1, 2], [3, 4]], 2],
      [[[-1, -1], [2, 3], [0, 2]], 2],
      [[[10, 10], [-2, 1], [0, 3]], 1],
      [[[1, 2], [2, 1], [5, 5]], 2],
      [[[4, 0], [0, -3], [1, 1]], 2]
    ],
    solve: (pts, k) => [...pts].sort((a, b) => (a[0] * a[0] + a[1] * a[1]) - (b[0] * b[0] + b[1] * b[1])).slice(0, k)
  },
  {
    sr: 290,
    description: 'Given an array `arr` where every element is at most `k` positions away from its target position in the sorted array, sort `arr` in ascending order and return it.',
    constraints: ['1 <= arr.length <= 10^5', '0 <= k < arr.length'],
    hints: ['Use a min-heap of size `k + 1` to extract the next smallest element in O(n log k) time.'],
    executionSpec: { methodName: 'nearlySorted', params: [{ name: 'arr', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int[]' },
    inputs: [
      [[6, 5, 3, 2, 8, 10, 9], 3],
      [[10, 9, 8, 7, 4, 70, 60, 50], 4],
      [[1, 4, 5, 2, 3, 6, 7, 8, 9, 10], 2],
      [[1], 0],
      [[2, 1], 1],
      [[3, 1, 2], 2],
      [[5, 4, 3, 2, 1], 4],
      [[1, 2, 3, 4], 0],
      [[-2, -5, 0, -1, 3, 1], 2],
      [[10, 20, 15, 30, 25], 1],
      [[4, 3, 2, 1, 8, 7, 6, 5], 3]
    ],
    solve: (arr) => [...arr].sort((a, b) => a - b)
  },
  {
    sr: 291,
    description: 'Given an integer array `nums` and an integer `k`, use a frequency map and a heap of size `k` to return the `k` most frequent elements.',
    constraints: ['1 <= nums.length <= 10^5', '1 <= k <= unique elements'],
    hints: ['Count frequencies, then maintain a min-heap of `(freq, val)` of size `k`.'],
    executionSpec: { methodName: 'topKFrequentHeap', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int[]', judgeMode: 'unordered_array' },
    inputs: [
      [[1, 1, 1, 2, 2, 3], 2],
      [[1], 1],
      [[5, 5, 5, 4, 4, 6], 2],
      [[1, 2, 3, 1, 2, 1], 1],
      [[9, 8, 7, 9, 8, 9], 2],
      [[-1, -1, -2, -2, -2, 0], 1],
      [[10, 20, 30], 3],
      [[4, 4, 5, 5, 6, 6, 6], 2],
      [[2, 2, 3, 1, 1, 1], 2],
      [[7, 7, 7, 7], 1],
      [[1, 2, 2, 3, 3, 3, 4, 4, 4, 4], 2]
    ],
    solve: (nums, k) => {
      const m = new Map();
      for (const x of nums) m.set(x, (m.get(x) || 0) + 1);
      return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, k).map(e => e[0]);
    }
  },
  {
    sr: 292,
    description: 'Given an array `arr` of rope lengths, connecting two ropes costs the sum of their lengths. Return the minimum total cost to connect all ropes into one.',
    constraints: ['1 <= arr.length <= 10^5', '1 <= arr[i] <= 10^5'],
    hints: ['Always pick the two shortest ropes using a min-heap and push their sum back until 1 rope remains.'],
    executionSpec: { methodName: 'minCostRopes', params: [{ name: 'arr', type: 'int[]' }], returnType: 'long' },
    inputs: [
      [[4, 3, 2, 6]],
      [[4, 2, 7, 6, 9]],
      [[10]],
      [[1, 2]],
      [[1, 2, 3, 4, 5]],
      [[5, 5, 5, 5]],
      [[2, 4, 6]],
      [[1, 1, 1]],
      [[10, 20, 30, 40]],
      [[3, 7, 9, 12]],
      [[8, 4, 6, 12]]
    ],
    solve: (arr) => {
      if (arr.length <= 1) return 0;
      const a = [...arr];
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
    sr: 293,
    description: 'You are given an array of `k` linked lists `lists`, each sorted in ascending order. Merge all the linked lists into one sorted linked list and return it.',
    constraints: ['0 <= lists.length <= 10^4'],
    hints: ['Push the head of each non-empty list into a min-heap keyed by `node.val` and pop the smallest repeatedly.'],
    executionSpec: { methodName: 'mergeKLists', params: [{ name: 'lists', type: 'listnode_arr' }], returnType: 'listnode' },
    inputs: [
      [[[1, 4, 5], [1, 3, 4], [2, 6]]],
      [[]],
      [[[]]],
      [[[1, 2, 3]]],
      [[[], [1], []]],
      [[[-5, 0, 5], [-3, 2, 4]]],
      [[[1], [0], [2]]],
      [[[10, 20], [5, 15], [1, 25]]],
      [[[2, 2], [2, 2]]],
      [[[1, 3, 5], [2, 4, 6]]],
      [[[9], [3], [6], [1]]]
    ],
    solve: (lists, { ListNode }) => {
      const vals = [];
      for (let h of lists) while (h) { vals.push(h.val); h = h.next; }
      vals.sort((a, b) => a - b);
      const d = new ListNode(0); let c = d;
      for (const v of vals) { c.next = new ListNode(v); c = c.next; }
      return d.next;
    }
  },
  {
    sr: 294,
    description: 'Given an `n x n` matrix where each of the rows and columns is sorted in ascending order, return the `k`-th smallest element in the matrix.',
    constraints: ['1 <= n <= 300', '1 <= k <= n^2'],
    hints: ['Use binary search over the value range `[matrix[0][0], matrix[n-1][n-1]]` or a min-heap over the first column.'],
    executionSpec: { methodName: 'kthSmallest', params: [{ name: 'matrix', type: 'int[][]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8],
      [[[-5]], 1],
      [[[1, 2], [1, 3]], 2],
      [[[1, 2], [1, 3]], 4],
      [[[1, 3, 5], [6, 7, 12], [11, 14, 14]], 6],
      [[[1, 4, 7], [2, 5, 8], [3, 6, 9]], 5],
      [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1],
      [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], 9],
      [[[10, 20], [15, 25]], 3],
      [[[-10, -5], [-3, 0]], 3],
      [[[2, 6, 8], [3, 7, 10], [5, 8, 11]], 5]
    ],
    solve: (matrix, k) => matrix.flat().sort((a, b) => a - b)[k - 1]
  },
  {
    sr: 295,
    description: 'Given a list of CPU tasks `tasks` (uppercase letters) and a cooling interval `n` between identical tasks, return the minimum number of CPU intervals needed to complete all tasks.',
    constraints: ['1 <= tasks.length <= 10^4', '0 <= n <= 100'],
    hints: ['Let `maxF` be the highest task frequency and `cntMax` be how many tasks have frequency `maxF`. Answer is `max(tasks.length, (maxF - 1) * (n + 1) + cntMax)`.'],
    executionSpec: { methodName: 'leastInterval', params: [{ name: 'tasks', type: 'string[]' }, { name: 'n', type: 'int' }], returnType: 'int' },
    inputs: [
      [['A', 'A', 'A', 'B', 'B', 'B'], 2],
      [['A', 'C', 'A', 'B', 'D', 'B'], 1],
      [['A', 'A', 'A', 'B', 'B', 'B'], 3],
      [['A', 'A', 'A'], 0],
      [['A', 'A', 'A'], 2],
      [['A'], 5],
      [['A', 'B', 'C', 'D'], 2],
      [['A', 'A', 'A', 'A', 'B', 'C', 'D', 'E'], 2],
      [['A', 'A', 'B', 'B', 'C', 'C'], 2],
      [['A', 'A', 'A', 'B', 'B', 'C'], 2],
      [['X', 'X', 'Y', 'Y'], 1]
    ],
    solve: (tasks, n) => {
      const freq = new Map();
      let maxF = 0;
      for (const t of tasks) { const f = (freq.get(t) || 0) + 1; freq.set(t, f); maxF = Math.max(maxF, f); }
      let cntMax = 0;
      for (const f of freq.values()) if (f === maxF) cntMax++;
      return Math.max(tasks.length, (maxF - 1) * (n + 1) + cntMax);
    }
  },
  {
    sr: 296,
    description: 'Given a string `s`, rearrange the characters so that no two adjacent characters are the same. Return any valid rearrangement (or `""` if impossible). To ensure deterministic checking, verify length and non-adjacency — note we return the lexicographically valid greedy-heap result when possible or `""`.',
    constraints: ['1 <= s.length <= 500', 's consists of lowercase English letters'],
    hints: ['If `maxFreq > ceil(n / 2)` return `""`. Otherwise fill even indices `0, 2, 4...` starting with the most frequent character, then odd indices.'],
    executionSpec: { methodName: 'reorganizeString', params: [{ name: 's', type: 'string' }], returnType: 'string' },
    inputs: [
      ['aab'],
      ['aaab'],
      ['a'],
      ['aa'],
      ['ab'],
      ['aabb'],
      ['vvvlo'],
      ['baaba'],
      ['aaaa'],
      ['abc'],
      ['aaabbc']
    ],
    solve: (s) => {
      const cnt = new Map();
      for (const c of s) cnt.set(c, (cnt.get(c) || 0) + 1);
      const sorted = [...cnt.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
      if (sorted[0][1] > Math.ceil(s.length / 2)) return '';
      const res = new Array(s.length);
      let idx = 0;
      for (const [ch, f] of sorted) {
        for (let i = 0; i < f; i++) {
          if (idx >= s.length) idx = 1;
          res[idx] = ch;
          idx += 2;
        }
      }
      return res.join('');
    }
  },
  {
    sr: 297,
    description: 'A car travels `target` miles starting with `startFuel` liters (1 liter per mile). Along the way are `stations[i] = [position_i, fuel_i]`. Return the minimum number of refueling stops to reach `target`, or `-1` if impossible.',
    constraints: ['1 <= target, startFuel <= 10^9', '0 <= stations.length <= 500'],
    hints: ['Drive greedily while pushing passed station fuel amounts into a max-heap; whenever fuel runs negative, pop the largest passed fuel.'],
    executionSpec: { methodName: 'minRefuelStops', params: [{ name: 'target', type: 'int' }, { name: 'startFuel', type: 'int' }, { name: 'stations', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [1, 1, []],
      [100, 1, [[10, 100]]],
      [100, 10, [[10, 60], [20, 30], [30, 30], [60, 40]]],
      [100, 50, [[25, 25], [50, 50]]],
      [100, 25, [[25, 25], [50, 25], [75, 25]]],
      [100, 25, [[25, 25], [50, 25], [75, 24]]],
      [100, 100, [[10, 10]]],
      [10, 5, [[5, 5]]],
      [10, 4, [[5, 5]]],
      [200, 50, [[50, 50], [100, 50], [150, 50]]],
      [150, 50, [[25, 30], [50, 80], [90, 30]]]
    ],
    solve: (target, startFuel, stations) => {
      let fuel = startFuel, prev = 0, stops = 0;
      const heap = [];
      for (const [pos, gas] of [...stations, [target, 0]]) {
        fuel -= (pos - prev);
        while (fuel < 0 && heap.length) {
          heap.sort((a, b) => a - b);
          fuel += heap.pop();
          stops++;
        }
        if (fuel < 0) return -1;
        heap.push(gas);
        prev = pos;
      }
      return stops;
    }
  },
  {
    sr: 298,
    description: 'Design `MedianFinder` supporting `addNum(num)` and `findMedian()` which returns the median of all elements added so far as a floating-point number.',
    constraints: ['-10^5 <= num <= 10^5', 'findMedian is called only when at least 1 number has been added'],
    hints: ['Balance a max-heap for the lower half and a min-heap for the upper half so their sizes differ by at most 1.'],
    executionSpec: {
      mode: 'design',
      className: 'MedianFinder',
      ctorParams: [],
      methods: [
        { name: 'addNum', params: [{ name: 'num', type: 'int' }], returnType: 'void' },
        { name: 'findMedian', params: [], returnType: 'double' }
      ],
      judgeMode: 'float_tol'
    },
    inputs: [
      [['MedianFinder', 'addNum', 'addNum', 'findMedian', 'addNum', 'findMedian'], [[], [1], [2], [], [3], []]],
      [['MedianFinder', 'addNum', 'findMedian'], [[], [5], []]],
      [['MedianFinder', 'addNum', 'addNum', 'findMedian'], [[], [10], [20], []]],
      [['MedianFinder', 'addNum', 'addNum', 'addNum', 'addNum', 'findMedian'], [[], [4], [1], [3], [2], []]],
      [['MedianFinder', 'addNum', 'findMedian', 'addNum', 'findMedian', 'addNum', 'findMedian'], [[], [-1], [], [-2], [], [-3], []]],
      [['MedianFinder', 'addNum', 'addNum', 'addNum', 'findMedian'], [[], [100], [50], [75], []]],
      [['MedianFinder', 'addNum', 'addNum', 'addNum', 'addNum', 'addNum', 'findMedian'], [[], [6], [10], [2], [6], [5], []]],
      [['MedianFinder', 'addNum', 'addNum', 'findMedian'], [[], [0], [0], []]],
      [['MedianFinder', 'addNum', 'addNum', 'addNum', 'findMedian'], [[], [-5], [5], [0], []]],
      [['MedianFinder', 'addNum', 'addNum', 'addNum', 'addNum', 'findMedian'], [[], [10], [2], [8], [4], []]],
      [['MedianFinder', 'addNum', 'findMedian', 'addNum', 'findMedian'], [[], [7], [], [8], []]]
    ],
    solve: class MedianFinder {
      constructor() { this.a = []; }
      addNum(x) {
        let l = 0, r = this.a.length;
        while (l < r) { const m = (l + r) >> 1; if (this.a[m] < x) l = m + 1; else r = m; }
        this.a.splice(l, 0, x);
      }
      findMedian() {
        const n = this.a.length, m = n >> 1;
        return n % 2 ? this.a[m] : (this.a[m - 1] + this.a[m]) / 2;
      }
    }
  },
  {
    sr: 299,
    description: 'Given an integer array `nums`, return the running sum of `nums` where `runningSum[i] = sum(nums[0]..nums[i])`.',
    constraints: ['1 <= nums.length <= 1000', '-10^6 <= nums[i] <= 10^6'],
    hints: ['Accumulate `nums[i] += nums[i - 1]` from index `1` to `n - 1`.'],
    executionSpec: { methodName: 'runningSum', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[1, 2, 3, 4]],
      [[1, 1, 1, 1, 1]],
      [[3, 1, 2, 10, 1]],
      [[5]],
      [[-1, -2, -3]],
      [[0, 0, 0]],
      [[10, -10, 10, -10]],
      [[100, 200, 300]],
      [[2, 4, 6, 8]],
      [[-5, 10, -3, 8]],
      [[1, 0, -1]]
    ],
    solve: (nums) => {
      let s = 0;
      return nums.map(x => (s += x));
    }
  },
  {
    sr: 300,
    description: 'A biker starts at altitude `0`. Given an array `gain` of length `n` where `gain[i]` is the net altitude gain from point `i` to `i + 1`, return the highest altitude reached.',
    constraints: ['1 <= gain.length <= 100', '-100 <= gain[i] <= 100'],
    hints: ['Start with `alt = 0` and `best = 0`, add each `gain[i]`, and track `max(best, alt)`.'],
    executionSpec: { methodName: 'largestAltitude', params: [{ name: 'gain', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[-5, 1, 5, 0, -7]],
      [[-4, -3, -2, -1, 4, 3, 2]],
      [[5, 5, 5]],
      [[-1, -2, -3]],
      [[0]],
      [[10]],
      [[-10, 20, -5]],
      [[1, -1, 1, -1]],
      [[3, -2, 4, -5, 1]],
      [[-50, 50]],
      [[2, 3, -1, 4, -10]]
    ],
    solve: (gain) => {
      let cur = 0, best = 0;
      for (const g of gain) { cur += g; best = Math.max(best, cur); }
      return best;
    }
  },
  {
    sr: 301,
    description: 'Given an array of integers `nums`, return the leftmost pivot index where the sum of elements strictly to the left equals the sum of elements strictly to the right (or `-1` if none exists).',
    constraints: ['1 <= nums.length <= 10^4', '-1000 <= nums[i] <= 1000'],
    hints: ['Compute `totalSum`; at index `i`, right sum is `totalSum - leftSum - nums[i]`.'],
    executionSpec: { methodName: 'pivotIndex', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 7, 3, 6, 5, 6]],
      [[1, 2, 3]],
      [[2, 1, -1]],
      [[0]],
      [[-1, -1, -1, -1, -1, 0]],
      [[-1, -1, -1, 0, 1, 1]],
      [[1, 0]],
      [[0, 1]],
      [[5, -5, 5]],
      [[10, 20, 30, 30]],
      [[1, 2, 1]]
    ],
    solve: (nums) => {
      const total = nums.reduce((a, b) => a + b, 0);
      let left = 0;
      for (let i = 0; i < nums.length; i++) {
        if (left === total - left - nums[i]) return i;
        left += nums[i];
      }
      return -1;
    }
  },
  {
    sr: 302,
    description: 'Design `NumArray` initialized with integer array `nums` supporting `sumRange(left, right)` returning the sum of elements between indices `left` and `right` inclusive.',
    constraints: ['1 <= nums.length <= 10^4', '0 <= left <= right < nums.length'],
    hints: ['Precompute a prefix sum array `pref` of length `n + 1`; answer queries in O(1) as `pref[right + 1] - pref[left]`.'],
    executionSpec: {
      mode: 'design',
      className: 'NumArray',
      ctorParams: [{ name: 'nums', type: 'int[]' }],
      methods: [
        { name: 'sumRange', params: [{ name: 'left', type: 'int' }, { name: 'right', type: 'int' }], returnType: 'int' }
      ]
    },
    inputs: [
      [['NumArray', 'sumRange', 'sumRange', 'sumRange'], [[[-2, 0, 3, -5, 2, -1]], [0, 2], [2, 5], [0, 5]]],
      [['NumArray', 'sumRange'], [[[5]], [0, 0]]],
      [['NumArray', 'sumRange', 'sumRange'], [[[1, 2, 3, 4, 5]], [0, 4], [1, 3]]],
      [['NumArray', 'sumRange', 'sumRange'], [[[-1, -2, -3]], [0, 1], [1, 2]]],
      [['NumArray', 'sumRange', 'sumRange'], [[[10, 20, 30, 40]], [0, 0], [3, 3]]],
      [['NumArray', 'sumRange', 'sumRange'], [[[0, 0, 0]], [0, 2], [1, 1]]],
      [['NumArray', 'sumRange', 'sumRange'], [[[4, -4, 4, -4]], [0, 3], [1, 2]]],
      [['NumArray', 'sumRange', 'sumRange'], [[[7, 8, 9]], [0, 1], [0, 2]]],
      [['NumArray', 'sumRange'], [[[100, -50, 25]], [1, 2]]],
      [['NumArray', 'sumRange', 'sumRange'], [[[2, 4, 6, 8, 10]], [2, 4], [0, 1]]],
      [['NumArray', 'sumRange'], [[[-10, 10, -10]], [0, 2]]]
    ],
    solve: class NumArray {
      constructor(nums) {
        this.p = [0];
        for (const x of nums) this.p.push(this.p[this.p.length - 1] + x);
      }
      sumRange(l, r) { return this.p[r + 1] - this.p[l]; }
    }
  },
  {
    sr: 303,
    description: 'Given an integer array `nums`, return an array `answer` such that `answer[i]` equals the product of all elements of `nums` except `nums[i]`, without using division, in O(n) time.',
    constraints: ['2 <= nums.length <= 10^5', '-30 <= nums[i] <= 30'],
    hints: ['Perform a prefix-product pass left-to-right and a suffix-product pass right-to-left directly into `answer`.'],
    executionSpec: { methodName: 'productExceptSelf', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[1, 2, 3, 4]],
      [[-1, 1, 0, -3, 3]],
      [[0, 0]],
      [[2, 3]],
      [[5, 1, 2, 3]],
      [[-1, -1, -1]],
      [[0, 4, 5]],
      [[10, 0, 2, 3]],
      [[1, 1, 1, 1]],
      [[2, 2, 2, 2]],
      [[-2, 3, -4, 5]]
    ],
    solve: (nums) => {
      const n = nums.length, res = new Array(n).fill(1);
      let pref = 1, suf = 1;
      for (let i = 0; i < n; i++) { res[i] = pref; pref *= nums[i]; }
      for (let i = n - 1; i >= 0; i--) { res[i] *= suf; suf *= nums[i]; }
      return res;
    }
  },
  {
    sr: 304,
    description: 'There are `n` flights labeled `1` to `n`. Each `bookings[i] = [first, last, seats]` reserves `seats` on every flight from `first` to `last`. Return an array of length `n` with total seats reserved on each flight.',
    constraints: ['1 <= n <= 2 * 10^4', '1 <= bookings.length <= 2 * 10^4'],
    hints: ['Use a difference array: add `seats` at `first - 1` and subtract `seats` at `last` (if `< n`), then take prefix sums.'],
    executionSpec: { methodName: 'corpFlightBookings', params: [{ name: 'bookings', type: 'int[][]' }, { name: 'n', type: 'int' }], returnType: 'int[]' },
    inputs: [
      [[[1, 2, 10], [2, 3, 20], [2, 5, 25]], 5],
      [[[1, 2, 10], [2, 2, 15]], 2],
      [[[1, 1, 5]], 1],
      [[[1, 3, 4], [2, 4, 6]], 4],
      [[[2, 3, 10]], 4],
      [[[1, 5, 1], [1, 5, 2]], 5],
      [[[3, 3, 7], [1, 2, 3]], 3],
      [[[1, 2, 5], [3, 4, 5]], 4],
      [[[1, 4, 10], [2, 3, -5]], 4],
      [[[1, 1, 100], [3, 3, 200]], 3],
      [[[1, 3, 2], [2, 3, 3], [3, 3, 4]], 3]
    ],
    solve: (bookings, n) => {
      const diff = new Array(n).fill(0);
      for (const [f, l, s] of bookings) {
        diff[f - 1] += s;
        if (l < n) diff[l] -= s;
      }
      for (let i = 1; i < n; i++) diff[i] += diff[i - 1];
      return diff;
    }
  },
  {
    sr: 305,
    description: 'Given `n` non-negative integers representing an elevation map `height` where the width of each bar is `1`, compute how much water it can trap after raining using prefix-max and suffix-max arrays.',
    constraints: ['1 <= height.length <= 2 * 10^4', '0 <= height[i] <= 10^5'],
    hints: ['Water trapped at `i` is `min(leftMax[i], rightMax[i]) - height[i]`.'],
    executionSpec: { methodName: 'trapPrefix', params: [{ name: 'height', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]],
      [[4, 2, 0, 3, 2, 5]],
      [[3, 0, 3]],
      [[1, 2, 3, 4]],
      [[4, 3, 2, 1]],
      [[2, 0, 2]],
      [[0, 0, 0]],
      [[5]],
      [[5, 1, 5]],
      [[3, 1, 2, 1, 4]],
      [[1, 0, 1, 0, 1]]
    ],
    solve: (h) => {
      const n = h.length;
      const l = new Array(n), r = new Array(n);
      l[0] = h[0]; for (let i = 1; i < n; i++) l[i] = Math.max(l[i - 1], h[i]);
      r[n - 1] = h[n - 1]; for (let i = n - 2; i >= 0; i--) r[i] = Math.max(r[i + 1], h[i]);
      let ans = 0;
      for (let i = 0; i < n; i++) ans += Math.min(l[i], r[i]) - h[i];
      return ans;
    }
  },
  {
    sr: 306,
    description: 'Design `NumMatrix` initialized with a 2D integer matrix `matrix`, supporting `sumRegion(row1, col1, row2, col2)` in O(1) time via 2D prefix sums.',
    constraints: ['1 <= m, n <= 200', '0 <= row1 <= row2 < m', '0 <= col1 <= col2 < n'],
    hints: ['Build `(m+1) x (n+1)` prefix matrix `P` and compute submatrix sums with inclusion-exclusion.'],
    executionSpec: {
      mode: 'design',
      className: 'NumMatrix',
      ctorParams: [{ name: 'matrix', type: 'int[][]' }],
      methods: [
        { name: 'sumRegion', params: [{ name: 'row1', type: 'int' }, { name: 'col1', type: 'int' }, { name: 'row2', type: 'int' }, { name: 'col2', type: 'int' }], returnType: 'int' }
      ]
    },
    inputs: [
      [['NumMatrix', 'sumRegion', 'sumRegion', 'sumRegion'], [[[[3, 0, 1, 4, 2], [5, 6, 3, 2, 1], [1, 2, 0, 1, 5], [4, 1, 0, 1, 7], [1, 0, 3, 0, 5]]], [2, 1, 4, 3], [1, 1, 2, 2], [1, 2, 2, 4]]],
      [['NumMatrix', 'sumRegion'], [[[[5]]], [0, 0, 0, 0]]],
      [['NumMatrix', 'sumRegion', 'sumRegion'], [[[[1, 2], [3, 4]]], [0, 0, 1, 1], [0, 1, 1, 1]]],
      [['NumMatrix', 'sumRegion', 'sumRegion'], [[[[-1, -2], [-3, -4]]], [0, 0, 0, 1], [1, 0, 1, 1]]],
      [['NumMatrix', 'sumRegion', 'sumRegion'], [[[[1, 1, 1], [1, 1, 1], [1, 1, 1]]], [0, 0, 2, 2], [1, 1, 2, 2]]],
      [['NumMatrix', 'sumRegion'], [[[[10, 20, 30]]], [0, 1, 0, 2]]],
      [['NumMatrix', 'sumRegion'], [[[[10], [20], [30]]], [1, 0, 2, 0]]],
      [['NumMatrix', 'sumRegion', 'sumRegion'], [[[[2, -1], [3, 4]]], [0, 0, 1, 0], [0, 1, 1, 1]]],
      [['NumMatrix', 'sumRegion'], [[[[0, 0], [0, 0]]], [0, 0, 1, 1]]],
      [['NumMatrix', 'sumRegion'], [[[[1, 2, 3], [4, 5, 6]]], [0, 1, 1, 2]]],
      [['NumMatrix', 'sumRegion'], [[[[7, 8], [9, 10]]], [1, 1, 1, 1]]]
    ],
    solve: class NumMatrix {
      constructor(mat) {
        const m = mat.length, n = mat[0].length;
        this.p = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
        for (let i = 1; i <= m; i++) {
          for (let j = 1; j <= n; j++) {
            this.p[i][j] = mat[i - 1][j - 1] + this.p[i - 1][j] + this.p[i][j - 1] - this.p[i - 1][j - 1];
          }
        }
      }
      sumRegion(r1, c1, r2, c2) {
        return this.p[r2 + 1][c2 + 1] - this.p[r1][c2 + 1] - this.p[r2 + 1][c1] + this.p[r1][c1];
      }
    }
  },
  {
    sr: 307,
    description: 'Given an `m x n` matrix `mat` and an integer `k`, return a matrix `answer` where `answer[i][j]` is the sum of all elements `mat[r][c]` with `i - k <= r <= i + k` and `j - k <= c <= j + k`.',
    constraints: ['1 <= m, n <= 100', '1 <= k <= 100'],
    hints: ['Build a 2D prefix sum array `P` and query clamped rectangle `[max(0, i-k)..min(m-1, i+k)] x [max(0, j-k)..min(n-1, j+k)]`.'],
    executionSpec: { methodName: 'matrixBlockSum', params: [{ name: 'mat', type: 'int[][]' }, { name: 'k', type: 'int' }], returnType: 'int[][]' },
    inputs: [
      [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1],
      [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], 2],
      [[[5]], 1],
      [[[1, 2], [3, 4]], 0],
      [[[1, 2], [3, 4]], 1],
      [[[1, 1, 1], [1, 1, 1]], 1],
      [[[10, -5], [3, 2]], 1],
      [[[2, 4, 6]], 1],
      [[[2], [4], [6]], 1],
      [[[0, 0], [0, 0]], 2],
      [[[1, 2, 3, 4], [5, 6, 7, 8]], 1]
    ],
    solve: (mat, k) => {
      const m = mat.length, n = mat[0].length;
      const p = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
      for (let i = 1; i <= m; i++)
        for (let j = 1; j <= n; j++)
          p[i][j] = mat[i - 1][j - 1] + p[i - 1][j] + p[i][j - 1] - p[i - 1][j - 1];
      const out = Array.from({ length: m }, () => new Array(n).fill(0));
      for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
          const r1 = Math.max(0, i - k), c1 = Math.max(0, j - k);
          const r2 = Math.min(m - 1, i + k), c2 = Math.min(n - 1, j + k);
          out[i][j] = p[r2 + 1][c2 + 1] - p[r1][c2 + 1] - p[r2 + 1][c1] + p[r1][c1];
        }
      }
      return out;
    }
  },
  {
    sr: 308,
    description: 'Given an `m x n` integer matrix `mat` and an integer `k`, return the maximum sum of any `k x k` subgrid inside `mat`.',
    constraints: ['1 <= k <= min(m, n) <= 200', '-10^4 <= mat[i][j] <= 10^4'],
    hints: ['Precompute 2D prefix sums and evaluate every `k x k` window in O(1).'],
    executionSpec: { methodName: 'maxSubgridSumK', params: [{ name: 'mat', type: 'int[][]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[[1, 1, 1, 1, 1], [2, 2, 2, 2, 2], [3, 8, 6, 7, 3], [4, 4, 4, 4, 4], [5, 5, 5, 5, 5]], 3],
      [[[1, 2], [3, 4]], 2],
      [[[1, 2], [3, 4]], 1],
      [[[-1, -2], [-3, -4]], 1],
      [[[-1, -2], [-3, -4]], 2],
      [[[5]], 1],
      [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], 2],
      [[[9, 8, 7], [6, 5, 4], [3, 2, 1]], 2],
      [[[0, -1, 2], [3, 4, -5], [6, 7, 8]], 2],
      [[[10, 10, 1], [10, 10, 1], [1, 1, 1]], 2],
      [[[1, -1, 1], [-1, 1, -1], [1, -1, 1]], 2]
    ],
    solve: (mat, k) => {
      const m = mat.length, n = mat[0].length;
      const p = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
      for (let i = 1; i <= m; i++)
        for (let j = 1; j <= n; j++)
          p[i][j] = mat[i - 1][j - 1] + p[i - 1][j] + p[i][j - 1] - p[i - 1][j - 1];
      let best = -Infinity;
      for (let i = k; i <= m; i++) {
        for (let j = k; j <= n; j++) {
          best = Math.max(best, p[i][j] - p[i - k][j] - p[i][j - k] + p[i - k][j - k]);
        }
      }
      return best;
    }
  }
];
