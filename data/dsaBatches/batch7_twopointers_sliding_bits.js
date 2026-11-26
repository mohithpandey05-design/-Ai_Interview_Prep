/**
 * Batch 7 (sr 309..348): Two Pointers & Sliding Window, Bit Manipulation
 * Each problem includes >= 11 verified test cases and a reference solver.
 */

module.exports = [
  {
    sr: 309,
    description: 'Given an integer array `nums`, move all `0`s to the end of it while maintaining the relative order of the non-zero elements in-place.',
    constraints: ['1 <= nums.length <= 10^4', '-2^31 <= nums[i] <= 2^31 - 1'],
    hints: ['Keep a slow write pointer `w = 0`; swap `nums[w]` with `nums[r]` whenever `nums[r] != 0` and increment `w`.'],
    executionSpec: { mode: 'in_place', methodName: 'moveZeroes', params: [{ name: 'nums', type: 'int[]' }], returnType: 'void' },
    inputs: [
      [[0, 1, 0, 3, 12]],
      [[0]],
      [[1, 2, 3]],
      [[0, 0, 1]],
      [[4, 0, 5, 0, 0, 6]],
      [[-1, 0, -2, 0]],
      [[0, 0, 0]],
      [[1]],
      [[2, 1]],
      [[0, 1, 0]],
      [[10, 0, 20, 30, 0]]
    ],
    solve: (nums) => {
      let w = 0;
      for (let r = 0; r < nums.length; r++) {
        if (nums[r] !== 0) { [nums[w], nums[r]] = [nums[r], nums[w]]; w++; }
      }
    }
  },
  {
    sr: 310,
    description: 'Given a string `s`, return `true` if it is a palindrome after converting all uppercase letters into lowercase and removing all non-alphanumeric characters, otherwise `false`.',
    constraints: ['1 <= s.length <= 2 * 10^5'],
    hints: ['Use two pointers `l = 0`, `r = s.length - 1`, skipping non-alphanumeric characters and comparing lowercased characters.'],
    executionSpec: { methodName: 'isPalindrome', params: [{ name: 's', type: 'string' }], returnType: 'bool' },
    inputs: [
      ['A man, a plan, a canal: Panama'],
      ['race a car'],
      [' '],
      ['0P'],
      ['Madam'],
      ['No lemon, no melon!'],
      ['ab_a'],
      ['12321'],
      ['1231'],
      ['Was it a car or a cat I saw?'],
      ['a.']
    ],
    solve: (s) => {
      const c = s.toLowerCase().replace(/[^a-z0-9]/g, '');
      let l = 0, r = c.length - 1;
      while (l < r) if (c[l++] !== c[r--]) return false;
      return true;
    }
  },
  {
    sr: 311,
    description: 'Given a 1-indexed sorted array `numbers` and an integer `target`, find two numbers that add up to `target` and return their 1-based indices `[index1, index2]`.',
    constraints: ['2 <= numbers.length <= 3 * 10^4', 'Exactly one solution exists'],
    hints: ['Place `l` at start and `r` at end; increment `l` if sum < target, decrement `r` if sum > target.'],
    executionSpec: { methodName: 'twoSumII', params: [{ name: 'numbers', type: 'int[]' }, { name: 'target', type: 'int' }], returnType: 'int[]' },
    inputs: [
      [[2, 7, 11, 15], 9],
      [[2, 3, 4], 6],
      [[-1, 0], -1],
      [[1, 2, 3, 4, 4, 9, 56, 90], 8],
      [[5, 25, 75], 100],
      [[-10, -5, 0, 5, 10], 0],
      [[1, 3, 5, 7], 10],
      [[0, 0, 3, 4], 0],
      [[1, 2], 3],
      [[-3, -1, 0, 2, 4], 1],
      [[10, 20, 30, 40], 50]
    ],
    solve: (nums, target) => {
      let l = 0, r = nums.length - 1;
      while (l < r) {
        const s = nums[l] + nums[r];
        if (s === target) return [l + 1, r + 1];
        if (s < target) l++; else r--;
      }
      return [];
    }
  },
  {
    sr: 312,
    description: 'Given an array `nums` containing only `0`, `1`, and `2`, sort it in-place in a single pass using the Dutch National Flag algorithm.',
    constraints: ['1 <= nums.length <= 300', 'nums[i] is 0, 1, or 2'],
    hints: ['Maintain `low`, `mid`, `high` pointers: swap `0` to `low`, advance `mid` on `1`, swap `2` to `high`.'],
    executionSpec: { mode: 'in_place', methodName: 'sortColors', params: [{ name: 'nums', type: 'int[]' }], returnType: 'void' },
    inputs: [
      [[2, 0, 2, 1, 1, 0]],
      [[2, 0, 1]],
      [[0]],
      [[1]],
      [[2]],
      [[2, 2, 1, 1, 0, 0]],
      [[0, 1, 2]],
      [[1, 0, 2, 1, 0]],
      [[2, 1, 0, 2, 1, 0]],
      [[0, 0, 0]],
      [[1, 2, 0, 1]]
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
    sr: 313,
    description: 'Given an integer array `height` of length `n`, find two lines that together with the x-axis form a container holding the maximum amount of water.',
    constraints: ['2 <= height.length <= 10^5', '0 <= height[i] <= 10^4'],
    hints: ['Start with `l = 0, r = n - 1` and always advance the pointer at the shorter line.'],
    executionSpec: { methodName: 'maxArea', params: [{ name: 'height', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 8, 6, 2, 5, 4, 8, 3, 7]],
      [[1, 1]],
      [[4, 3, 2, 1, 4]],
      [[1, 2, 1]],
      [[0, 2]],
      [[2, 3, 4, 5, 18, 17, 6]],
      [[10, 9, 8, 7, 6]],
      [[1, 2, 3, 4, 5]],
      [[5, 5, 5, 5]],
      [[1, 8, 100, 2, 100, 4, 8, 3, 7]],
      [[3, 9, 3, 4, 7, 2, 12, 6]]
    ],
    solve: (h) => {
      let l = 0, r = h.length - 1, best = 0;
      while (l < r) {
        best = Math.max(best, Math.min(h[l], h[r]) * (r - l));
        if (h[l] < h[r]) l++; else r--;
      }
      return best;
    }
  },
  {
    sr: 314,
    description: 'Given an integer array `nums`, return all unique triplets `[nums[i], nums[j], nums[k]]` such that `i != j != k` and `nums[i] + nums[j] + nums[k] == 0`.',
    constraints: ['3 <= nums.length <= 3000', '-10^5 <= nums[i] <= 10^5'],
    hints: ['Sort `nums`, fix `i` (skipping duplicate `nums[i]`), then run two pointers `l = i + 1, r = n - 1`.'],
    executionSpec: { methodName: 'threeSum', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int[][]', judgeMode: 'unordered_nested' },
    inputs: [
      [[-1, 0, 1, 2, -1, -4]],
      [[0, 1, 1]],
      [[0, 0, 0]],
      [[0, 0, 0, 0]],
      [[-2, 0, 1, 1, 2]],
      [[-1, 0, 1, 0]],
      [[1, 2, -2, -1]],
      [[-4, -2, -2, -2, 0, 1, 2, 2, 2, 3, 3, 4, 4, 6, 6]],
      [[-5, 1, 4, -2, 2, 0]],
      [[3, 0, -2, -1, 1, 2]],
      [[-1, -1, 2]]
    ],
    solve: (nums) => {
      const a = [...nums].sort((x, y) => x - y), res = [];
      for (let i = 0; i < a.length - 2; i++) {
        if (i > 0 && a[i] === a[i - 1]) continue;
        let l = i + 1, r = a.length - 1;
        while (l < r) {
          const s = a[i] + a[l] + a[r];
          if (s === 0) {
            res.push([a[i], a[l], a[r]]);
            while (l < r && a[l] === a[l + 1]) l++;
            while (l < r && a[r] === a[r - 1]) r--;
            l++; r--;
          } else if (s < 0) l++; else r--;
        }
      }
      return res;
    }
  },
  {
    sr: 315,
    description: 'Given an integer array `nums` and an integer `k`, find a contiguous subarray of length `k` that has the maximum average value and return this value.',
    constraints: ['1 <= k <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    hints: ['Maintain a sliding window sum of size `k`; slide across `nums` and divide the maximum window sum by `k`.'],
    executionSpec: { methodName: 'findMaxAverage', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'double', judgeMode: 'float_tol' },
    inputs: [
      [[1, 12, -5, -6, 50, 3], 4],
      [[5], 1],
      [[-1], 1],
      [[0, 4, 0, 3, 2], 1],
      [[4, 0, 4, 3, 3], 5],
      [[1, 2, 3, 4, 5], 2],
      [[-5, -2, -1, -3], 2],
      [[10, -10, 10, -10], 2],
      [[7, 4, 2, 8, 1, 9], 3],
      [[3, 3, 4, 3, 0], 3],
      [[100, 200, 300], 3]
    ],
    solve: (nums, k) => {
      let s = 0;
      for (let i = 0; i < k; i++) s += nums[i];
      let best = s;
      for (let i = k; i < nums.length; i++) { s += nums[i] - nums[i - k]; best = Math.max(best, s); }
      return best / k;
    }
  },
  {
    sr: 316,
    description: 'Given an array of integers `arr` and an integer `k`, return the maximum sum of any contiguous subarray of size `k`.',
    constraints: ['1 <= k <= arr.length <= 10^5'],
    hints: ['Compute sum of first `k` elements, then slide by adding `arr[i]` and subtracting `arr[i - k]`.'],
    executionSpec: { methodName: 'maximumSumSubarray', params: [{ name: 'arr', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[100, 200, 300, 400], 2],
      [[100, 200, 300, 400], 4],
      [[100, 200, 300, 400], 1],
      [[1, 4, 2, 10, 23, 3, 1, 0, 20], 4],
      [[-5, -2, -1, -3], 2],
      [[5], 1],
      [[2, 1, 5, 1, 3, 2], 3],
      [[2, 3, 4, 1, 5], 2],
      [[10, -5, 10, -5, 10], 3],
      [[0, 0, 0], 2],
      [[7, 8, 9, 1, 2], 2]
    ],
    solve: (arr, k) => {
      let s = 0;
      for (let i = 0; i < k; i++) s += arr[i];
      let best = s;
      for (let i = k; i < arr.length; i++) { s += arr[i] - arr[i - k]; best = Math.max(best, s); }
      return best;
    }
  },
  {
    sr: 317,
    description: 'Given an integer array `arr`, `k`, and `threshold`, return the number of subarrays of size `k` whose average is greater than or equal to `threshold`.',
    constraints: ['1 <= k <= arr.length <= 10^5', '0 <= threshold <= 10^4'],
    hints: ['Check whether the sliding window sum of size `k` is `>= k * threshold`.'],
    executionSpec: { methodName: 'numOfSubarrays', params: [{ name: 'arr', type: 'int[]' }, { name: 'k', type: 'int' }, { name: 'threshold', type: 'int' }], returnType: 'int' },
    inputs: [
      [[2, 2, 2, 2, 5, 5, 5, 8], 3, 4],
      [[11, 13, 17, 23, 29, 31, 7, 5, 2, 3], 3, 5],
      [[1, 1, 1], 2, 2],
      [[5, 5, 5], 1, 5],
      [[4, 4, 4, 4], 4, 4],
      [[1, 2, 3, 4, 5], 2, 3],
      [[0, 0, 0], 2, 0],
      [[10, 20, 30], 2, 15],
      [[7, 7, 7, 7], 2, 8],
      [[3, 6, 9, 12], 2, 7],
      [[1, 5, 2, 6, 3], 2, 4]
    ],
    solve: (arr, k, th) => {
      let s = 0, need = k * th, ans = 0;
      for (let i = 0; i < k; i++) s += arr[i];
      if (s >= need) ans++;
      for (let i = k; i < arr.length; i++) { s += arr[i] - arr[i - k]; if (s >= need) ans++; }
      return ans;
    }
  },
  {
    sr: 318,
    description: 'Given an integer array `cards` where `cards[i]` represents the value of the `i`-th card, return the minimum number of consecutive cards you must pick up to have a pair of matching cards, or `-1` if impossible.',
    constraints: ['1 <= cards.length <= 10^5', '0 <= cards[i] <= 10^6'],
    hints: ['Store the last seen index of each card value; whenever `cards[i]` repeats, update `min(ans, i - last[val] + 1)`.'],
    executionSpec: { methodName: 'minimumCardPickup', params: [{ name: 'cards', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[3, 4, 2, 3, 4, 7]],
      [[1, 0, 5, 3]],
      [[1, 1]],
      [[9]],
      [[1, 2, 3, 1, 2, 3]],
      [[1, 2, 1, 1]],
      [[5, 6, 7, 8, 5]],
      [[0, 0, 0]],
      [[10, 20, 30, 40, 20]],
      [[7, 8, 9, 10]],
      [[2, 3, 4, 4, 2]]
    ],
    solve: (cards) => {
      const last = new Map();
      let best = Infinity;
      for (let i = 0; i < cards.length; i++) {
        if (last.has(cards[i])) best = Math.min(best, i - last.get(cards[i]) + 1);
        last.set(cards[i], i);
      }
      return best === Infinity ? -1 : best;
    }
  },
  {
    sr: 319,
    description: 'Given an integer array `cardPoints` and an integer `k`, in one step you can take one card from either the beginning or end of the row. Return the maximum score you can obtain by taking `k` cards.',
    constraints: ['1 <= k <= cardPoints.length <= 10^5'],
    hints: ['Maximize `sum(first k)` and slide by swapping out cards from the left end for cards from the right end (or minimize the middle `n - k` subarray sum).'],
    executionSpec: { methodName: 'maxScore', params: [{ name: 'cardPoints', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 2, 3, 4, 5, 6, 1], 3],
      [[2, 2, 2], 2],
      [[9, 7, 7, 9, 7, 7, 9], 7],
      [[1, 1000, 1], 1],
      [[1, 79, 80, 1, 1, 1, 200, 1], 3],
      [[10, 20, 30], 1],
      [[10, 20, 30], 2],
      [[5, 1, 1, 1, 5], 2],
      [[100, 1, 2, 3], 2],
      [[4, 2, 1, 3, 5], 3],
      [[7], 1]
    ],
    solve: (pts, k) => {
      let cur = 0;
      for (let i = 0; i < k; i++) cur += pts[i];
      let best = cur, n = pts.length;
      for (let i = 1; i <= k; i++) {
        cur += pts[n - i] - pts[k - i];
        best = Math.max(best, cur);
      }
      return best;
    }
  },
  {
    sr: 320,
    description: 'Given two strings `s` and `p`, return an array of all start indices of `p`\'s anagrams in `s`.',
    constraints: ['1 <= s.length, p.length <= 3 * 10^4', 'Lowercase English letters'],
    hints: ['Maintain a fixed-size sliding window of length `p.length` and compare 26-letter frequency arrays.'],
    executionSpec: { methodName: 'findAnagrams', params: [{ name: 's', type: 'string' }, { name: 'p', type: 'string' }], returnType: 'int[]', judgeMode: 'unordered_array' },
    inputs: [
      ['cbaebabacd', 'abc'],
      ['abab', 'ab'],
      ['a', 'ab'],
      ['aaaaa', 'aa'],
      ['abcdef', 'xyz'],
      ['listen', 'silent'],
      ['baa', 'aa'],
      ['abacbabc', 'abc'],
      ['x', 'x'],
      ['abca', 'abc'],
      ['zzzyzz', 'zz']
    ],
    solve: (s, p) => {
      const res = [];
      if (s.length < p.length) return res;
      const pc = new Array(26).fill(0), sc = new Array(26).fill(0);
      for (let i = 0; i < p.length; i++) { pc[p.charCodeAt(i) - 97]++; sc[s.charCodeAt(i) - 97]++; }
      const eq = () => pc.every((v, i) => v === sc[i]);
      if (eq()) res.push(0);
      for (let i = p.length; i < s.length; i++) {
        sc[s.charCodeAt(i) - 97]++;
        sc[s.charCodeAt(i - p.length) - 97]--;
        if (eq()) res.push(i - p.length + 1);
      }
      return res;
    }
  },
  {
    sr: 321,
    description: 'Given two strings `s1` and `s2`, return `true` if `s2` contains any permutation of `s1`, otherwise `false`.',
    constraints: ['1 <= s1.length, s2.length <= 10^4', 'Lowercase English letters'],
    hints: ['Slide a window of length `s1.length` across `s2` tracking character counts of `26` letters.'],
    executionSpec: { methodName: 'checkInclusion', params: [{ name: 's1', type: 'string' }, { name: 's2', type: 'string' }], returnType: 'bool' },
    inputs: [
      ['ab', 'eidbaooo'],
      ['ab', 'eidboaoo'],
      ['adc', 'dcda'],
      ['hello', 'ooolleoooleh'],
      ['a', 'a'],
      ['ab', 'a'],
      ['abc', 'bbbca'],
      ['xyz', 'zyx'],
      ['aab', 'baaa'],
      ['code', 'decoding'],
      ['test', 'settling']
    ],
    solve: (s1, s2) => {
      if (s1.length > s2.length) return false;
      const c1 = new Array(26).fill(0), c2 = new Array(26).fill(0);
      for (let i = 0; i < s1.length; i++) { c1[s1.charCodeAt(i) - 97]++; c2[s2.charCodeAt(i) - 97]++; }
      const eq = () => c1.every((v, i) => v === c2[i]);
      if (eq()) return true;
      for (let i = s1.length; i < s2.length; i++) {
        c2[s2.charCodeAt(i) - 97]++;
        c2[s2.charCodeAt(i - s1.length) - 97]--;
        if (eq()) return true;
      }
      return false;
    }
  },
  {
    sr: 322,
    description: 'Given an array of positive integers `nums` and a positive integer `target`, return the minimal length of a subarray whose sum is greater than or equal to `target`, or `0` if none exists.',
    constraints: ['1 <= target <= 10^9', '1 <= nums.length <= 10^5', '1 <= nums[i] <= 10^4'],
    hints: ['Expand right pointer `r` to reach `>= target`, then shrink left pointer `l` while keeping sum `>= target`.'],
    executionSpec: { methodName: 'minSubArrayLen', params: [{ name: 'target', type: 'int' }, { name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [7, [2, 3, 1, 2, 4, 3]],
      [4, [1, 4, 4]],
      [11, [1, 1, 1, 1, 1, 1, 1, 1]],
      [15, [1, 2, 3, 4, 5]],
      [15, [5, 1, 3, 5, 10, 7, 4, 9, 2, 8]],
      [10, [10]],
      [100, [1, 2, 3]],
      [5, [2, 3, 1, 1, 1, 1, 1]],
      [6, [1, 2, 3]],
      [3, [1, 1, 1, 1]],
      [8, [4, 4, 4]]
    ],
    solve: (target, nums) => {
      let l = 0, sum = 0, best = Infinity;
      for (let r = 0; r < nums.length; r++) {
        sum += nums[r];
        while (sum >= target) { best = Math.min(best, r - l + 1); sum -= nums[l++]; }
      }
      return best === Infinity ? 0 : best;
    }
  },
  {
    sr: 323,
    description: 'Given a string `s`, find the length of the longest substring without duplicate characters.',
    constraints: ['0 <= s.length <= 5 * 10^4'],
    hints: ['Track the last seen index of each character; advance `l = max(l, last[c] + 1)` on repeat.'],
    executionSpec: { methodName: 'lengthOfLongestSubstring', params: [{ name: 's', type: 'string' }], returnType: 'int' },
    inputs: [
      ['abcabcbb'],
      ['bbbbb'],
      ['pwwkew'],
      [''],
      [' '],
      ['au'],
      ['dvdf'],
      ['abba'],
      ['tmmzuxt'],
      ['abcdefg'],
      ['aabacbebebe']
    ],
    solve: (s) => {
      const m = new Map();
      let l = 0, best = 0;
      for (let r = 0; r < s.length; r++) {
        if (m.has(s[r])) l = Math.max(l, m.get(s[r]) + 1);
        m.set(s[r], r);
        best = Math.max(best, r - l + 1);
      }
      return best;
    }
  },
  {
    sr: 324,
    description: 'Given a string `s` of uppercase English letters and an integer `k`, you can replace at most `k` characters. Return the length of the longest substring containing the same letter after at most `k` replacements.',
    constraints: ['1 <= s.length <= 10^5', '0 <= k <= s.length'],
    hints: ['Track `maxFreq` in the current window `[l..r]`; shrink `l` whenever `(r - l + 1) - maxFreq > k`.'],
    executionSpec: { methodName: 'characterReplacement', params: [{ name: 's', type: 'string' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      ['ABAB', 2],
      ['AABABBA', 1],
      ['AAAA', 0],
      ['ABCDE', 1],
      ['ABBB', 2],
      ['BAAAB', 2],
      ['KRSCDCSONAJNHLBMDQGIFCPEKPOHQIHLTDIQGEKLRLCQNBOHNDQGHJPNDQPERNFSSSRDEQLFPCCCARFMDLHADJADAGNNSBNCJQOF', 4],
      ['A', 0],
      ['ABABAB', 0],
      ['AAABBB', 2],
      ['XYZXYZ', 2]
    ],
    solve: (s, k) => {
      const cnt = new Array(26).fill(0);
      let l = 0, maxF = 0, best = 0;
      for (let r = 0; r < s.length; r++) {
        maxF = Math.max(maxF, ++cnt[s.charCodeAt(r) - 65]);
        while (r - l + 1 - maxF > k) cnt[s.charCodeAt(l++) - 65]--;
        best = Math.max(best, r - l + 1);
      }
      return best;
    }
  },
  {
    sr: 325,
    description: 'Given a binary array `nums` and an integer `k`, return the maximum number of consecutive `1`s in the array if you can flip at most `k` `0`s.',
    constraints: ['1 <= nums.length <= 10^5', '0 <= k <= nums.length'],
    hints: ['Expand `r` counting zeros in the window; while `zeros > k`, advance `l`.'],
    executionSpec: { methodName: 'longestOnes', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2],
      [[0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1], 3],
      [[0, 0, 0, 0], 0],
      [[0, 0, 0, 0], 2],
      [[1, 1, 1, 1], 0],
      [[1, 0, 1, 0, 1], 1],
      [[0, 1, 1, 0, 1], 1],
      [[1], 0],
      [[0], 1],
      [[1, 0, 0, 1, 1, 0, 1], 2],
      [[0, 1, 0, 1, 0], 3]
    ],
    solve: (nums, k) => {
      let l = 0, z = 0, best = 0;
      for (let r = 0; r < nums.length; r++) {
        if (nums[r] === 0) z++;
        while (z > k) if (nums[l++] === 0) z--;
        best = Math.max(best, r - l + 1);
      }
      return best;
    }
  },
  {
    sr: 326,
    description: 'You have a row of trees `fruits` where `fruits[i]` is the type of fruit the `i`-th tree produces. With two baskets (each holding one fruit type), return the maximum number of fruits you can pick from a contiguous range.',
    constraints: ['1 <= fruits.length <= 10^5'],
    hints: ['Find the longest contiguous subarray containing at most `2` distinct values using a sliding window map.'],
    executionSpec: { methodName: 'totalFruit', params: [{ name: 'fruits', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 2, 1]],
      [[0, 1, 2, 2]],
      [[1, 2, 3, 2, 2]],
      [[3, 3, 3, 1, 2, 1, 1, 2, 3, 3, 4]],
      [[1]],
      [[1, 1, 1, 1]],
      [[1, 2, 3, 4]],
      [[1, 0, 1, 4, 1, 4, 1, 2, 3]],
      [[2, 2, 1, 2, 3]],
      [[4, 5, 4, 5, 6]],
      [[0, 0, 1, 1, 2, 2]]
    ],
    solve: (fruits) => {
      const m = new Map();
      let l = 0, best = 0;
      for (let r = 0; r < fruits.length; r++) {
        m.set(fruits[r], (m.get(fruits[r]) || 0) + 1);
        while (m.size > 2) {
          const v = fruits[l++];
          if (m.get(v) === 1) m.delete(v); else m.set(v, m.get(v) - 1);
        }
        best = Math.max(best, r - l + 1);
      }
      return best;
    }
  },
  {
    sr: 327,
    description: 'Given an array of positive integers `nums`, erase a subarray containing unique elements. Return the maximum sum of such a unique-element subarray.',
    constraints: ['1 <= nums.length <= 10^5', '1 <= nums[i] <= 10^4'],
    hints: ['Keep a set (or count) of elements in the current window `[l..r]` along with its running sum; shrink `l` until `nums[r]` is unique.'],
    executionSpec: { methodName: 'maximumUniqueSubarray', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[4, 2, 4, 5, 6]],
      [[5, 2, 1, 2, 5, 2, 1, 2, 5]],
      [[1]],
      [[1, 1, 1, 1]],
      [[1, 2, 3, 4, 5]],
      [[10, 20, 10, 30]],
      [[3, 4, 5, 3, 6]],
      [[100, 1, 100, 2]],
      [[2, 2, 3, 4, 4]],
      [[7, 8, 9, 7, 10]],
      [[5, 4, 3, 2, 1]]
    ],
    solve: (nums) => {
      const s = new Set();
      let l = 0, sum = 0, best = 0;
      for (let r = 0; r < nums.length; r++) {
        while (s.has(nums[r])) { s.delete(nums[l]); sum -= nums[l++]; }
        s.add(nums[r]); sum += nums[r];
        best = Math.max(best, sum);
      }
      return best;
    }
  },
  {
    sr: 328,
    description: 'Given a string `s` consisting only of characters `a`, `b`, and `c`, return the number of substrings containing at least one occurrence of all three characters `a`, `b`, and `c`.',
    constraints: ['3 <= s.length <= 5 * 10^4'],
    hints: ['Track the most recent index of `a`, `b`, and `c`. At index `i`, add `1 + min(lastA, lastB, lastC)` when all three have appeared.'],
    executionSpec: { methodName: 'numberOfSubstrings', params: [{ name: 's', type: 'string' }], returnType: 'int' },
    inputs: [
      ['abcabc'],
      ['aaacb'],
      ['abc'],
      ['aaa'],
      ['abab'],
      ['abccba'],
      ['acbbcac'],
      ['bbacba'],
      ['abcabcabc'],
      ['ccccba'],
      ['aabbcc']
    ],
    solve: (s) => {
      const last = [-1, -1, -1];
      let ans = 0;
      for (let i = 0; i < s.length; i++) {
        last[s.charCodeAt(i) - 97] = i;
        ans += 1 + Math.min(...last);
      }
      return ans;
    }
  },
  {
    sr: 329,
    description: 'Given a binary array `nums` and an integer `goal`, return the number of non-empty subarrays with a sum equal to `goal`.',
    constraints: ['1 <= nums.length <= 3 * 10^4', '0 <= goal <= nums.length'],
    hints: ['Compute `atMost(goal) - atMost(goal - 1)` via sliding window (or prefix sum frequency map).'],
    executionSpec: { methodName: 'numSubarraysWithSum', params: [{ name: 'nums', type: 'int[]' }, { name: 'goal', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 0, 1, 0, 1], 2],
      [[0, 0, 0, 0, 0], 0],
      [[1, 1, 1], 2],
      [[1, 0, 1], 1],
      [[0, 1, 0], 0],
      [[1], 1],
      [[0], 1],
      [[1, 1, 0, 1, 0], 3],
      [[0, 1, 1, 0], 2],
      [[1, 0, 0, 1], 1],
      [[1, 1, 1, 1], 0]
    ],
    solve: (nums, goal) => {
      const m = new Map([[0, 1]]);
      let s = 0, ans = 0;
      for (const x of nums) { s += x; ans += m.get(s - goal) || 0; m.set(s, (m.get(s) || 0) + 1); }
      return ans;
    }
  },
  {
    sr: 330,
    description: 'Given an array of integers `nums` and an integer `k`, a contiguous subarray is called nice if there are `k` odd numbers in it. Return the number of nice subarrays.',
    constraints: ['1 <= nums.length <= 5 * 10^4', '1 <= k <= nums.length'],
    hints: ['Replace each number with `x % 2` and count subarrays with sum equal to `k` (`atMost(k) - atMost(k - 1)`).'],
    executionSpec: { methodName: 'numberOfSubarrays', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 1, 2, 1, 1], 3],
      [[2, 4, 6], 1],
      [[2, 2, 2, 1, 2, 2, 1, 2, 2, 2], 2],
      [[1], 1],
      [[1, 3, 5], 2],
      [[2, 1, 2], 1],
      [[1, 2, 3, 4, 5], 2],
      [[1, 1, 1, 1], 4],
      [[2, 4, 1, 6, 8], 1],
      [[3, 2, 1, 4, 5], 1],
      [[1, 2, 1, 2, 1], 2]
    ],
    solve: (nums, k) => {
      const m = new Map([[0, 1]]);
      let s = 0, ans = 0;
      for (const x of nums) { s += x & 1; ans += m.get(s - k) || 0; m.set(s, (m.get(s) || 0) + 1); }
      return ans;
    }
  },
  {
    sr: 331,
    description: 'Given an integer array `nums` and an integer `k`, return the number of good subarrays of `nums` (subarrays with exact count of distinct integers equal to `k`).',
    constraints: ['1 <= k <= nums.length <= 2 * 10^4'],
    hints: ['Use the exact-k trick: `subarraysWithAtMostK(nums, k) - subarraysWithAtMostK(nums, k - 1)`.'],
    executionSpec: { methodName: 'subarraysWithKDistinct', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[1, 2, 1, 2, 3], 2],
      [[1, 2, 1, 3, 4], 3],
      [[1, 1, 1], 1],
      [[1, 2, 3], 1],
      [[1, 2, 3], 3],
      [[1, 2, 1, 2], 2],
      [[2, 1, 2, 1, 2], 2],
      [[1], 1],
      [[1, 2, 3, 4, 5], 2],
      [[4, 4, 5, 5, 6], 2],
      [[1, 2, 2, 3, 1], 3]
    ],
    solve: (nums, k) => {
      const atMost = (K) => {
        if (K <= 0) return 0;
        const m = new Map();
        let l = 0, res = 0;
        for (let r = 0; r < nums.length; r++) {
          m.set(nums[r], (m.get(nums[r]) || 0) + 1);
          while (m.size > K) {
            const v = nums[l++];
            if (m.get(v) === 1) m.delete(v); else m.set(v, m.get(v) - 1);
          }
          res += r - l + 1;
        }
        return res;
      };
      return atMost(k) - atMost(k - 1);
    }
  },
  {
    sr: 332,
    description: 'Given strings `s1` and `s2`, return the minimum contiguous substring of `s1` such that `s2` is a subsequence of that substring (leftmost if tied, or `""` if none).',
    constraints: ['1 <= s1.length <= 2 * 10^4', '1 <= s2.length <= 100'],
    hints: ['Two-pointer forward-backward scan: match `s2` forward in `s1`, then backtrack from the match end to tighten the window start.'],
    executionSpec: { methodName: 'minWindowSubsequence', params: [{ name: 's1', type: 'string' }, { name: 's2', type: 'string' }], returnType: 'string' },
    inputs: [
      ['abcdebdde', 'bde'],
      ['jmeqksfrsdcmsiwvaovztaqenprpvnbstl', 'u'],
      ['geeksforgeeks', 'eksrg'],
      ['abcd', 'ad'],
      ['abacabad', 'bad'],
      ['abc', 'abc'],
      ['xyz', 'abc'],
      ['bcbde', 'bde'],
      ['aaaabaaaa', 'ab'],
      ['fgrqsqsnodwmxzkzxwqegkndaa', 'fnok'],
      ['abdebcde', 'bde']
    ],
    solve: (s1, s2) => {
      let i = 0, j = 0, bestLen = Infinity, bestStart = -1;
      while (i < s1.length) {
        if (s1[i] === s2[j]) {
          j++;
          if (j === s2.length) {
            const end = i;
            j--;
            while (j >= 0) { if (s1[i] === s2[j]) j--; i--; }
            i++;
            j = 0;
            if (end - i + 1 < bestLen) { bestLen = end - i + 1; bestStart = i; }
          }
        }
        i++;
      }
      return bestStart === -1 ? '' : s1.slice(bestStart, bestStart + bestLen);
    }
  },
  {
    sr: 333,
    description: 'Given two strings `s` and `t`, return the minimum window substring of `s` such that every character in `t` (including duplicates) is included in the window, or `""` if none exists.',
    constraints: ['1 <= s.length, t.length <= 10^5'],
    hints: ['Use a frequency map of needed characters from `t` and a `missing` counter; shrink `l` whenever `missing == 0`.'],
    executionSpec: { methodName: 'minWindow', params: [{ name: 's', type: 'string' }, { name: 't', type: 'string' }], returnType: 'string' },
    inputs: [
      ['ADOBECODEBANC', 'ABC'],
      ['a', 'a'],
      ['a', 'aa'],
      ['ab', 'b'],
      ['ab', 'a'],
      ['bba', 'ab'],
      ['cabwefgewcwaefgcf', 'cae'],
      ['aaflslflsldkalskaaa', 'aaa'],
      ['abc', 'cba'],
      ['xyz', 'w'],
      ['ADOBECODEBANC', 'ABCC']
    ],
    solve: (s, t) => {
      const need = new Map();
      for (const c of t) need.set(c, (need.get(c) || 0) + 1);
      let req = need.size, l = 0, bestLen = Infinity, bestL = 0;
      const win = new Map();
      for (let r = 0; r < s.length; r++) {
        const c = s[r];
        win.set(c, (win.get(c) || 0) + 1);
        if (need.has(c) && win.get(c) === need.get(c)) req--;
        while (req === 0) {
          if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
          const lc = s[l++];
          win.set(lc, win.get(lc) - 1);
          if (need.has(lc) && win.get(lc) < need.get(lc)) req++;
        }
      }
      return bestLen === Infinity ? '' : s.slice(bestL, bestL + bestLen);
    }
  },
  {
    sr: 334,
    description: 'Given a non-negative integer `n` and a 0-based bit index `k`, return `true` if the `k`-th bit of `n` is set (`1`), otherwise `false`.',
    constraints: ['0 <= n <= 10^9', '0 <= k <= 30'],
    hints: ['Check `(n & (1 << k)) !== 0` (or `((n >> k) & 1) === 1`).'],
    executionSpec: { methodName: 'checkKthBit', params: [{ name: 'n', type: 'int' }, { name: 'k', type: 'int' }], returnType: 'bool' },
    inputs: [
      [4, 0],
      [4, 2],
      [500, 3],
      [5, 0],
      [5, 1],
      [5, 2],
      [0, 0],
      [1, 0],
      [8, 3],
      [15, 2],
      [16, 4]
    ],
    solve: (n, k) => ((n >> k) & 1) === 1
  },
  {
    sr: 335,
    description: 'Given a positive integer `n`, return `true` if `n` is odd, otherwise `false`, using bitwise operators.',
    constraints: ['0 <= n <= 10^9'],
    hints: ['The least significant bit `(n & 1)` is `1` iff `n` is odd.'],
    executionSpec: { methodName: 'isOdd', params: [{ name: 'n', type: 'int' }], returnType: 'bool' },
    inputs: [[15], [44], [0], [1], [2], [99], [100], [7], [8], [1000001], [2048]],
    solve: (n) => (n & 1) === 1
  },
  {
    sr: 336,
    description: 'Given an integer `n`, return `true` if it is a power of two (`n == 2^x`), otherwise `false`.',
    constraints: ['-2^31 <= n <= 2^31 - 1'],
    hints: ['A positive integer `n` is a power of two iff `(n & (n - 1)) === 0`.'],
    executionSpec: { methodName: 'isPowerOfTwo', params: [{ name: 'n', type: 'int' }], returnType: 'bool' },
    inputs: [[1], [16], [3], [0], [-16], [2], [4], [6], [1024], [1023], [64]],
    solve: (n) => n > 0 && (n & (n - 1)) === 0
  },
  {
    sr: 337,
    description: 'Given a positive integer `n`, let `even` be the number of 1-bits at even indices (0-based from LSB) and `odd` be the number of 1-bits at odd indices. Return `[even, odd]`.',
    constraints: ['1 <= n <= 1000'],
    hints: ['Iterate over bit positions `i = 0..30`, checking `(n >> i) & 1` and incrementing `even` or `odd` based on `i % 2`.'],
    executionSpec: { methodName: 'evenOddBit', params: [{ name: 'n', type: 'int' }], returnType: 'int[]' },
    inputs: [[50], [2], [1], [0], [17], [5], [10], [15], [255], [1000], [42]],
    solve: (n) => {
      let ev = 0, od = 0;
      for (let i = 0; i < 31; i++) {
        if ((n >> i) & 1) { if (i % 2 === 0) ev++; else od++; }
      }
      return [ev, od];
    }
  },
  {
    sr: 338,
    description: 'Given two integers `start` and `goal`, return the minimum number of bit flips to convert `start` to `goal`.',
    constraints: ['0 <= start, goal <= 10^9'],
    hints: ['Count the number of set bits in `start ^ goal`.'],
    executionSpec: { methodName: 'minBitFlips', params: [{ name: 'start', type: 'int' }, { name: 'goal', type: 'int' }], returnType: 'int' },
    inputs: [
      [10, 7],
      [3, 4],
      [0, 0],
      [0, 15],
      [7, 7],
      [1, 0],
      [29, 15],
      [100, 200],
      [1023, 0],
      [8, 16],
      [42, 21]
    ],
    solve: (s, g) => {
      let x = s ^ g, c = 0;
      while (x) { x &= x - 1; c++; }
      return c;
    }
  },
  {
    sr: 339,
    description: 'Given two integers `a` and `b`, swap them using bitwise XOR without a temporary variable and return `[b, a]`.',
    constraints: ['-10^9 <= a, b <= 10^9'],
    hints: ['Apply `a ^= b; b ^= a; a ^= b;`.'],
    executionSpec: { methodName: 'swapNumbers', params: [{ name: 'a', type: 'int' }, { name: 'b', type: 'int' }], returnType: 'int[]' },
    inputs: [
      [13, 9],
      [5, 10],
      [0, 1],
      [-5, 5],
      [7, 7],
      [100, -200],
      [0, 0],
      [42, 24],
      [-1, -2],
      [999, 1],
      [123, 456]
    ],
    solve: (a, b) => { a ^= b; b ^= a; a ^= b; return [a, b]; }
  },
  {
    sr: 340,
    description: 'Given a non-empty array of integers `nums` where every element appears twice except for one, find and return that single element in O(n) time and O(1) space.',
    constraints: ['1 <= nums.length <= 3 * 10^4'],
    hints: ['XOR all elements together; duplicate pairs cancel out (`x ^ x == 0`).'],
    executionSpec: { methodName: 'singleNumber', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[2, 2, 1]],
      [[4, 1, 2, 1, 2]],
      [[1]],
      [[-1, -1, -2]],
      [[0, 5, 0]],
      [[10, 20, 30, 10, 20]],
      [[7, 3, 7]],
      [[99, 88, 99, 77, 88]],
      [[-5, 4, -5]],
      [[1, 2, 3, 2, 1]],
      [[42]]
    ],
    solve: (nums) => nums.reduce((a, b) => a ^ b, 0)
  },
  {
    sr: 341,
    description: 'Given a binary string `s`, return `true` if the binary number it represents is divisible by `3`, otherwise `false`.',
    constraints: ['1 <= s.length <= 10^5'],
    hints: ['Track the running modulo 3 state (`rem = (rem * 2 + bit) % 3`) or use alternating bit parity difference.'],
    executionSpec: { methodName: 'isDivisibleBy3', params: [{ name: 's', type: 'string' }], returnType: 'bool' },
    inputs: [
      ['0011'],
      ['100'],
      ['0'],
      ['1'],
      ['11'],
      ['110'],
      ['1001'],
      ['1010'],
      ['1111'],
      ['10101'],
      ['111']
    ],
    solve: (s) => {
      let rem = 0;
      for (const c of s) rem = (rem * 2 + (c === '1' ? 1 : 0)) % 3;
      return rem === 0;
    }
  },
  {
    sr: 342,
    description: 'Given an unsorted array `arr` of size `n` containing integers from `1` to `n` where one number `A` is missing and one number `B` occurs twice, return `[B, A]` (`[repeating, missing]`).',
    constraints: ['2 <= arr.length <= 10^5'],
    hints: ['XOR all array elements and `1..n` to get `A ^ B`, split by the lowest set bit, and identify which is repeating.'],
    executionSpec: { methodName: 'findTwoElement', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[2, 2]],
      [[1, 3, 3]],
      [[4, 3, 6, 2, 1, 1]],
      [[1, 2, 2, 4]],
      [[3, 1, 3]],
      [[5, 2, 3, 4, 2]],
      [[1, 1]],
      [[2, 3, 4, 5, 5]],
      [[1, 2, 3, 4, 4]],
      [[6, 1, 2, 3, 4, 4]],
      [[3, 2, 1, 4, 4]]
    ],
    solve: (arr) => {
      const n = arr.length;
      const seen = new Set();
      let rep = -1, sum = 0;
      for (const x of arr) { if (seen.has(x)) rep = x; seen.add(x); sum += x; }
      const expected = (n * (n + 1)) / 2;
      const miss = expected - (sum - rep);
      return [rep, miss];
    }
  },
  {
    sr: 343,
    description: 'Given an integer array `nums` where every element appears three times except for one, which appears exactly once. Find and return that single element in O(n) time and O(1) space.',
    constraints: ['1 <= nums.length <= 3 * 10^4'],
    hints: ['Maintain two bitmasks `ones` and `twos`: `ones = (ones ^ x) & ~twos`, `twos = (twos ^ x) & ~ones`.'],
    executionSpec: { methodName: 'singleNumberII', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[2, 2, 3, 2]],
      [[0, 1, 0, 1, 0, 1, 99]],
      [[42]],
      [[-2, -2, 1, 1, 4, 1, 4, 4, -4, -2]],
      [[5, 5, 5, 7]],
      [[10, 20, 10, 10]],
      [[-1, -1, -1, -5]],
      [[0, 0, 0, 8]],
      [[3, 3, 3, 1, 2, 2, 2]],
      [[7, 8, 7, 7]],
      [[100, 100, 100, -100]]
    ],
    solve: (nums) => {
      let ones = 0, twos = 0;
      for (const x of nums) { ones = (ones ^ x) & ~twos; twos = (twos ^ x) & ~ones; }
      return ones;
    }
  },
  {
    sr: 344,
    description: 'Given an integer array `nums` in which exactly two elements appear only once and all other elements appear exactly twice, return the two elements that appear only once.',
    constraints: ['2 <= nums.length <= 3 * 10^4'],
    hints: ['XOR all elements to get `a ^ b`, isolate the lowest set bit `diff = xor & -xor`, and partition elements into two groups.'],
    executionSpec: { methodName: 'singleNumberIII', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int[]', judgeMode: 'unordered_array' },
    inputs: [
      [[1, 2, 1, 3, 2, 5]],
      [[-1, 0]],
      [[0, 1]],
      [[2, 4, 6, 8, 2, 4]],
      [[10, 20]],
      [[7, 7, 8, 9, 8, 10]],
      [[-5, -5, -3, -7]],
      [[1, 1, 2, 2, 3, 4]],
      [[99, 100, 100, 1]],
      [[5, 6, 5, 7, 8, 8]],
      [[0, 0, 3, 5]]
    ],
    solve: (nums) => {
      let xr = 0;
      for (const x of nums) xr ^= x;
      const diff = xr & -xr;
      let a = 0, b = 0;
      for (const x of nums) if (x & diff) a ^= x; else b ^= x;
      return [a, b].sort((x, y) => x - y);
    }
  },
  {
    sr: 345,
    description: 'Given a positive integer `n`, return the total count of set bits (`1`s) in the binary representations of all integers from `1` to `n`.',
    constraints: ['0 <= n <= 10^6'],
    hints: ['For each bit `k`, count full cycles of `2^(k+1)` in `n + 1` plus the partial cycle remainder.'],
    executionSpec: { methodName: 'countSetBits', params: [{ name: 'n', type: 'int' }], returnType: 'int' },
    inputs: [[4], [17], [0], [1], [2], [3], [7], [8], [15], [100], [1000]],
    solve: (n) => {
      if (n <= 0) return 0;
      let total = 0, p = 1;
      while (p <= n) {
        const cycle = p * 2;
        total += Math.floor((n + 1) / cycle) * p + Math.max(0, ((n + 1) % cycle) - p);
        p *= 2;
      }
      return total;
    }
  },
  {
    sr: 346,
    description: 'A number `n` is Bleak if it cannot be represented as `x + countSetBits(x)` for any positive integer `x < n`. Return `true` if `n` is Bleak, otherwise `false`.',
    constraints: ['1 <= n <= 10^7'],
    hints: ['`countSetBits(x)` is at most `ceil(log2(n))` (~30), so only check candidates `x` in `[max(1, n - 32) .. n - 1]`.'],
    executionSpec: { methodName: 'isBleak', params: [{ name: 'n', type: 'int' }], returnType: 'bool' },
    inputs: [[4], [3], [1], [2], [5], [6], [7], [8], [10], [12], [16]],
    solve: (n) => {
      const pop = (x) => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
      for (let x = Math.max(1, n - 32); x < n; x++) {
        if (x + pop(x) === n) return false;
      }
      return true;
    }
  },
  {
    sr: 347,
    description: 'Given an integer array `arr`, return the minimum XOR value of any pair `(arr[i], arr[j])` with `i != j`.',
    constraints: ['2 <= arr.length <= 10^5', '0 <= arr[i] <= 10^9'],
    hints: ['Sort `arr`; the minimum XOR pair must occur between two adjacent elements in sorted order.'],
    executionSpec: { methodName: 'minXorPair', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[0, 2, 5, 7]],
      [[0, 4, 7, 9]],
      [[9, 5, 3]],
      [[1, 1]],
      [[10, 20, 30, 40]],
      [[8, 1, 2, 12]],
      [[5, 10]],
      [[3, 5, 7, 9]],
      [[15, 14, 1, 2]],
      [[100, 101, 50]],
      [[4, 8, 12, 16]]
    ],
    solve: (arr) => {
      const a = [...arr].sort((x, y) => x - y);
      let best = Infinity;
      for (let i = 1; i < a.length; i++) best = Math.min(best, a[i] ^ a[i - 1]);
      return best;
    }
  },
  {
    sr: 348,
    description: 'Given two integers `dividend` and `divisor`, divide two integers without using multiplication, division, or mod operator, truncating toward zero and clamping to `[-2^31, 2^31 - 1]`.',
    constraints: ['-2^31 <= dividend, divisor <= 2^31 - 1', 'divisor != 0'],
    hints: ['Use bit-shifting to subtract the largest doubled power of `|divisor|` at each step from `|dividend|`.'],
    executionSpec: { methodName: 'divide', params: [{ name: 'dividend', type: 'int' }, { name: 'divisor', type: 'int' }], returnType: 'int' },
    inputs: [
      [10, 3],
      [7, -3],
      [-7, 3],
      [0, 1],
      [1, 1],
      [-2147483648, -1],
      [-2147483648, 1],
      [100, 10],
      [-100, -10],
      [2147483647, 2],
      [15, 4]
    ],
    solve: (dividend, divisor) => {
      const INT_MAX = 2147483647, INT_MIN = -2147483648;
      if (dividend === INT_MIN && divisor === -1) return INT_MAX;
      const neg = (dividend < 0) !== (divisor < 0);
      let a = Math.abs(dividend), b = Math.abs(divisor), res = 0;
      while (a >= b) {
        let tmp = b, mult = 1;
        while (tmp <= Math.floor(a / 2)) { tmp *= 2; mult *= 2; }
        a -= tmp; res += mult;
      }
      return neg ? -res : res;
    }
  }
];
