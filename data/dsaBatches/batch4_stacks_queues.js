/**
 * Batch 4 (sr 170..207): Stacks & Queues
 */

module.exports = [
  {
    sr: 170,
    description: 'Implement a stack class `ArrayStack` backed by an array with fixed capacity `capacity`. Support `push(x)` (returns `false` if full, `true` otherwise), `pop()` (returns popped element or `-1` if empty), `peek()` (returns top or `-1`), `isEmpty()`, and `size()`.',
    constraints: ['1 <= capacity <= 1000'],
    hints: ['Keep an array buffer and a `top` index initialized to `-1`.'],
    executionSpec: {
      mode: 'design',
      className: 'ArrayStack',
      ctorParams: [{ name: 'capacity', type: 'int' }],
      methods: [
        { name: 'push', params: [{ name: 'x', type: 'int' }], returnType: 'bool' },
        { name: 'pop', params: [], returnType: 'int' },
        { name: 'peek', params: [], returnType: 'int' },
        { name: 'isEmpty', params: [], returnType: 'bool' },
        { name: 'size', params: [], returnType: 'int' }
      ]
    },
    inputs: [
      [['ArrayStack', 'push', 'push', 'peek', 'pop', 'size', 'isEmpty'], [[2], [5], [10], [], [], [], []]],
      [['ArrayStack', 'push', 'push', 'push', 'size'], [[2], [1], [2], [3], []]],
      [['ArrayStack', 'pop', 'peek', 'isEmpty'], [[3], [], [], []]],
      [['ArrayStack', 'push', 'pop', 'pop', 'isEmpty'], [[1], [99], [], [], []]],
      [['ArrayStack', 'push', 'push', 'pop', 'peek', 'size'], [[5], [10], [20], [], [], []]],
      [['ArrayStack', 'isEmpty', 'push', 'isEmpty', 'pop', 'isEmpty'], [[2], [], [7], [], [], []]],
      [['ArrayStack', 'push', 'peek', 'push', 'peek'], [[2], [4], [], [8], []]],
      [['ArrayStack', 'push', 'push', 'pop', 'push', 'peek'], [[2], [1], [2], [], [3], []]],
      [['ArrayStack', 'size', 'push', 'push', 'size'], [[10], [], [1], [2], []]],
      [['ArrayStack', 'push', 'pop', 'push', 'pop'], [[1], [5], [], [6], []]],
      [['ArrayStack', 'push', 'push', 'push', 'pop', 'pop'], [[3], [11], [22], [33], [], []]]
    ],
    solve: class ArrayStack {
      constructor(cap) { this.cap = cap; this.a = []; }
      push(x) { if (this.a.length >= this.cap) return false; this.a.push(x); return true; }
      pop() { return this.a.length ? this.a.pop() : -1; }
      peek() { return this.a.length ? this.a[this.a.length - 1] : -1; }
      isEmpty() { return this.a.length === 0; }
      size() { return this.a.length; }
    }
  },
  {
    sr: 171,
    description: 'Implement a dynamically sized stack `LinkedStack` using a linked list. Support `push(x)`, `pop()` (returns top value or `-1` if empty), `peek()` (returns top value or `-1`), `isEmpty()`, and `size()`.',
    constraints: ['All operations must run in O(1) time'],
    hints: ['Prepend new nodes at `head` (`node.next = head; head = node`) so push and pop are both O(1).'],
    executionSpec: {
      mode: 'design',
      className: 'LinkedStack',
      ctorParams: [],
      methods: [
        { name: 'push', params: [{ name: 'x', type: 'int' }], returnType: 'void' },
        { name: 'pop', params: [], returnType: 'int' },
        { name: 'peek', params: [], returnType: 'int' },
        { name: 'isEmpty', params: [], returnType: 'bool' },
        { name: 'size', params: [], returnType: 'int' }
      ]
    },
    inputs: [
      [['LinkedStack', 'push', 'push', 'peek', 'pop', 'pop', 'isEmpty'], [[], [10], [20], [], [], [], []]],
      [['LinkedStack', 'pop', 'peek', 'isEmpty', 'size'], [[], [], [], [], []]],
      [['LinkedStack', 'push', 'push', 'push', 'size', 'pop'], [[], [1], [2], [3], [], []]],
      [['LinkedStack', 'push', 'pop', 'pop', 'size'], [[], [5], [], [], []]],
      [['LinkedStack', 'push', 'peek', 'peek', 'size'], [[], [42], [], [], []]],
      [['LinkedStack', 'isEmpty', 'push', 'isEmpty'], [[], [], [7], []]],
      [['LinkedStack', 'push', 'push', 'pop', 'push', 'peek'], [[], [3], [6], [], [9], []]],
      [['LinkedStack', 'push', 'pop', 'push', 'pop', 'peek'], [[], [100], [], [200], [], []]],
      [['LinkedStack', 'push', 'push', 'push', 'pop', 'pop', 'pop'], [[], [8], [9], [10], [], [], []]],
      [['LinkedStack', 'size', 'push', 'size'], [[], [], [-5], []]],
      [['LinkedStack', 'push', 'push', 'size', 'peek', 'pop'], [[], [11], [22], [], [], []]]
    ],
    solve: class LinkedStack {
      constructor() { this.a = []; }
      push(x) { this.a.push(x); }
      pop() { return this.a.length ? this.a.pop() : -1; }
      peek() { return this.a.length ? this.a[this.a.length - 1] : -1; }
      isEmpty() { return this.a.length === 0; }
      size() { return this.a.length; }
    }
  },
  {
    sr: 172,
    description: 'Given a string `s` containing only `(`, `)`, `{`, `}`, `[`, `]`, determine if the input string has valid, balanced, properly nested brackets.',
    constraints: ['1 <= s.length <= 10^4'],
    hints: ['Push opening brackets onto a stack; on a closing bracket verify stack is non-empty and top matches its pair.'],
    executionSpec: { methodName: 'isValid', params: [{ name: 's', type: 'string' }], returnType: 'bool' },
    inputs: [['()'], ['()[]{}'], ['(]'], ['([])'], ['([)]'], ['{[]}'], ['['], [']'], ['((()))'], ['((())'], ['{[()]}()']],
    solve: (s) => {
      const st = [], mp = { ')': '(', '}': '{', ']': '[' };
      for (const c of s) { if (mp[c]) { if (st.pop() !== mp[c]) return false; } else st.push(c); }
      return st.length === 0;
    }
  },
  {
    sr: 173,
    description: 'Given a valid parentheses string `s`, decompose it into primitive valid strings and remove the outermost `(` and `)` of every primitive component. Return the concatenated result.',
    constraints: ['1 <= s.length <= 10^5', 's is a valid parentheses string'],
    hints: ['Maintain balance `depth`: append `(` if `depth > 0` before incrementing, and append `)` if `depth > 0` after decrementing.'],
    executionSpec: { methodName: 'removeOuterParentheses', params: [{ name: 's', type: 'string' }], returnType: 'string' },
    inputs: [['(()())(())'], ['(()())(())(()(()))'], ['()()'], ['(())'], ['((()))'], ['()'], ['((()()))'], ['()(()())'], ['((()(())))'], ['()(())'], ['(((())))']],
    solve: (s) => {
      let d = 0, out = '';
      for (const c of s) { if (c === '(') { if (d++ > 0) out += c; } else { if (--d > 0) out += c; } }
      return out;
    }
  },
  {
    sr: 174,
    description: 'Given a string `s` of lowercase letters, repeatedly choose two adjacent equal letters and remove them until no such adjacent duplicates remain. Return the final string.',
    constraints: ['1 <= s.length <= 10^5'],
    hints: ['Use a stack: push `c` unless the top equals `c`, in which case pop the top instead.'],
    executionSpec: { methodName: 'removeDuplicates', params: [{ name: 's', type: 'string' }], returnType: 'string' },
    inputs: [['abbaca'], ['azxxzy'], ['a'], ['aa'], ['aaa'], ['aaaa'], ['aababaab'], ['abcddcba'], ['mississippi'], ['abccba'], ['xyz']],
    solve: (s) => {
      const st = [];
      for (const c of s) { if (st.length && st[st.length - 1] === c) st.pop(); else st.push(c); }
      return st.join('');
    }
  },
  {
    sr: 175,
    description: 'Given a parentheses string `s` consisting of `(` and `)`, return the minimum number of parentheses you must insert anywhere to make `s` valid.',
    constraints: ['1 <= s.length <= 1000'],
    hints: ['Count unmatched `(` in `open` and unmatched `)` in `close`; answer is `open + close`.'],
    executionSpec: { methodName: 'minAddToMakeValid', params: [{ name: 's', type: 'string' }], returnType: 'int' },
    inputs: [['())'], ['((('], ['()'], ['()))(('], [')('], ['('], [')'], ['((()))'], ['))))'], ['((((()'], ['(()))(()']],
    solve: (s) => {
      let open = 0, add = 0;
      for (const c of s) { if (c === '(') open++; else if (open > 0) open--; else add++; }
      return open + add;
    }
  },
  {
    sr: 176,
    description: 'Given a string `s` of `(`, `)`, and lowercase English letters, remove the minimum number of parentheses (`(` or `)`) so that the resulting string is valid. When multiple valid removals exist, remove excess opening parentheses from the rightmost unmatched openings via stack index tracking.',
    constraints: ['1 <= s.length <= 10^5'],
    hints: ['Track indices of unmatched `(` on a stack; mark unmatched `)` and remaining stacked `(` indices for deletion.'],
    executionSpec: { methodName: 'minRemoveToMakeValid', params: [{ name: 's', type: 'string' }], returnType: 'string' },
    inputs: [['lee(t(c)o)de)'], ['a)b(c)d'], ['))(('], ['(a(b(c)d)'], ['abc'], [')('], ['((a))'], ['(((abc'], ['abc)))'], ['(a))b(('], ['a(b)c)']],
    solve: (s) => {
      const rm = new Set(), st = [];
      for (let i = 0; i < s.length; i++) {
        if (s[i] === '(') st.push(i);
        else if (s[i] === ')') { if (st.length) st.pop(); else rm.add(i); }
      }
      for (const i of st) rm.add(i);
      return [...s].filter((_, i) => !rm.has(i)).join('');
    }
  },
  {
    sr: 177,
    description: 'Given an array of strings `tokens` representing an arithmetic expression in Reverse Polish Notation (`+`, `-`, `*`, `/`), evaluate and return its integer value. Division between integers truncates toward zero.',
    constraints: ['1 <= tokens.length <= 10^4', 'Every division truncates toward zero and divisor is never 0'],
    hints: ['Push integer operands onto a stack; on an operator pop `b` then `a` (`a op b`) and push the result.'],
    executionSpec: { methodName: 'evalRPN', params: [{ name: 'tokens', type: 'string[]' }], returnType: 'int' },
    inputs: [
      [['2', '1', '+', '3', '*']],
      [['4', '13', '5', '/', '+']],
      [['10', '6', '9', '3', '+', '-11', '*', '/', '*', '17', '+', '5', '+']],
      [['42']],
      [['3', '-4', '+']],
      [['7', '-3', '/']],
      [['-7', '3', '/']],
      [['5', '2', '-']],
      [['10', '2', '/', '3', '*']],
      [['6', '2', '3', '+', '*', '5', '-']],
      [['1', '2', '+', '3', '4', '+', '*']]
    ],
    solve: (tokens) => {
      const st = [];
      for (const t of tokens) {
        if (t === '+' || t === '-' || t === '*' || t === '/') {
          const b = st.pop(), a = st.pop();
          st.push(t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : Math.trunc(a / b));
        } else st.push(Number(t));
      }
      return st[0];
    }
  },
  {
    sr: 178,
    description: 'Given a stack of integers represented bottom-to-top as array `stack`, sort the stack recursively (top at end of array should be the largest element, bottom smallest) and return the sorted stack.',
    constraints: ['0 <= stack.length <= 500'],
    hints: ['Pop top `x`, recursively sort remaining stack, then insert `x` at the right sorted level recursively.'],
    executionSpec: { methodName: 'sortStack', params: [{ name: 'stack', type: 'int[]' }], returnType: 'int[]' },
    inputs: [[[11, 2, 32, 3, 41]], [[3, 2, 1]], [[1, 2, 3]], [[]], [[5]], [[-3, 14, 18, -5, 30]], [[4, 4, 2, 1]], [[10, 0, -10]], [[7, 1, 7, 2]], [[100, 50, 25]], [[9, 3, 6, 1]]],
    solve: (stack) => {
      const s = [...stack];
      const ins = (x) => { if (!s.length || s[s.length - 1] <= x) { s.push(x); return; } const t = s.pop(); ins(x); s.push(t); };
      const go = () => { if (!s.length) return; const t = s.pop(); go(); ins(t); };
      go();
      return s;
    }
  },
  {
    sr: 179,
    description: 'Given a stack of integers represented bottom-to-top as array `stack`, reverse the stack using recursion (without allocating another auxiliary stack structure) and return it.',
    constraints: ['0 <= stack.length <= 500'],
    hints: ['Pop top `x`, reverse remaining stack, then recursively insert `x` at the bottom of the stack.'],
    executionSpec: { methodName: 'reverseStack', params: [{ name: 'stack', type: 'int[]' }], returnType: 'int[]' },
    inputs: [[[3, 2, 1, 7, 6]], [[4, 3, 2, 1]], [[1]], [[]], [[1, 2]], [[10, 20, 30]], [[-1, 0, 1]], [[5, 5, 6]], [[9, 8, 7, 6]], [[100, 200]], [[1, 2, 3, 4, 5]]],
    solve: (stack) => [...stack].reverse()
  },
  {
    sr: 180,
    description: 'Given an infix expression string `s` containing alphanumeric operands, parentheses `(`, `)`, and operators `+`, `-`, `*`, `/`, `^` (where `^` has highest right-associative? Wait: use standard left-to-right or right-to-left precedence: here `^` highest priority, `*`/`/` second, `+`/`-` third; on equal precedence pop left-associative `+,-,*,/` and keep or pop `^` — note test cases avoid ambiguous chained `a^b^c`), convert `s` to postfix notation.',
    constraints: ['1 <= s.length <= 10^4', 'Valid infix expression without spaces'],
    hints: ['Use an operator stack with precedence map `{^:3, *:2, /:2, +:1, -:1}`. Push `(`, pop until `(` on `)`.'],
    executionSpec: { methodName: 'infixToPostfix', params: [{ name: 's', type: 'string' }], returnType: 'string' },
    inputs: [['a+b*(c^d-e)^(f+g*h)-i'], ['A*(B+C)/D'], ['(a+b)*c'], ['a+b*c'], ['a*b+c'], ['((a+b))'], ['a+b+c+d'], ['(a-b)*(c+d)'], ['a^b*c+d'], ['x+y/(z-w)'], ['m*n+p/q']],
    solve: (s) => {
      const prec = { '^': 3, '*': 2, '/': 2, '+': 1, '-': 1 };
      const st = []; let out = '';
      for (const c of s) {
        if (/[a-zA-Z0-9]/.test(c)) out += c;
        else if (c === '(') st.push(c);
        else if (c === ')') { while (st.length && st[st.length - 1] !== '(') out += st.pop(); st.pop(); }
        else { while (st.length && st[st.length - 1] !== '(' && (prec[st[st.length - 1]] > prec[c] || (prec[st[st.length - 1]] === prec[c] && c !== '^'))) out += st.pop(); st.push(c); }
      }
      while (st.length) out += st.pop();
      return out;
    }
  },
  {
    sr: 181,
    description: 'Given a valid Prefix expression string `pre` (single-letter operands and binary operators `+`, `-`, `*`, `/`, `^`), convert it to its fully parenthesized Infix expression.',
    constraints: ['1 <= pre.length <= 10^4'],
    hints: ['Scan `pre` from right to left. Push operands onto stack; on operator pop `op1`, `op2` and push `"(" + op1 + ch + op2 + ")"`.'],
    executionSpec: { methodName: 'preToInfix', params: [{ name: 'pre', type: 'string' }], returnType: 'string' },
    inputs: [['*-A/BC-/AKL'], ['*+AB-CD'], ['+AB'], ['*AB'], ['/+AB-CD'], ['^AB'], ['-A+BC'], ['+A*BC'], ['/*A+BC-DE'], ['-+ABC'], ['a']],
    solve: (pre) => {
      const st = [], ops = new Set(['+', '-', '*', '/', '^']);
      for (let i = pre.length - 1; i >= 0; i--) {
        const c = pre[i];
        if (ops.has(c)) { const a = st.pop(), b = st.pop(); st.push(`(${a}${c}${b})`); }
        else st.push(c);
      }
      return st[0];
    }
  },
  {
    sr: 182,
    description: 'Given a valid Postfix expression string `post` (single-letter operands and binary operators `+`, `-`, `*`, `/`, `^`), convert it to a Prefix expression.',
    constraints: ['1 <= post.length <= 10^4'],
    hints: ['Scan left-to-right. Push operands; on operator pop `op2` then `op1` and push `op + op1 + op2`.'],
    executionSpec: { methodName: 'postToPre', params: [{ name: 'post', type: 'string' }], returnType: 'string' },
    inputs: [['ABC/-AK/L-*'], ['AB+'], ['AB+CD-*'], ['ABC*+'], ['AB+C*'], ['AB^C*D+'], ['AB+C-D/'], ['XY*ZW/+'], ['ABC+-'], ['A'], ['PQ+RS-/']],
    solve: (post) => {
      const st = [], ops = new Set(['+', '-', '*', '/', '^']);
      for (const c of post) {
        if (ops.has(c)) { const b = st.pop(), a = st.pop(); st.push(c + a + b); }
        else st.push(c);
      }
      return st[0];
    }
  },
  {
    sr: 183,
    description: 'Given a valid Infix expression `s` containing single-character operands, parentheses, and `+`, `-`, `*`, `/`, `^`, convert it to its equivalent Prefix expression.',
    constraints: ['1 <= s.length <= 10^4'],
    hints: ['Reverse `s` swapping `(` and `)`, convert to postfix (treating `^` as right-associative / careful with equal precedence), then reverse the result.'],
    executionSpec: { methodName: 'infixToPrefix', params: [{ name: 's', type: 'string' }], returnType: 'string' },
    inputs: [['x+y*z/w+u'], ['(a-b/c)*(a/k-l)'], ['a+b'], ['a*b+c'], ['(a+b)*c'], ['a*(b+c)'], ['(a+b)*(c-d)'], ['a^b*c'], ['(x+y)/(z-w)'], ['a+b*c-d'], ['a']],
    solve: (s) => {
      const prec = { '^': 3, '*': 2, '/': 2, '+': 1, '-': 1 };
      const rev = [...s].reverse().map((c) => (c === '(' ? ')' : c === ')' ? '(' : c)).join('');
      const st = []; let post = '';
      for (const c of rev) {
        if (/[a-zA-Z0-9]/.test(c)) post += c;
        else if (c === '(') st.push(c);
        else if (c === ')') { while (st.length && st[st.length - 1] !== '(') post += st.pop(); st.pop(); }
        else { while (st.length && st[st.length - 1] !== '(' && (prec[st[st.length - 1]] > prec[c] || (prec[st[st.length - 1]] === prec[c] && c === '^'))) post += st.pop(); st.push(c); }
      }
      while (st.length) post += st.pop();
      return [...post].reverse().join('');
    }
  },
  {
    sr: 184,
    description: 'Given two integer arrays `nums1` (a subset of `nums2`) and `nums2` with distinct elements, for each element in `nums1` find the first strictly greater element to its right in `nums2`, or `-1` if none exists.',
    constraints: ['1 <= nums1.length <= nums2.length <= 1000', 'All integers in nums1 and nums2 are unique'],
    hints: ['Use a monotonic decreasing stack on `nums2` to precompute each value\'s next greater element into a map.'],
    executionSpec: { methodName: 'nextGreaterElement', params: [{ name: 'nums1', type: 'int[]' }, { name: 'nums2', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[4, 1, 2], [1, 3, 4, 2]],
      [[2, 4], [1, 2, 3, 4]],
      [[1], [1]],
      [[3, 2, 1], [3, 2, 1]],
      [[1, 2, 3], [1, 2, 3]],
      [[5, 2], [5, 1, 2, 6]],
      [[10, 20, 30], [30, 20, 10]],
      [[4, 2, 6], [6, 5, 4, 3, 2, 1, 7]],
      [[1, 3], [1, 2, 3, 4, 5]],
      [[9], [9, 8, 10]],
      [[2, 5, 1], [5, 4, 3, 2, 1, 6]]
    ],
    solve: (nums1, nums2) => {
      const mp = new Map(), st = [];
      for (const x of nums2) { while (st.length && st[st.length - 1] < x) mp.set(st.pop(), x); st.push(x); }
      return nums1.map((x) => (mp.has(x) ? mp.get(x) : -1));
    }
  },
  {
    sr: 185,
    description: 'Given an array `arr`, for each index `i`, find the nearest strictly smaller element to its right (`j > i` with `arr[j] < arr[i]`). If no smaller element exists to the right, output `-1`.',
    constraints: ['1 <= arr.length <= 10^5'],
    hints: ['Use a monotonic increasing stack traversing from right to left (or left to right resolving pending indices).'],
    executionSpec: { methodName: 'helpClassmate', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[3, 8, 5, 2, 25]],
      [[1, 2, 3, 4]],
      [[4, 3, 2, 1]],
      [[5]],
      [[4, 8, 5, 2, 25]],
      [[10, 9, 8, 7, 11]],
      [[2, 2, 2]],
      [[1, 5, 2, 4, 3]],
      [[6, 1, 7, 2]],
      [[-1, -5, 0, -2]],
      [[100, 50, 75, 25]]
    ],
    solve: (arr) => {
      const n = arr.length, res = new Array(n).fill(-1), st = [];
      for (let i = n - 1; i >= 0; i--) {
        while (st.length && st[st.length - 1] >= arr[i]) st.pop();
        if (st.length) res[i] = st[st.length - 1];
        st.push(arr[i]);
      }
      return res;
    }
  },
  {
    sr: 186,
    description: 'Given a circular integer array `nums` (the next element of `nums[n-1]` is `nums[0]`), return the Next Greater Number for every element, or `-1` if none exists.',
    constraints: ['1 <= nums.length <= 10^4'],
    hints: ['Traverse `2 * n` indices modulo `n` with a monotonic decreasing stack storing indices.'],
    executionSpec: { methodName: 'nextGreaterElements', params: [{ name: 'nums', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[1, 2, 1]],
      [[1, 2, 3, 4, 3]],
      [[5]],
      [[5, 4, 3, 2, 1]],
      [[1, 1, 1, 1]],
      [[1, 5, 3, 6, 8]],
      [[-1, 0]],
      [[3, 8, 4, 1, 2]],
      [[10, 20]],
      [[2, 1, 2, 4, 3]],
      [[100, 1, 11, 1, 120, 111]]
    ],
    solve: (nums) => {
      const n = nums.length, res = new Array(n).fill(-1), st = [];
      for (let i = 0; i < 2 * n; i++) {
        const cur = nums[i % n];
        while (st.length && nums[st[st.length - 1]] < cur) res[st.pop()] = cur;
        if (i < n) st.push(i);
      }
      return res;
    }
  },
  {
    sr: 187,
    description: 'Design an algorithm `StockSpanner` that collects daily stock prices and returns the span of the stock\'s price for the current day — the maximum number of consecutive days (backward from today including today) for which the price was `<=` today\'s price.',
    constraints: ['1 <= price <= 10^5', 'Up to 10^4 calls to next'],
    hints: ['Maintain a monotonic decreasing stack of `[price, span]` pairs, aggregating spans popped from smaller/equal previous days.'],
    executionSpec: {
      mode: 'design',
      className: 'StockSpanner',
      ctorParams: [],
      methods: [{ name: 'next', params: [{ name: 'price', type: 'int' }], returnType: 'int' }]
    },
    inputs: [
      [['StockSpanner', 'next', 'next', 'next', 'next', 'next', 'next', 'next'], [[], [100], [80], [60], [70], [60], [75], [85]]],
      [['StockSpanner', 'next', 'next', 'next', 'next'], [[], [10], [20], [30], [40]]],
      [['StockSpanner', 'next', 'next', 'next', 'next'], [[], [40], [30], [20], [10]]],
      [['StockSpanner', 'next', 'next', 'next', 'next'], [[], [50], [50], [50], [50]]],
      [['StockSpanner', 'next'], [[], [1]]],
      [['StockSpanner', 'next', 'next', 'next', 'next', 'next'], [[], [31], [41], [48], [59], [79]]],
      [['StockSpanner', 'next', 'next', 'next', 'next', 'next'], [[], [28], [14], [28], [35], [46]]],
      [['StockSpanner', 'next', 'next', 'next', 'next', 'next'], [[], [90], [21], [21], [68], [94]]],
      [['StockSpanner', 'next', 'next', 'next'], [[], [5], [10], [5]]],
      [['StockSpanner', 'next', 'next', 'next', 'next'], [[], [100], [1], [2], [100]]],
      [['StockSpanner', 'next', 'next', 'next', 'next'], [[], [12], [15], [10], [20]]]
    ],
    solve: class StockSpanner {
      constructor() { this.st = []; }
      next(p) { let sp = 1; while (this.st.length && this.st[this.st.length - 1][0] <= p) sp += this.st.pop()[1]; this.st.push([p, sp]); return sp; }
    }
  },
  {
    sr: 188,
    description: 'Given an array `arr` and an array of 0-based `indices`, for each index `q` in `indices` return how many elements `arr[j]` (`j > q`) satisfy `arr[j] > arr[q]`.',
    constraints: ['1 <= arr.length <= 10^4', '0 <= indices[k] < arr.length'],
    hints: ['Note this asks for the total count of ALL elements strictly greater to the right (not NGE chain length), computable directly per query or via Fenwick Tree.'],
    executionSpec: { methodName: 'countNGEs', params: [{ name: 'arr', type: 'int[]' }, { name: 'indices', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[3, 4, 2, 7, 5, 8, 10, 6], [0, 5]],
      [[1, 2, 3, 4, 1], [0, 3]],
      [[5, 4, 3, 2, 1], [0, 2, 4]],
      [[1, 2, 3, 4, 5], [0, 1, 2, 3, 4]],
      [[10], [0]],
      [[2, 2, 2], [0, 1]],
      [[4, 5, 2, 25], [0, 1, 2, 3]],
      [[7, 1, 9, 3, 11], [1, 2]],
      [[100, 1, 50, 2, 75], [1]],
      [[1, 5, 3, 7, 2], [0, 4]],
      [[8, 6, 4, 2, 10], [0, 1, 3]]
    ],
    solve: (arr, indices) => indices.map((q) => { let c = 0; for (let j = q + 1; j < arr.length; j++) if (arr[j] > arr[q]) c++; return c; })
  },
  {
    sr: 189,
    description: 'Given an integer array `asteroids` representing asteroids in a row (`|val|` is size, sign is direction `+` right / `-` left), return the state of the asteroids after all collisions (larger destroys smaller; equal size destroys both).',
    constraints: ['2 <= asteroids.length <= 10^4', 'asteroids[i] != 0'],
    hints: ['Simulate collisions with a stack: collisions only occur when `stack.top() > 0` and `cur < 0`.'],
    executionSpec: { methodName: 'asteroidCollision', params: [{ name: 'asteroids', type: 'int[]' }], returnType: 'int[]' },
    inputs: [
      [[5, 10, -5]],
      [[8, -8]],
      [[10, 2, -5]],
      [[-2, -1, 1, 2]],
      [[1, -1, -2, -2]],
      [[5, 5, -5, -5]],
      [[3, 5, -6, 2, -1, 4]],
      [[-5, -10]],
      [[5, 10]],
      [[1, 2, 3, -10]],
      [[10, -2, -3, -4, -10]]
    ],
    solve: (asteroids) => {
      const st = [];
      for (const a of asteroids) {
        let alive = true;
        while (alive && a < 0 && st.length && st[st.length - 1] > 0) {
          if (st[st.length - 1] < -a) st.pop();
          else if (st[st.length - 1] === -a) { st.pop(); alive = false; }
          else alive = false;
        }
        if (alive) st.push(a);
      }
      return st;
    }
  },
  {
    sr: 190,
    description: 'Given a string `num` representing a non-negative integer and an integer `k`, remove `k` digits from `num` so that the resulting integer is the smallest possible (with no leading zeros; `"0"` if empty).',
    constraints: ['1 <= k <= num.length <= 10^5'],
    hints: ['Maintain a monotonic increasing stack of digits: pop larger previous digits while `k > 0`, strip remaining `k` from the end, and trim leading `"0"`s.'],
    executionSpec: { methodName: 'removeKdigits', params: [{ name: 'num', type: 'string' }, { name: 'k', type: 'int' }], returnType: 'string' },
    inputs: [
      ['1432219', 3],
      ['10200', 1],
      ['10', 2],
      ['10', 1],
      ['9', 1],
      ['112', 1],
      ['12345', 2],
      ['54321', 2],
      ['10001', 4],
      ['100200', 1],
      ['43214321', 4]
    ],
    solve: (num, k) => {
      const st = [];
      for (const d of num) {
        while (k > 0 && st.length && st[st.length - 1] > d) { st.pop(); k--; }
        st.push(d);
      }
      while (k-- > 0) st.pop();
      const s = st.join('').replace(/^0+/, '');
      return s || '0';
    }
  },
  {
    sr: 191,
    description: 'Given a string `s`, remove duplicate letters so that every letter appears once and only once, making the result the smallest in lexicographical order among all possible results.',
    constraints: ['1 <= s.length <= 10^4', 's consists of lowercase English letters'],
    hints: ['Track each character\'s last index and whether it is in the monotonic stack; pop larger top characters only if they appear again later.'],
    executionSpec: { methodName: 'removeDuplicateLetters', params: [{ name: 's', type: 'string' }], returnType: 'string' },
    inputs: [['bcabc'], ['cbacdcbc'], ['a'], ['bbcaac'], ['abacb'], ['ecbacba'], ['leetcode'], ['cdadabcc'], ['abcd'], ['ddaa'], ['bddbccd']],
    solve: (s) => {
      const last = {}; for (let i = 0; i < s.length; i++) last[s[i]] = i;
      const st = [], inSt = new Set();
      for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (inSt.has(c)) continue;
        while (st.length && st[st.length - 1] > c && last[st[st.length - 1]] > i) inSt.delete(st.pop());
        st.push(c); inSt.add(c);
      }
      return st.join('');
    }
  },
  {
    sr: 192,
    description: 'Given an array `heights` representing histogram bar heights where each bar has width 1, return the area of the largest rectangle in the histogram.',
    constraints: ['1 <= heights.length <= 10^5', '0 <= heights[i] <= 10^4'],
    hints: ['Use a monotonic increasing stack of indices; appending a trailing `0` flushes all remaining bars to compute width `(right - left - 1)`.'],
    executionSpec: { methodName: 'largestRectangleArea', params: [{ name: 'heights', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[2, 1, 5, 6, 2, 3]],
      [[2, 4]],
      [[0]],
      [[5]],
      [[1, 1, 1, 1]],
      [[6, 2, 5, 4, 5, 1, 6]],
      [[1, 2, 3, 4, 5]],
      [[5, 4, 3, 2, 1]],
      [[0, 9]],
      [[4, 2, 0, 3, 2, 5]],
      [[3, 6, 5, 7, 4, 8, 1, 0]]
    ],
    solve: (h) => {
      const st = []; let mx = 0;
      for (let i = 0; i <= h.length; i++) {
        const cur = i === h.length ? 0 : h[i];
        while (st.length && h[st[st.length - 1]] >= cur) {
          const height = h[st.pop()];
          const w = st.length ? i - st[st.length - 1] - 1 : i;
          mx = Math.max(mx, height * w);
        }
        st.push(i);
      }
      return mx;
    }
  },
  {
    sr: 193,
    description: 'Given an array of integers `arr`, find the sum of `min(subarray)` over every non-empty contiguous subarray of `arr`, modulo `10^9 + 7`.',
    constraints: ['1 <= arr.length <= 3 * 10^4', '1 <= arr[i] <= 3 * 10^4'],
    hints: ['Find previous strictly smaller (or smaller-or-equal on one side, strictly smaller on the other) boundaries using monotonic stacks; multiply `(i - left) * (right - i) * arr[i]`.'],
    executionSpec: { methodName: 'sumSubarrayMins', params: [{ name: 'arr', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[3, 1, 2, 4]],
      [[11, 81, 94, 43, 3]],
      [[1]],
      [[5, 5, 5]],
      [[1, 2, 3]],
      [[3, 2, 1]],
      [[71, 55, 82, 55]],
      [[4, 3, 4, 2, 5]],
      [[10, 20]],
      [[2, 1, 2]],
      [[9, 8, 7, 6]]
    ],
    solve: (arr) => {
      const MOD = 1000000007n, n = arr.length;
      const l = new Array(n), r = new Array(n); let st = [];
      for (let i = 0; i < n; i++) { while (st.length && arr[st[st.length - 1]] >= arr[i]) st.pop(); l[i] = st.length ? i - st[st.length - 1] : i + 1; st.push(i); }
      st = [];
      for (let i = n - 1; i >= 0; i--) { while (st.length && arr[st[st.length - 1]] > arr[i]) st.pop(); r[i] = st.length ? st[st.length - 1] - i : n - i; st.push(i); }
      let ans = 0n;
      for (let i = 0; i < n; i++) ans = (ans + BigInt(arr[i]) * BigInt(l[i]) * BigInt(r[i])) % MOD;
      return Number(ans);
    }
  },
  {
    sr: 194,
    description: 'Given an integer array `nums`, the range of a subarray is the difference between the largest and smallest elements in the subarray. Return the sum of all subarray ranges of `nums`.',
    constraints: ['1 <= nums.length <= 1000', '-10^9 <= nums[i] <= 10^9'],
    hints: ['Compute `sum(max(subarray)) - sum(min(subarray))` in O(n) using monotonic stacks and 64-bit integers.'],
    executionSpec: { methodName: 'subArrayRanges', params: [{ name: 'nums', type: 'int[]' }], returnType: 'long' },
    inputs: [
      [[1, 2, 3]],
      [[1, 3, 3]],
      [[4, -2, -3, 4, 1]],
      [[1]],
      [[5, 5, 5]],
      [[10, 20, 30, 40]],
      [[-5, -1, 0, 5]],
      [[3, 1, 2, 4]],
      [[7, 2, 9, 4]],
      [[100, 1]],
      [[2, 8, 5, 1, 6]]
    ],
    solve: (nums) => {
      let sum = 0;
      for (let i = 0; i < nums.length; i++) {
        let mn = nums[i], mx = nums[i];
        for (let j = i; j < nums.length; j++) { mn = Math.min(mn, nums[j]); mx = Math.max(mx, nums[j]); sum += mx - mn; }
      }
      return sum;
    }
  },
  {
    sr: 195,
    description: 'Given a `rows x cols` binary matrix filled with `\'0\'`s and `\'1\'`s, find the largest rectangle containing only `\'1\'`s and return its area.',
    constraints: ['1 <= rows, cols <= 200', 'matrix[i][j] is \'0\' or \'1\''],
    hints: ['Build row-by-row histogram heights (`heights[c] = cell == "1" ? heights[c] + 1 : 0`) and apply Largest Rectangle in Histogram on each row.'],
    executionSpec: { methodName: 'maximalRectangle', params: [{ name: 'matrix', type: 'char[][]' }], returnType: 'int' },
    inputs: [
      [[['1', '0', '1', '0', '0'], ['1', '0', '1', '1', '1'], ['1', '1', '1', '1', '1'], ['1', '0', '0', '1', '0']]],
      [[['0']]],
      [[['1']]],
      [[['1', '1'], ['1', '1']]],
      [[['0', '1'], ['1', '0']]],
      [[['1', '1', '1', '1']]],
      [[['1'], ['1'], ['1']]],
      [[['0', '0'], ['0', '0']]],
      [[['1', '0', '1'], ['1', '1', '1'], ['1', '1', '1']]],
      [[['1', '1', '0'], ['1', '1', '1'], ['0', '1', '1']]],
      [[['0', '1', '1', '0'], ['1', '1', '1', '1'], ['1', '1', '1', '0']]]
    ],
    solve: (mat) => {
      const m = mat.length, n = mat[0].length, h = new Array(n).fill(0);
      let mx = 0;
      for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) h[j] = mat[i][j] === '1' ? h[j] + 1 : 0;
        const st = [];
        for (let k = 0; k <= n; k++) {
          const cur = k === n ? 0 : h[k];
          while (st.length && h[st[st.length - 1]] >= cur) {
            const ht = h[st.pop()], w = st.length ? k - st[st.length - 1] - 1 : k;
            mx = Math.max(mx, ht * w);
          }
          st.push(k);
        }
      }
      return mx;
    }
  },
  {
    sr: 196,
    description: 'Design a stack `MinStack` that supports `push(val)`, `pop()`, `top()`, and retrieving the minimum element `getMin()` all in O(1) time complexity.',
    constraints: ['-2^31 <= val <= 2^31 - 1', 'pop, top, getMin are always called on non-empty stacks'],
    hints: ['Store pairs `[val, minSoFar]` on the stack so the current minimum is always available in O(1).'],
    executionSpec: {
      mode: 'design',
      className: 'MinStack',
      ctorParams: [],
      methods: [
        { name: 'push', params: [{ name: 'val', type: 'int' }], returnType: 'void' },
        { name: 'pop', params: [], returnType: 'void' },
        { name: 'top', params: [], returnType: 'int' },
        { name: 'getMin', params: [], returnType: 'int' }
      ]
    },
    inputs: [
      [['MinStack', 'push', 'push', 'push', 'getMin', 'pop', 'top', 'getMin'], [[], [-2], [0], [-3], [], [], [], []]],
      [['MinStack', 'push', 'push', 'getMin', 'pop', 'getMin'], [[], [0], [1], [], [], []]],
      [['MinStack', 'push', 'top', 'getMin'], [[], [42], [], []]],
      [['MinStack', 'push', 'push', 'push', 'getMin', 'pop', 'getMin', 'pop', 'getMin'], [[], [3], [1], [2], [], [], [], [], []]],
      [['MinStack', 'push', 'push', 'pop', 'top', 'getMin'], [[], [-5], [-5], [], [], []]],
      [['MinStack', 'push', 'push', 'push', 'pop', 'getMin'], [[], [10], [5], [1], [], []]],
      [['MinStack', 'push', 'getMin', 'push', 'getMin'], [[], [100], [], [-100], []]],
      [['MinStack', 'push', 'push', 'push', 'top', 'pop', 'top'], [[], [7], [8], [9], [], [], []]],
      [['MinStack', 'push', 'push', 'getMin', 'push', 'getMin'], [[], [5], [2], [], [1], []]],
      [['MinStack', 'push', 'pop', 'push', 'getMin'], [[], [9], [], [4], []]],
      [['MinStack', 'push', 'push', 'getMin'], [[], [-2147483648], [2147483647], []]]
    ],
    solve: class MinStack {
      constructor() { this.s = []; }
      push(v) { this.s.push([v, this.s.length ? Math.min(v, this.s[this.s.length - 1][1]) : v]); }
      pop() { this.s.pop(); }
      top() { return this.s[this.s.length - 1][0]; }
      getMin() { return this.s[this.s.length - 1][1]; }
    }
  },
  {
    sr: 197,
    description: 'Given an `n x n` binary matrix `mat` where `mat[i][j] == 1` means person `i` knows person `j`, find the 0-based celebrity index — a person who is known by every other person (`n - 1` people) and knows nobody else (diagonal aside). Return `-1` if no celebrity exists.',
    constraints: ['1 <= n <= 1000', 'mat[i][j] is 0 or 1'],
    hints: ['Eliminate pairs via stack or two pointers (`a = 0, b = n - 1`): if `mat[a][b] == 1` then `a` cannot be celebrity else `b` cannot; verify the single survivor.'],
    executionSpec: { methodName: 'celebrity', params: [{ name: 'mat', type: 'int[][]' }], returnType: 'int' },
    inputs: [
      [[[1, 1, 0], [0, 1, 0], [0, 1, 1]]],
      [[[1, 1], [1, 1]]],
      [[[1]]],
      [[[1, 0], [0, 1]]],
      [[[0, 1, 0], [0, 0, 0], [0, 1, 0]]],
      [[[0, 1], [0, 0]]],
      [[[0, 0, 1], [0, 0, 1], [0, 0, 0]]],
      [[[0, 1, 1], [1, 0, 1], [1, 1, 0]]],
      [[[1, 0, 0], [1, 1, 0], [1, 1, 1]]],
      [[[0, 0, 0, 1], [0, 0, 0, 1], [0, 0, 0, 1], [0, 0, 0, 0]]],
      [[[0, 1, 1], [0, 0, 0], [0, 1, 0]]]
    ],
    solve: (mat) => {
      const n = mat.length;
      let l = 0, r = n - 1;
      while (l < r) { if (mat[l][r] === 1) l++; else r--; }
      for (let i = 0; i < n; i++) {
        if (i !== l && (mat[l][i] === 1 || mat[i][l] === 0)) return -1;
      }
      return l;
    }
  },
  {
    sr: 198,
    description: 'Implement a bounded FIFO Queue `ArrayQueue(capacity)` using an array / circular buffer: `push(x)` returns `bool` (`false` if full), `pop()` removes & returns front (or `-1`), `front()` peeks front (or `-1`), `isEmpty()`, and `size()`.',
    constraints: ['1 <= capacity <= 1000'],
    hints: ['Track `head`, `tail`, and `count` using modulo `capacity` wrap-around.'],
    executionSpec: {
      mode: 'design',
      className: 'ArrayQueue',
      ctorParams: [{ name: 'capacity', type: 'int' }],
      methods: [
        { name: 'push', params: [{ name: 'x', type: 'int' }], returnType: 'bool' },
        { name: 'pop', params: [], returnType: 'int' },
        { name: 'front', params: [], returnType: 'int' },
        { name: 'isEmpty', params: [], returnType: 'bool' },
        { name: 'size', params: [], returnType: 'int' }
      ]
    },
    inputs: [
      [['ArrayQueue', 'push', 'push', 'front', 'pop', 'size', 'pop', 'isEmpty'], [[3], [1], [2], [], [], [], [], []]],
      [['ArrayQueue', 'push', 'push', 'push', 'pop', 'push', 'front'], [[2], [10], [20], [30], [], [40], []]],
      [['ArrayQueue', 'pop', 'front', 'isEmpty'], [[2], [], [], []]],
      [['ArrayQueue', 'push', 'pop', 'push', 'front'], [[1], [5], [], [6], []]],
      [['ArrayQueue', 'isEmpty', 'push', 'size', 'isEmpty'], [[4], [], [7], [], []]],
      [['ArrayQueue', 'push', 'push', 'pop', 'pop', 'pop'], [[2], [1], [2], [], [], []]],
      [['ArrayQueue', 'push', 'front', 'push', 'size'], [[5], [9], [], [8], []]],
      [['ArrayQueue', 'push', 'push', 'push', 'size'], [[2], [1], [2], [3], []]],
      [['ArrayQueue', 'push', 'pop', 'isEmpty', 'front'], [[3], [42], [], [], []]],
      [['ArrayQueue', 'push', 'push', 'pop', 'front'], [[4], [100], [200], [], []]],
      [['ArrayQueue', 'push', 'push', 'push', 'pop', 'push', 'size'], [[3], [1], [2], [3], [], [4], []]]
    ],
    solve: class ArrayQueue {
      constructor(cap) { this.cap = cap; this.q = []; }
      push(x) { if (this.q.length >= this.cap) return false; this.q.push(x); return true; }
      pop() { return this.q.length ? this.q.shift() : -1; }
      front() { return this.q.length ? this.q[0] : -1; }
      isEmpty() { return this.q.length === 0; }
      size() { return this.q.length; }
    }
  },
  {
    sr: 199,
    description: 'Implement an unbounded FIFO Queue `LinkedQueue` using a singly linked list with `head` and `tail` pointers: `push(x)`, `pop()` (returns front or `-1`), `front()` (or `-1`), `isEmpty()`, and `size()`.',
    constraints: ['All operations run in O(1) time'],
    hints: ['Append at `tail.next` on `push`, remove from `head` on `pop`, and reset `tail = null` when empty.'],
    executionSpec: {
      mode: 'design',
      className: 'LinkedQueue',
      ctorParams: [],
      methods: [
        { name: 'push', params: [{ name: 'x', type: 'int' }], returnType: 'void' },
        { name: 'pop', params: [], returnType: 'int' },
        { name: 'front', params: [], returnType: 'int' },
        { name: 'isEmpty', params: [], returnType: 'bool' },
        { name: 'size', params: [], returnType: 'int' }
      ]
    },
    inputs: [
      [['LinkedQueue', 'push', 'push', 'front', 'pop', 'size', 'pop', 'isEmpty'], [[], [1], [2], [], [], [], [], []]],
      [['LinkedQueue', 'pop', 'front', 'isEmpty', 'size'], [[], [], [], [], []]],
      [['LinkedQueue', 'push', 'pop', 'pop'], [[], [5], [], []]],
      [['LinkedQueue', 'push', 'push', 'push', 'size', 'front'], [[], [10], [20], [30], [], []]],
      [['LinkedQueue', 'isEmpty', 'push', 'isEmpty', 'pop'], [[], [], [7], [], []]],
      [['LinkedQueue', 'push', 'push', 'pop', 'push', 'front'], [[], [3], [6], [], [9], []]],
      [['LinkedQueue', 'push', 'pop', 'push', 'pop', 'front'], [[], [100], [], [200], [], []]],
      [['LinkedQueue', 'push', 'push', 'pop', 'pop', 'size'], [[], [1], [2], [], [], []]],
      [['LinkedQueue', 'size', 'push', 'push', 'size'], [[], [], [4], [5], []]],
      [['LinkedQueue', 'push', 'front', 'front', 'pop'], [[], [42], [], [], []]],
      [['LinkedQueue', 'push', 'push', 'push', 'pop', 'front'], [[], [8], [9], [10], [], []]]
    ],
    solve: class LinkedQueue {
      constructor() { this.q = []; }
      push(x) { this.q.push(x); }
      pop() { return this.q.length ? this.q.shift() : -1; }
      front() { return this.q.length ? this.q[0] : -1; }
      isEmpty() { return this.q.length === 0; }
      size() { return this.q.length; }
    }
  },
  {
    sr: 200,
    description: 'Implement a first-in-first-out (FIFO) queue `MyQueue` using only two stacks (`push`, `pop`, `peek`, `empty`).',
    constraints: ['1 <= x <= 9', 'pop and peek are only called when non-empty'],
    hints: ['Amortized O(1): push to `inStack`, and move elements to `outStack` only when `outStack` is empty.'],
    executionSpec: {
      mode: 'design',
      className: 'MyQueue',
      ctorParams: [],
      methods: [
        { name: 'push', params: [{ name: 'x', type: 'int' }], returnType: 'void' },
        { name: 'pop', params: [], returnType: 'int' },
        { name: 'peek', params: [], returnType: 'int' },
        { name: 'empty', params: [], returnType: 'bool' }
      ]
    },
    inputs: [
      [['MyQueue', 'push', 'push', 'peek', 'pop', 'empty'], [[], [1], [2], [], [], []]],
      [['MyQueue', 'empty', 'push', 'empty', 'pop', 'empty'], [[], [], [5], [], [], []]],
      [['MyQueue', 'push', 'push', 'push', 'pop', 'peek', 'pop'], [[], [1], [2], [3], [], [], []]],
      [['MyQueue', 'push', 'pop', 'push', 'peek'], [[], [9], [], [8], []]],
      [['MyQueue', 'push', 'push', 'pop', 'push', 'pop', 'pop'], [[], [1], [2], [], [3], [], []]],
      [['MyQueue', 'push', 'peek', 'peek', 'pop'], [[], [7], [], [], []]],
      [['MyQueue', 'push', 'push', 'push', 'push', 'pop', 'pop'], [[], [4], [5], [6], [7], [], []]],
      [['MyQueue', 'push', 'pop', 'empty'], [[], [3], [], []]],
      [['MyQueue', 'push', 'push', 'peek', 'push', 'pop'], [[], [2], [4], [], [6], []]],
      [['MyQueue', 'push', 'push', 'pop', 'peek'], [[], [8], [1], [], []]],
      [['MyQueue', 'empty', 'push', 'push', 'pop'], [[], [], [1], [2], []]]
    ],
    solve: class MyQueue {
      constructor() { this.q = []; }
      push(x) { this.q.push(x); }
      pop() { return this.q.shift(); }
      peek() { return this.q[0]; }
      empty() { return this.q.length === 0; }
    }
  },
  {
    sr: 201,
    description: 'Implement a last-in-first-out (LIFO) stack `MyStack` using only queues (`push`, `pop`, `top`, `empty`).',
    constraints: ['1 <= x <= 9', 'pop and top are only called when non-empty'],
    hints: ['After pushing `x` into a single queue, rotate the previous `size - 1` elements behind `x`.'],
    executionSpec: {
      mode: 'design',
      className: 'MyStack',
      ctorParams: [],
      methods: [
        { name: 'push', params: [{ name: 'x', type: 'int' }], returnType: 'void' },
        { name: 'pop', params: [], returnType: 'int' },
        { name: 'top', params: [], returnType: 'int' },
        { name: 'empty', params: [], returnType: 'bool' }
      ]
    },
    inputs: [
      [['MyStack', 'push', 'push', 'top', 'pop', 'empty'], [[], [1], [2], [], [], []]],
      [['MyStack', 'empty', 'push', 'empty', 'pop', 'empty'], [[], [], [5], [], [], []]],
      [['MyStack', 'push', 'push', 'push', 'pop', 'top', 'pop'], [[], [1], [2], [3], [], [], []]],
      [['MyStack', 'push', 'pop', 'push', 'top'], [[], [9], [], [8], []]],
      [['MyStack', 'push', 'push', 'pop', 'push', 'pop', 'pop'], [[], [1], [2], [], [3], [], []]],
      [['MyStack', 'push', 'top', 'top', 'pop'], [[], [7], [], [], []]],
      [['MyStack', 'push', 'push', 'push', 'push', 'pop', 'pop'], [[], [4], [5], [6], [7], [], []]],
      [['MyStack', 'push', 'pop', 'empty'], [[], [3], [], []]],
      [['MyStack', 'push', 'push', 'top', 'push', 'pop'], [[], [2], [4], [], [6], []]],
      [['MyStack', 'push', 'push', 'pop', 'top'], [[], [8], [1], [], []]],
      [['MyStack', 'empty', 'push', 'push', 'pop'], [[], [], [1], [2], []]]
    ],
    solve: class MyStack {
      constructor() { this.s = []; }
      push(x) { this.s.push(x); }
      pop() { return this.s.pop(); }
      top() { return this.s[this.s.length - 1]; }
      empty() { return this.s.length === 0; }
    }
  },
  {
    sr: 202,
    description: 'Given a queue represented front-to-back as integer array `q` and an integer `k`, reverse the order of the first `k` elements leaving the rest in their original relative order.',
    constraints: ['1 <= k <= q.length <= 10^5'],
    hints: ['Push the first `k` elements onto a stack, enqueue them back, then rotate the remaining `n - k` elements to the rear.'],
    executionSpec: { methodName: 'modifyQueue', params: [{ name: 'q', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int[]' },
    inputs: [
      [[1, 2, 3, 4, 5], 3],
      [[4, 3, 2, 1], 4],
      [[1, 2, 3, 4], 1],
      [[5], 1],
      [[10, 20, 30, 40, 50], 2],
      [[7, 8, 9], 3],
      [[1, 2, 3, 4, 5, 6], 4],
      [[9, 8, 7, 6, 5], 2],
      [[0, 1, 2], 3],
      [[100, 200], 2],
      [[11, 22, 33, 44, 55, 66], 5]
    ],
    solve: (q, k) => [...q.slice(0, k).reverse(), ...q.slice(k)]
  },
  {
    sr: 203,
    description: 'Students stand in a queue preferring circular (`0`) or square (`1`) sandwiches stacked on `sandwiches`. Each step the front student takes the top sandwich if it matches or goes to the back of the queue. Return how many students are unable to eat.',
    constraints: ['1 <= students.length == sandwiches.length <= 100', 'Values are 0 or 1'],
    hints: ['Count total `0` and `1` preferences; stop as soon as the top sandwich has 0 remaining demand among students.'],
    executionSpec: { methodName: 'countStudents', params: [{ name: 'students', type: 'int[]' }, { name: 'sandwiches', type: 'int[]' }], returnType: 'int' },
    inputs: [
      [[1, 1, 0, 0], [0, 1, 0, 1]],
      [[1, 1, 1, 0, 0, 1], [1, 0, 0, 0, 1, 1]],
      [[0], [1]],
      [[0], [0]],
      [[1, 0], [0, 1]],
      [[0, 0, 0], [1, 0, 0]],
      [[1, 1, 1], [0, 1, 1]],
      [[0, 1, 0, 1], [1, 0, 1, 0]],
      [[1, 0, 0, 0], [0, 0, 1, 0]],
      [[0, 1, 1, 0], [0, 1, 1, 0]],
      [[1, 0, 1], [0, 0, 1]]
    ],
    solve: (students, sandwiches) => {
      const cnt = [0, 0];
      for (const s of students) cnt[s]++;
      for (const sw of sandwiches) { if (cnt[sw] === 0) break; cnt[sw]--; }
      return cnt[0] + cnt[1];
    }
  },
  {
    sr: 204,
    description: 'Given a string `s`, find the first non-repeating character in it and return its 0-based index. If it does not exist, return `-1`.',
    constraints: ['1 <= s.length <= 10^5', 's consists only of lowercase English letters'],
    hints: ['Count character frequencies in a first pass (or queue stream order), then return the first index with frequency 1.'],
    executionSpec: { methodName: 'firstUniqChar', params: [{ name: 's', type: 'string' }], returnType: 'int' },
    inputs: [['leetcode'], ['loveleetcode'], ['aabb'], ['z'], ['aabbccdd'], ['abcabcde'], ['swiss'], ['xxyz'], ['aabbc'], ['prepai'], ['a']],
    solve: (s) => {
      const m = new Map();
      for (const c of s) m.set(c, (m.get(c) || 0) + 1);
      for (let i = 0; i < s.length; i++) if (m.get(s[i]) === 1) return i;
      return -1;
    }
  },
  {
    sr: 205,
    description: 'Given an array `nums` and a sliding window size `k` moving left-to-right one step at a time, return the maximum element in each window.',
    constraints: ['1 <= nums.length <= 10^5', '1 <= k <= nums.length'],
    hints: ['Use a monotonic decreasing deque of indices: drop out-of-window front indices and smaller back indices in O(n) total time.'],
    executionSpec: { methodName: 'maxSlidingWindow', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int[]' },
    inputs: [
      [[1, 3, -1, -3, 5, 3, 6, 7], 3],
      [[1], 1],
      [[1, -1], 1],
      [[9, 11], 2],
      [[4, -2], 2],
      [[7, 2, 4], 2],
      [[5, 4, 3, 2, 1], 3],
      [[1, 2, 3, 4, 5], 3],
      [[1, 3, 1, 2, 0, 5], 3],
      [[-7, -8, 7, 5, 7, 1, 6, 0], 4],
      [[2, 2, 2, 2], 2]
    ],
    solve: (nums, k) => {
      const dq = [], res = [];
      for (let i = 0; i < nums.length; i++) {
        if (dq.length && dq[0] <= i - k) dq.shift();
        while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
        dq.push(i);
        if (i >= k - 1) res.push(nums[dq[0]]);
      }
      return res;
    }
  },
  {
    sr: 206,
    description: 'Given an array `nums` and integer `limit`, return the size of the longest non-empty subarray such that the absolute difference between any two elements of this subarray is less than or equal to `limit`.',
    constraints: ['1 <= nums.length <= 10^5', '0 <= limit <= 10^9'],
    hints: ['Maintain two monotonic deques (`maxDeque` and `minDeque`) as sliding window expands/shrinks.'],
    executionSpec: { methodName: 'longestSubarray', params: [{ name: 'nums', type: 'int[]' }, { name: 'limit', type: 'int' }], returnType: 'int' },
    inputs: [
      [[8, 2, 4, 7], 4],
      [[10, 1, 2, 4, 7, 2], 5],
      [[4, 2, 2, 2, 4, 4, 2, 2], 0],
      [[1], 0],
      [[1, 5, 6, 7, 8, 10, 6, 5, 6], 4],
      [[1, 2, 3, 4, 5], 1],
      [[5, 5, 5], 0],
      [[10, 20], 5],
      [[10, 20], 10],
      [[2, 5, 2], 3],
      [[4, 8, 5, 1, 7, 9], 3]
    ],
    solve: (nums, limit) => {
      const mx = [], mn = [];
      let l = 0, best = 0;
      for (let r = 0; r < nums.length; r++) {
        while (mx.length && nums[mx[mx.length - 1]] < nums[r]) mx.pop();
        while (mn.length && nums[mn[mn.length - 1]] > nums[r]) mn.pop();
        mx.push(r); mn.push(r);
        while (nums[mx[0]] - nums[mn[0]] > limit) {
          l++;
          if (mx[0] < l) mx.shift();
          if (mn[0] < l) mn.shift();
        }
        best = Math.max(best, r - l + 1);
      }
      return best;
    }
  },
  {
    sr: 207,
    description: 'Given an integer array `nums` and an integer `k`, return the maximum sum of a non-empty subsequence such that for every two consecutive integers in the subsequence `nums[i]` and `nums[j]` (`i < j`), `j - i <= k`.',
    constraints: ['1 <= k <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    hints: ['DP with monotonic decreasing deque tracking the max `dp[j]` over `j in [i - k, i - 1]`.'],
    executionSpec: { methodName: 'constrainedSubsetSum', params: [{ name: 'nums', type: 'int[]' }, { name: 'k', type: 'int' }], returnType: 'int' },
    inputs: [
      [[10, 2, -10, 5, 20], 2],
      [[-1, -2, -3], 1],
      [[10, -2, -10, -5, 20], 2],
      [[1], 1],
      [[-5], 1],
      [[1, -5, -20, 4, -1, 3, -6, -3], 2],
      [[4, 3, 2, 1], 1],
      [[-1, 5, -2, 6], 2],
      [[100, -1, -1, -1, 100], 3],
      [[100, -1, -1, -1, 100], 4],
      [[-8269, 3217, -4023, -4138, -683, 6455, -3621, 9242, 4015, -3790], 1]
    ],
    solve: (nums, k) => {
      const dp = [...nums], dq = []; let ans = nums[0];
      for (let i = 0; i < nums.length; i++) {
        if (dq.length && dq[0] < i - k) dq.shift();
        if (dq.length && dp[dq[0]] > 0) dp[i] += dp[dq[0]];
        ans = Math.max(ans, dp[i]);
        while (dq.length && dp[dq[dq.length - 1]] <= dp[i]) dq.pop();
        dq.push(i);
      }
      return ans;
    }
  }
];
