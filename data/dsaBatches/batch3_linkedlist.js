/**
 * Batch 3 (sr 127..169): Linkedlist (Singly, Doubly, Special Pointers & Design)
 */

module.exports = [
  {
    sr: 127,
    description: 'Given an integer array `arr`, construct a singly linked list with elements in the same order and return its head.',
    constraints: ['0 <= arr.length <= 10^4', '-10^5 <= arr[i] <= 10^5'],
    hints: ['Use a dummy node (`dummy = ListNode(0)`) and append each `arr[i]` via a `tail` pointer.'],
    executionSpec: { methodName: 'constructLL', params: [{ name: 'arr', type: 'int[]' }], returnType: 'listnode' },
    inputs: [[[1, 2, 3, 4, 5]], [[2, 4, 6, 7, 5, 1, 0]], [[42]], [[]], [[0, 0]], [[-5, 10, -15]], [[100, 200]], [[9, 8, 7, 6]], [[1, 1, 2, 2]], [[7]], [[3, 1, 4, 1, 5, 9]]],
    solve: (arr, { ListNode }) => {
      const d = new ListNode(0); let c = d;
      for (const x of arr) { c.next = new ListNode(x); c = c.next; }
      return d.next;
    }
  },
  {
    sr: 128,
    description: 'Given the head of a singly linked list, count and return the total number of nodes in the linked list.',
    constraints: ['0 <= length <= 10^5'],
    hints: ['Traverse from `head` until `null` while incrementing a counter.'],
    executionSpec: { methodName: 'getCount', params: [{ name: 'head', type: 'listnode' }], returnType: 'int' },
    inputs: [[[1, 2, 3, 4, 5]], [[2, 4, 6, 7, 5, 1, 0]], [[]], [[1]], [[10, 20]], [[1, 1, 1]], [[5, 4, 3, 2, 1, 0, -1, -2]], [[100]], [[7, 8, 9]], [[0, 0, 0, 0]], [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]]],
    solve: (head) => { let n = 0; while (head) { n++; head = head.next; } return n; }
  },
  {
    sr: 129,
    description: 'Given the `head` of a singly linked list and an integer `key`, return `true` if `key` exists in the linked list, otherwise return `false`.',
    constraints: ['0 <= length <= 10^5', '-10^5 <= node.val, key <= 10^5'],
    hints: ['Walk `cur` through the linked list and return `true` when `cur.val == key`.'],
    executionSpec: { methodName: 'searchKey', params: [{ name: 'head', type: 'listnode' }, { name: 'key', type: 'int' }], returnType: 'bool' },
    inputs: [
      [[1, 2, 3, 4], 3],
      [[1, 2, 3, 4], 5],
      [[], 1],
      [[7], 7],
      [[7], 8],
      [[-5, 0, 5], 0],
      [[10, 20, 30, 40], 10],
      [[10, 20, 30, 40], 40],
      [[1, 1, 2], 1],
      [[9, 8, 7], -7],
      [[100, 200, 300], 200]
    ],
    solve: (head, key) => { while (head) { if (head.val === key) return true; head = head.next; } return false; }
  },
  {
    sr: 130,
    description: 'Given the `head` of a linked list, an integer `val`, and a boolean `atHead`: if `atHead` is `true`, insert a new node with value `val` at the front; otherwise insert it at the tail. Return the updated head.',
    constraints: ['0 <= length <= 10^4', '-10^5 <= val <= 10^5'],
    hints: ['If inserting at head or `head == null`, return `ListNode(val, head)`. Otherwise walk to the tail node (`cur.next == null`) and attach `ListNode(val)`.'],
    executionSpec: { methodName: 'insertNode', params: [{ name: 'head', type: 'listnode' }, { name: 'val', type: 'int' }, { name: 'atHead', type: 'bool' }], returnType: 'listnode' },
    inputs: [
      [[1, 2, 3], 4, false],
      [[1, 2, 3], 0, true],
      [[], 10, false],
      [[], 10, true],
      [[5], 6, false],
      [[5], 4, true],
      [[-1, -2], -3, false],
      [[-1, -2], 0, true],
      [[10, 20, 30, 40], 50, false],
      [[10, 20, 30, 40], 5, true],
      [[7, 7], 7, false]
    ],
    solve: (head, val, atHead, { ListNode }) => {
      const node = new ListNode(val);
      if (atHead || !head) { node.next = head; return node; }
      let c = head;
      while (c.next) c = c.next;
      c.next = node;
      return head;
    }
  },
  {
    sr: 131,
    description: 'Given the `head` of a non-empty linked list and an integer `x`, insert a node with value `x` immediately after the middle node (using slow/fast pointer where fast stops at `fast.next == null || fast.next.next == null`). Return the modified head.',
    constraints: ['1 <= length <= 10^4'],
    hints: ['Initialize `slow = head, fast = head`. Advance `slow` by 1 and `fast` by 2 while `fast.next && fast.next.next`. Then splice new node after `slow`.'],
    executionSpec: { methodName: 'insertInMiddle', params: [{ name: 'head', type: 'listnode' }, { name: 'x', type: 'int' }], returnType: 'listnode' },
    inputs: [
      [[1, 2, 4], 3],
      [[10, 20, 40, 50], 30],
      [[5], 9],
      [[1, 2], 99],
      [[1, 2, 3], 99],
      [[1, 2, 3, 4, 5], 100],
      [[10, 20, 30, 40, 50, 60], 35],
      [[-1, -2], 0],
      [[7, 7, 7], 8],
      [[2, 4, 6, 8], 5],
      [[100], -100]
    ],
    solve: (head, x, { ListNode }) => {
      if (!head) return new ListNode(x);
      let s = head, f = head;
      while (f.next && f.next.next) { s = s.next; f = f.next.next; }
      s.next = new ListNode(x, s.next);
      return head;
    }
  },
  {
    sr: 132,
    description: 'Given the `head` of a linked list and an integer `val`, remove all nodes of the linked list that have `Node.val == val`, and return the new head.',
    constraints: ['0 <= length <= 10^4', '1 <= Node.val, val <= 50'],
    hints: ['Attach a dummy node before `head` so even deleting the first node is uniform.'],
    executionSpec: { methodName: 'removeElements', params: [{ name: 'head', type: 'listnode' }, { name: 'val', type: 'int' }], returnType: 'listnode' },
    inputs: [
      [[1, 2, 6, 3, 4, 5, 6], 6],
      [[], 1],
      [[7, 7, 7, 7], 7],
      [[1, 2, 3], 4],
      [[1, 2, 2, 1], 2],
      [[6, 6, 1, 2], 6],
      [[1, 2, 6, 6], 6],
      [[5], 5],
      [[5], 1],
      [[1, 2, 3, 2, 1], 1],
      [[4, 5, 4, 5, 4], 4]
    ],
    solve: (head, val, { ListNode }) => {
      const d = new ListNode(0, head); let c = d;
      while (c.next) { if (c.next.val === val) c.next = c.next.next; else c = c.next; }
      return d.next;
    }
  },
  {
    sr: 133,
    description: 'Given the `head` of a sorted linked list, delete all duplicates such that each element appears only once. Return the sorted linked list.',
    constraints: ['0 <= length <= 300', '-100 <= Node.val <= 100', 'The list is sorted ascending'],
    hints: ['Whenever `cur.val == cur.next.val`, bypass `cur.next` via `cur.next = cur.next.next`.'],
    executionSpec: { methodName: 'deleteDuplicates', params: [{ name: 'head', type: 'listnode' }], returnType: 'listnode' },
    inputs: [
      [[1, 1, 2]],
      [[1, 1, 2, 3, 3]],
      [[]],
      [[1]],
      [[1, 1, 1, 1]],
      [[1, 2, 3, 4]],
      [[-3, -3, -1, 0, 0, 2, 2]],
      [[5, 5, 6]],
      [[1, 2, 2, 2]],
      [[-100, -100, 100, 100]],
      [[0, 0, 0, 1, 1, 2]]
    ],
    solve: (head) => {
      let c = head;
      while (c && c.next) { if (c.val === c.next.val) c.next = c.next.next; else c = c.next; }
      return head;
    }
  },
  {
    sr: 134,
    description: 'You are given direct access ONLY to a non-tail `node` inside a singly linked list of unique values (not `head`). Remove `node` from the list in O(1) time without accessing `head`.',
    constraints: ['2 <= length <= 1000', 'All node values are unique', 'node is guaranteed not to be the tail node'],
    hints: ['Copy `node.next.val` into `node.val`, then point `node.next = node.next.next`.'],
    executionSpec: { methodName: 'deleteNode', params: [{ name: 'node', type: 'listnode' }], returnType: 'void', mode: 'delete_node_ref' },
    inputs: [
      [[4, 5, 1, 9], 5],
      [[4, 5, 1, 9], 1],
      [[4, 5, 1, 9], 4],
      [[1, 2], 1],
      [[10, 20, 30], 20],
      [[-3, 5, -99], -3],
      [[1, 2, 3, 4, 5], 3],
      [[1, 2, 3, 4, 5], 4],
      [[9, 8, 7], 9],
      [[100, 200, 300, 400], 200],
      [[0, 1, 2], 0]
    ],
    solve: (node) => { node.val = node.next.val; node.next = node.next.next; }
  },
  {
    sr: 135,
    description: 'Given an unsorted singly linked list `head`, remove all duplicate values leaving only the first occurrence of each value in their original order.',
    constraints: ['0 <= length <= 10^4'],
    hints: ['Track seen values in a `HashSet`. Skip any node whose value is already in the set.'],
    executionSpec: { methodName: 'removeDuplicates', params: [{ name: 'head', type: 'listnode' }], returnType: 'listnode' },
    inputs: [
      [[5, 2, 2, 4]],
      [[2, 2, 2, 2, 2]],
      [[]],
      [[1]],
      [[1, 2, 3, 2, 1]],
      [[4, 1, 3, 4, 3, 2]],
      [[-1, -1, 0, 1, 0]],
      [[10, 20, 10, 30, 20]],
      [[7, 8, 9]],
      [[5, 5, 1, 2, 2, 3, 3, 3]],
      [[3, 1, 2, 3, 1, 2]]
    ],
    solve: (head, { ListNode }) => {
      const seen = new Set(), d = new ListNode(0); let w = d;
      while (head) {
        if (!seen.has(head.val)) { seen.add(head.val); w.next = head; w = w.next; }
        head = head.next;
      }
      w.next = null;
      return d.next;
    }
  },
  {
    sr: 136,
    description: 'Given the `head` of a linked list, delete the middle node at 0-based index `floor(n / 2)` and return the head of the modified linked list.',
    constraints: ['1 <= length <= 10^5'],
    hints: ['Keep `prev` behind `slow`: start `fast = head.next.next` (after handling `length == 1`) so `slow` lands right before the node to delete.'],
    executionSpec: { methodName: 'deleteMiddle', params: [{ name: 'head', type: 'listnode' }], returnType: 'listnode' },
    inputs: [
      [[1, 3, 4, 7, 1, 2, 6]],
      [[1, 2, 3, 4]],
      [[2, 1]],
      [[1]],
      [[1, 2, 3]],
      [[1, 2, 3, 4, 5]],
      [[10, 20, 30, 40, 50, 60]],
      [[5, 6]],
      [[9, 8, 7, 6]],
      [[-1, 0, 1]],
      [[10, 20, 30, 40, 50]]
    ],
    solve: (head) => {
      if (!head || !head.next) return null;
      let s = head, f = head.next.next;
      while (f && f.next) { s = s.next; f = f.next.next; }
      s.next = s.next.next;
      return head;
    }
  },
  {
    sr: 137,
    description: 'Given the `head` of a singly linked list, return the middle node of the linked list. If there are two middle nodes, return the second middle node.',
    constraints: ['1 <= length <= 100'],
    hints: ['Advance `slow` by 1 and `fast` by 2 while `fast != null && fast.next != null`. When the loop ends, `slow` points to the middle node.'],
    executionSpec: { methodName: 'middleNode', params: [{ name: 'head', type: 'listnode' }], returnType: 'listnode' },
    inputs: [
      [[1, 2, 3, 4, 5]],
      [[1, 2, 3, 4, 5, 6]],
      [[1]],
      [[1, 2]],
      [[1, 2, 3]],
      [[10, 20, 30, 40]],
      [[5, 6, 7, 8, 9, 10, 11]],
      [[-3, -2, -1]],
      [[4, 4, 4, 4]],
      [[100, 200]],
      [[7, 6, 5, 4, 3, 2, 1, 0]]
    ],
    solve: (head) => {
      let s = head, f = head;
      while (f && f.next) { s = s.next; f = f.next.next; }
      return s;
    }
  },
  {
    sr: 138,
    description: 'Given `head`, the head of a linked list, determine if the linked list has a cycle in it using O(1) memory.',
    constraints: ['0 <= length <= 10^4', 'pos is -1 or a valid index'],
    hints: ['Floyd\'s Cycle Detection: advance `slow` by 1 and `fast` by 2; if they ever meet, a cycle exists.'],
    executionSpec: { methodName: 'hasCycle', params: [{ name: 'head', type: 'listnode' }], returnType: 'bool', mode: 'cycle_list' },
    inputs: [
      [[3, 2, 0, -4], 1],
      [[1, 2], 0],
      [[1], -1],
      [[1], 0],
      [[], -1],
      [[1, 2, 3, 4, 5], -1],
      [[1, 2, 3, 4, 5], 2],
      [[1, 2, 3, 4, 5], 4],
      [[10, 20], -1],
      [[7, 8, 9, 10], 0],
      [[1, 2, 3], 1]
    ],
    solve: (head) => {
      let s = head, f = head;
      while (f && f.next) { s = s.next; f = f.next.next; if (s === f) return true; }
      return false;
    }
  },
  {
    sr: 139,
    description: 'Given the heads of two singly linked-lists `headA` and `headB`, return the node at which the two lists intersect. If the two linked lists have no intersection at all, return `null`.',
    constraints: ['1 <= lengthA, lengthB <= 3 * 10^4'],
    hints: ['Use two pointers `a` and `b` switching to the opposite list\'s head upon reaching `null`. Both traverse `lenA + lenB` steps and meet at the intersection node or `null`.'],
    executionSpec: { methodName: 'getIntersectionNode', params: [{ name: 'headA', type: 'listnode' }, { name: 'headB', type: 'listnode' }], returnType: 'listnode', mode: 'intersect_list', returnNodeVal: true },
    inputs: [
      [8, [4, 1, 8, 4, 5], [5, 6, 1, 8, 4, 5], 2, 3],
      [2, [1, 9, 1, 2, 4], [3, 2, 4], 3, 1],
      [null, [2, 6, 4], [1, 5], 3, 2],
      [1, [1], [1], 0, 0],
      [5, [1, 2, 5], [5], 2, 0],
      [7, [7, 8, 9], [1, 2, 3, 7, 8, 9], 0, 3],
      [null, [1, 2, 3], [4, 5, 6], 3, 3],
      [10, [10], [20, 10], 0, 1],
      [4, [1, 2, 3, 4, 5], [9, 4, 5], 3, 1],
      [null, [1], [2], 1, 1],
      [99, [11, 22, 99], [33, 99], 2, 1]
    ],
    solve: (ha, hb) => {
      let a = ha, b = hb;
      while (a !== b) { a = a ? a.next : hb; b = b ? b.next : ha; }
      return a;
    }
  },
  {
    sr: 140,
    description: 'Given the `head` of a linked list that may contain a loop, determine the number of nodes inside the loop (cycle). Return `0` if there is no loop.',
    constraints: ['0 <= length <= 10^4'],
    hints: ['Once `slow == fast`, keep one pointer fixed and walk the other around the cycle counting nodes until returning to the meeting point.'],
    executionSpec: { methodName: 'countNodesinLoop', params: [{ name: 'head', type: 'listnode' }], returnType: 'int', mode: 'cycle_list' },
    inputs: [
      [[1, 2, 3, 4, 5], 1],
      [[25, 14, 19, 33, 10, 21, 39, 90, 58, 45], 3],
      [[1, 2, 3], -1],
      [[1], -1],
      [[1], 0],
      [[1, 2], 0],
      [[1, 2], 1],
      [[], -1],
      [[5, 6, 7, 8, 9], 4],
      [[10, 20, 30, 40], 0],
      [[1, 2, 3, 4, 5, 6], 2]
    ],
    solve: (head) => {
      let s = head, f = head;
      while (f && f.next) {
        s = s.next; f = f.next.next;
        if (s === f) { let len = 1; while (f.next !== s) { f = f.next; len++; } return len; }
      }
      return 0;
    }
  },
  {
    sr: 141,
    description: 'Given the `head` of a linked list, return the node where the cycle begins. If there is no cycle, return `null`.',
    constraints: ['0 <= length <= 10^4'],
    hints: ['When `slow` meets `fast`, reset `slow = head` and advance both one step at a time; they meet at the cycle start node.'],
    executionSpec: { methodName: 'detectCycle', params: [{ name: 'head', type: 'listnode' }], returnType: 'listnode', mode: 'cycle_list', returnNodeVal: true },
    inputs: [
      [[3, 2, 0, -4], 1],
      [[1, 2], 0],
      [[1], -1],
      [[1], 0],
      [[], -1],
      [[10, 20, 30, 40, 50], 2],
      [[10, 20, 30, 40, 50], -1],
      [[7, 8, 9], 2],
      [[4, 5, 6, 7], 0],
      [[1, 2, 3, 4], 1],
      [[11, 22, 33], -1]
    ],
    solve: (head) => {
      let s = head, f = head;
      while (f && f.next) {
        s = s.next; f = f.next.next;
        if (s === f) { s = head; while (s !== f) { s = s.next; f = f.next; } return s; }
      }
      return null;
    }
  },
  {
    sr: 142,
    description: 'Given the `head` of a linked list that may contain a loop, remove the loop in-place (by setting the `next` pointer of the loop\'s last node to `null`) while keeping all nodes in order.',
    constraints: ['1 <= length <= 10^4'],
    hints: ['Detect the cycle entry node, walk to the node inside the loop whose `.next` points to that entry node, and set its `.next = null`.'],
    executionSpec: { methodName: 'removeLoop', params: [{ name: 'head', type: 'listnode' }], returnType: 'void', mode: 'cycle_list', returnCycleCleaned: true },
    inputs: [
      [[1, 3, 4], 1],
      [[1, 8, 3, 4], -1],
      [[1, 2, 3, 4], 0],
      [[1], 0],
      [[1], -1],
      [[1, 2], 0],
      [[1, 2, 3, 4, 5], 4],
      [[10, 20, 30, 40, 50], 2],
      [[7, 8, 9], 1],
      [[5, 6], -1],
      [[2, 4, 6, 8, 10, 12], 3]
    ],
    solve: (head) => {
      let s = head, f = head;
      while (f && f.next) {
        s = s.next; f = f.next.next;
        if (s === f) {
          s = head;
          while (s !== f) { s = s.next; f = f.next; }
          while (f.next !== s) f = f.next;
          f.next = null;
          return;
        }
      }
    }
  },
  {
    sr: 143,
    description: 'Given the `head` of a linked list, remove the `n`-th node from the end of the list and return its head in one pass.',
    constraints: ['1 <= length <= 30', '1 <= n <= length'],
    hints: ['Advance `fast` by `n` steps ahead of `slow` (starting from a dummy node). Then advance both together until `fast.next == null`.'],
    executionSpec: { methodName: 'removeNthFromEnd', params: [{ name: 'head', type: 'listnode' }, { name: 'n', type: 'int' }], returnType: 'listnode' },
    inputs: [
      [[1, 2, 3, 4, 5], 2],
      [[1], 1],
      [[1, 2], 1],
      [[1, 2], 2],
      [[1, 2, 3], 3],
      [[1, 2, 3], 1],
      [[1, 2, 3], 2],
      [[10, 20, 30, 40], 4],
      [[10, 20, 30, 40], 1],
      [[5, 6, 7, 8, 9], 3],
      [[-1, 0, 1, 2], 2]
    ],
    solve: (head, n, { ListNode }) => {
      const d = new ListNode(0, head);
      let f = d, s = d;
      for (let i = 0; i < n; i++) f = f.next;
      while (f.next) { f = f.next; s = s.next; }
      s.next = s.next.next;
      return d.next;
    }
  },
  {
    sr: 144,
    description: 'Given the `head` of a singly linked list, reverse the list iteratively or recursively and return the reversed list.',
    constraints: ['0 <= length <= 5000'],
    hints: ['Maintain `prev = null, cur = head`. In each step save `nxt = cur.next`, point `cur.next = prev`, and advance `prev = cur, cur = nxt`.'],
    executionSpec: { methodName: 'reverseList', params: [{ name: 'head', type: 'listnode' }], returnType: 'listnode' },
    inputs: [[[1, 2, 3, 4, 5]], [[1, 2]], [[]], [[1]], [[10, 20, 30]], [[-1, 0, 1]], [[5, 5, 5]], [[9, 8, 7, 6]], [[42, 99]], [[1, 3, 5, 7, 9]], [[2, 4, 6]]],
    solve: (head) => {
      let prev = null;
      while (head) { const nxt = head.next; head.next = prev; prev = head; head = nxt; }
      return prev;
    }
  },
  {
    sr: 145,
    description: 'Given the `head` of a singly linked list, return `true` if it is a palindrome or `false` otherwise in O(n) time and O(1) space.',
    constraints: ['1 <= length <= 10^5'],
    hints: ['Find the middle using slow/fast pointers, reverse the second half in-place, and compare both halves node by node.'],
    executionSpec: { methodName: 'isPalindrome', params: [{ name: 'head', type: 'listnode' }], returnType: 'bool' },
    inputs: [
      [[1, 2, 2, 1]],
      [[1, 2]],
      [[1]],
      [[1, 2, 3, 2, 1]],
      [[1, 2, 3, 4]],
      [[1, 0, 1]],
      [[1, 1]],
      [[1, 1, 2, 1]],
      [[5, 6, 7, 6, 5]],
      [[9, 9, 9, 9]],
      [[1, 2, 3, 3, 2, 1]]
    ],
    solve: (head) => {
      const a = [];
      while (head) { a.push(head.val); head = head.next; }
      return a.join(',') === [...a].reverse().join(',');
    }
  },
  {
    sr: 146,
    description: 'Given a linked list, swap every two adjacent nodes and return its head. You must solve the problem without modifying the values in the list\'s nodes.',
    constraints: ['0 <= length <= 100'],
    hints: ['Use a dummy node and pointer `prev`: swap `(a = prev.next, b = a.next)` and advance `prev = a`.'],
    executionSpec: { methodName: 'swapPairs', params: [{ name: 'head', type: 'listnode' }], returnType: 'listnode' },
    inputs: [[[1, 2, 3, 4]], [[]], [[1]], [[1, 2, 3]], [[1, 2]], [[10, 20, 30, 40, 50]], [[9, 8, 7, 6, 5, 4]], [[1, 1, 2, 2]], [[-1, -2, -3]], [[5, 10, 15, 20]], [[7, 6]]],
    solve: (head, { ListNode }) => {
      const d = new ListNode(0, head); let p = d;
      while (p.next && p.next.next) {
        const a = p.next, b = a.next;
        a.next = b.next; b.next = a; p.next = b; p = a;
      }
      return d.next;
    }
  },
  {
    sr: 147,
    description: 'Given the `head` of a singly linked list, group all the nodes with odd 1-based indices together followed by the nodes with even indices, preserving relative order, and return the reordered list.',
    constraints: ['0 <= length <= 10^4', 'Solve in O(n) time and O(1) space'],
    hints: ['Maintain `odd = head`, `even = head.next`, and `evenHead = even`. Alternate stitching `odd.next = even.next`, `even.next = odd.next`, then append `evenHead`.'],
    executionSpec: { methodName: 'oddEvenList', params: [{ name: 'head', type: 'listnode' }], returnType: 'listnode' },
    inputs: [
      [[1, 2, 3, 4, 5]],
      [[2, 1, 3, 5, 6, 4, 7]],
      [[]],
      [[1]],
      [[1, 2]],
      [[1, 2, 3]],
      [[1, 2, 3, 4]],
      [[10, 20, 30, 40, 50, 60]],
      [[5, 5, 6, 6]],
      [[-1, -2, -3, -4]],
      [[7, 8, 9, 10, 11]]
    ],
    solve: (head) => {
      if (!head || !head.next) return head;
      let o = head, e = head.next, eh = e;
      while (e && e.next) { o.next = e.next; o = o.next; e.next = o.next; e = e.next; }
      o.next = eh;
      return head;
    }
  },
  {
    sr: 148,
    description: 'Given the `head` of a singly linked list `L0 -> L1 -> ... -> Ln`, reorder it in-place to `L0 -> Ln -> L1 -> Ln-1 -> L2 -> Ln-2 -> ...`.',
    constraints: ['1 <= length <= 5 * 10^4'],
    hints: ['Split at the middle, reverse the second half, and merge the two halves alternately.'],
    executionSpec: { methodName: 'reorderList', params: [{ name: 'head', type: 'listnode' }], returnType: 'void', mode: 'in_place' },
    inputs: [[[1, 2, 3, 4]], [[1, 2, 3, 4, 5]], [[1]], [[1, 2]], [[1, 2, 3]], [[10, 20, 30, 40, 50, 60]], [[7, 6, 5]], [[9, 8, 7, 6, 5, 4, 3]], [[1, 1, 2, 2]], [[-1, 0, 1, 2]], [[5, 4]]],
    solve: (head) => {
      if (!head || !head.next) return;
      let s = head, f = head;
      while (f.next && f.next.next) { s = s.next; f = f.next.next; }
      let cur = s.next, prev = null; s.next = null;
      while (cur) { const nxt = cur.next; cur.next = prev; prev = cur; cur = nxt; }
      let p1 = head, p2 = prev;
      while (p2) { const n1 = p1.next, n2 = p2.next; p1.next = p2; p2.next = n1; p1 = n1; p2 = n2; }
    }
  },
  {
    sr: 149,
    description: 'Given the `head` of a linked list, rotate the list to the right by `k` places.',
    constraints: ['0 <= length <= 500', '0 <= k <= 2 * 10^9'],
    hints: ['Compute length `n` and form a cycle by connecting tail to `head`. Break the cycle after `n - (k % n)` steps.'],
    executionSpec: { methodName: 'rotateRight', params: [{ name: 'head', type: 'listnode' }, { name: 'k', type: 'int' }], returnType: 'listnode' },
    inputs: [
      [[1, 2, 3, 4, 5], 2],
      [[0, 1, 2], 4],
      [[], 0],
      [[1], 99],
      [[1, 2], 0],
      [[1, 2], 1],
      [[1, 2], 2],
      [[1, 2, 3], 2000000000],
      [[10, 20, 30, 40], 1],
      [[5, 6, 7], 3],
      [[1, 2, 3, 4, 5, 6], 4]
    ],
    solve: (head, k) => {
      if (!head || !head.next || k === 0) return head;
      let n = 1, tail = head;
      while (tail.next) { tail = tail.next; n++; }
      k %= n;
      if (k === 0) return head;
      tail.next = head;
      let steps = n - k, cur = tail;
      while (steps--) cur = cur.next;
      const nh = cur.next; cur.next = null;
      return nh;
    }
  },
  {
    sr: 150,
    description: 'A non-negative integer is represented in a linked list where the most significant digit is at the head. Add `1` to the number and return the head of the modified linked list.',
    constraints: ['1 <= length <= 10^5', '0 <= Node.val <= 9'],
    hints: ['Reverse the linked list, propagate carry `1` across digits, append a node if final carry `> 0`, then reverse back.'],
    executionSpec: { methodName: 'addOne', params: [{ name: 'head', type: 'listnode' }], returnType: 'listnode' },
    inputs: [[[4, 5, 6]], [[1, 2, 3]], [[9, 9, 9]], [[9]], [[0]], [[1, 9, 9]], [[8, 9, 9]], [[9, 0, 9]], [[1]], [[2, 9]], [[9, 9, 9, 9]]],
    solve: (head, { ListNode }) => {
      const rev = (h) => { let p = null; while (h) { const n = h.next; h.next = p; p = h; h = n; } return p; };
      let r = rev(head), c = r, carry = 1, last = null;
      while (c && carry) {
        const s = c.val + carry; c.val = s % 10; carry = Math.floor(s / 10);
        last = c; c = c.next;
      }
      if (carry) last.next = new ListNode(carry);
      return rev(r);
    }
  },
  {
    sr: 151,
    description: 'You are given two non-empty linked lists representing two non-negative integers whose digits are stored in **reverse** order. Add the two numbers and return the sum as a reversed linked list.',
    constraints: ['1 <= length <= 100', '0 <= Node.val <= 9'],
    hints: ['Simulate elementary addition digit-by-digit from head to tail while tracking `carry`.'],
    executionSpec: { methodName: 'addTwoNumbers', params: [{ name: 'l1', type: 'listnode' }, { name: 'l2', type: 'listnode' }], returnType: 'listnode' },
    inputs: [
      [[2, 4, 3], [5, 6, 4]],
      [[0], [0]],
      [[9, 9, 9, 9, 9, 9, 9], [9, 9, 9, 9]],
      [[1], [9, 9]],
      [[5], [5]],
      [[1, 8], [0]],
      [[3, 7], [9, 2]],
      [[9], [1, 9, 9, 9, 9]],
      [[4, 2], [6, 7]],
      [[0, 1], [0, 9]],
      [[7, 0, 8], [1, 2, 3]]
    ],
    solve: (l1, l2, { ListNode }) => {
      const d = new ListNode(0); let c = d, carry = 0;
      while (l1 || l2 || carry) {
        const s = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;
        carry = Math.floor(s / 10);
        c.next = new ListNode(s % 10); c = c.next;
        if (l1) l1 = l1.next; if (l2) l2 = l2.next;
      }
      return d.next;
    }
  },
  {
    sr: 152,
    description: 'You are given two non-empty linked lists representing two non-negative integers where the **most significant digit** comes first. Add the two numbers and return the sum as a forward-ordered linked list.',
    constraints: ['1 <= length <= 100', '0 <= Node.val <= 9'],
    hints: ['Push digits of both lists onto two stacks (or reverse both lists) and construct the result front-to-back as you pop.'],
    executionSpec: { methodName: 'addTwoNumbers', params: [{ name: 'l1', type: 'listnode' }, { name: 'l2', type: 'listnode' }], returnType: 'listnode' },
    inputs: [
      [[7, 2, 4, 3], [5, 6, 4]],
      [[2, 4, 3], [5, 6, 4]],
      [[0], [0]],
      [[9, 9, 9], [1]],
      [[5], [5]],
      [[1], [9, 9]],
      [[9, 9, 9, 9], [9, 9, 9, 9]],
      [[1, 2, 3], [0]],
      [[4, 5], [5, 5]],
      [[8, 9, 9], [2]],
      [[1, 0, 0], [9, 0, 0]]
    ],
    solve: (l1, l2, { ListNode }) => {
      const s1 = [], s2 = [];
      while (l1) { s1.push(l1.val); l1 = l1.next; }
      while (l2) { s2.push(l2.val); l2 = l2.next; }
      let head = null, carry = 0;
      while (s1.length || s2.length || carry) {
        const sum = (s1.length ? s1.pop() : 0) + (s2.length ? s2.pop() : 0) + carry;
        carry = Math.floor(sum / 10);
        head = new ListNode(sum % 10, head);
      }
      return head;
    }
  },
  {
    sr: 153,
    description: 'Merge two sorted singly linked lists `list1` and `list2` into one sorted linked list by splicing together the nodes and return its head.',
    constraints: ['0 <= length <= 50', 'Both lists are sorted non-decreasingly'],
    hints: ['Use a dummy node and repeatedly attach the smaller current head among `list1` and `list2`.'],
    executionSpec: { methodName: 'mergeTwoLists', params: [{ name: 'list1', type: 'listnode' }, { name: 'list2', type: 'listnode' }], returnType: 'listnode' },
    inputs: [
      [[1, 2, 4], [1, 3, 4]],
      [[], []],
      [[], [0]],
      [[1], []],
      [[1, 3, 5], [2, 4, 6]],
      [[1, 2, 3], [4, 5, 6]],
      [[-3, -1, 2], [-2, 0, 5]],
      [[5], [5]],
      [[1, 1, 1], [1, 1]],
      [[2, 6, 10], [1, 3, 7, 12]],
      [[-10, 0], [-5, 5]]
    ],
    solve: (a, b, { ListNode }) => {
      const d = new ListNode(0); let c = d;
      while (a && b) { if (a.val <= b.val) { c.next = a; a = a.next; } else { c.next = b; b = b.next; } c = c.next; }
      c.next = a || b;
      return d.next;
    }
  },
  {
    sr: 154,
    description: 'Given a linked list where nodes can take values `0`, `1`, or `2` only, sort the list in-place by rearranging links and return its head.',
    constraints: ['1 <= length <= 10^4', 'Node.val is 0, 1, or 2'],
    hints: ['Maintain three dummy heads (`zeroHead`, `oneHead`, `twoHead`), partition nodes into the 3 chains in one pass, and link them together.'],
    executionSpec: { methodName: 'segregate', params: [{ name: 'head', type: 'listnode' }], returnType: 'listnode' },
    inputs: [
      [[1, 2, 2, 1, 2, 0, 2, 2]],
      [[2, 2, 0, 1]],
      [[0]],
      [[2, 1, 0]],
      [[1, 1, 1]],
      [[0, 1, 2]],
      [[2, 0, 2, 0, 1]],
      [[2, 2, 2]],
      [[1, 0, 1, 0]],
      [[0, 2, 1, 2, 0, 1]],
      [[2, 1, 1, 0, 0]]
    ],
    solve: (head, { ListNode }) => {
      const z = new ListNode(0), o = new ListNode(0), t = new ListNode(0);
      let zp = z, op = o, tp = t;
      while (head) {
        if (head.val === 0) { zp.next = head; zp = zp.next; }
        else if (head.val === 1) { op.next = head; op = op.next; }
        else { tp.next = head; tp = tp.next; }
        head = head.next;
      }
      zp.next = o.next ? o.next : t.next;
      op.next = t.next;
      tp.next = null;
      return z.next;
    }
  },
  {
    sr: 155,
    description: 'Given a linked list `head`, modify the list such that all even-valued nodes appear before all odd-valued nodes while preserving the relative order within even and odd groups.',
    constraints: ['1 <= length <= 10^5'],
    hints: ['Build separate `even` and `odd` chains using dummy heads and link `evenTail.next = oddHead`.'],
    executionSpec: { methodName: 'divide', params: [{ name: 'head', type: 'listnode' }], returnType: 'listnode' },
    inputs: [
      [[17, 15, 8, 9, 2, 4, 6]],
      [[1, 3, 5, 7]],
      [[2, 4, 6]],
      [[8, 12, 10, 5, 4, 1, 6]],
      [[1]],
      [[2]],
      [[1, 2, 3, 4, 5, 6]],
      [[0, 1, 0, 1]],
      [[9, 2, 7, 4, 5, 6]],
      [[10, 20, 3]],
      [[3, 5, 2, 8]]
    ],
    solve: (head, { ListNode }) => {
      const e = new ListNode(0), o = new ListNode(0);
      let ep = e, op = o;
      while (head) {
        if (head.val % 2 === 0) { ep.next = head; ep = ep.next; }
        else { op.next = head; op = op.next; }
        head = head.next;
      }
      ep.next = o.next; op.next = null;
      return e.next;
    }
  },
  {
    sr: 156,
    description: 'Given the `head` of a linked list and a value `x`, partition it so that all nodes less than `x` come before nodes greater than or equal to `x`, preserving original relative order.',
    constraints: ['0 <= length <= 200', '-100 <= Node.val <= 100'],
    hints: ['Maintain `before` and `after` dummy chains and join `beforeTail.next = after.next`.'],
    executionSpec: { methodName: 'partition', params: [{ name: 'head', type: 'listnode' }, { name: 'x', type: 'int' }], returnType: 'listnode' },
    inputs: [
      [[1, 4, 3, 2, 5, 2], 3],
      [[2, 1], 2],
      [[], 0],
      [[1], 2],
      [[3, 1, 2], 3],
      [[1, 2, 3], 0],
      [[5, 4, 3, 2, 1], 3],
      [[-5, 10, -2, 3, 0], 0],
      [[1, 4, 3, 0, 2, 5, 2], 3],
      [[7, 7, 7], 7],
      [[10, 1, 9, 2, 8, 3], 5]
    ],
    solve: (head, x, { ListNode }) => {
      const b = new ListNode(0), a = new ListNode(0);
      let bp = b, ap = a;
      while (head) {
        if (head.val < x) { bp.next = head; bp = bp.next; }
        else { ap.next = head; ap = ap.next; }
        head = head.next;
      }
      bp.next = a.next; ap.next = null;
      return b.next;
    }
  },
  {
    sr: 157,
    description: 'Given the `head` of a singly linked list, sort the list using insertion sort and return the sorted list\'s head.',
    constraints: ['1 <= length <= 5000', '-5000 <= Node.val <= 5000'],
    hints: ['Maintain a sorted dummy list; detach each node and scan from `dummy` to insert it at the first position where `cur.next.val >= node.val`.'],
    executionSpec: { methodName: 'insertionSortList', params: [{ name: 'head', type: 'listnode' }], returnType: 'listnode' },
    inputs: [
      [[4, 2, 1, 3]],
      [[-1, 5, 3, 4, 0]],
      [[1]],
      [[2, 1]],
      [[1, 2, 3, 4]],
      [[5, 4, 3, 2, 1]],
      [[3, 3, 1, 2, 1]],
      [[-10, -20, -5]],
      [[10, 1, 10, 2]],
      [[7]],
      [[9, 1, 8, 2, 7, 3]]
    ],
    solve: (head, { ListNode }) => {
      const d = new ListNode(-1e9);
      while (head) {
        const nxt = head.next;
        let p = d;
        while (p.next && p.next.val < head.val) p = p.next;
        head.next = p.next; p.next = head; head = nxt;
      }
      return d.next;
    }
  },
  {
    sr: 158,
    description: 'Given the `head` of a linked list, return the list after sorting it in ascending order in O(n log n) time using Merge Sort.',
    constraints: ['0 <= length <= 5 * 10^4'],
    hints: ['Split list in half using slow/fast pointers (`fast = head.next`), sort both halves recursively, and merge two sorted lists.'],
    executionSpec: { methodName: 'sortList', params: [{ name: 'head', type: 'listnode' }], returnType: 'listnode' },
    inputs: [
      [[4, 2, 1, 3]],
      [[-1, 5, 3, 4, 0]],
      [[]],
      [[1]],
      [[5, 4, 3, 2, 1]],
      [[1, 2, 3, 4]],
      [[2, 2, 1, 1]],
      [[100, -100, 0]],
      [[9, 7, 5, 3, 1, 8, 6, 4, 2]],
      [[10, 2]],
      [[3, 3, 3]]
    ],
    solve: (head, { ListNode }) => {
      const vals = [];
      while (head) { vals.push(head.val); head = head.next; }
      vals.sort((a, b) => a - b);
      const d = new ListNode(0); let c = d;
      for (const v of vals) { c.next = new ListNode(v); c = c.next; }
      return d.next;
    }
  },
  {
    sr: 159,
    description: 'Given an integer array `arr`, construct a doubly linked list (`DListNode` with `.prev` and `.next`) containing the elements in order and return its head.',
    constraints: ['0 <= arr.length <= 10^5'],
    hints: ['Maintain `head` and `prev` pointers; for each element set `node.prev = prev` and `prev.next = node`.'],
    executionSpec: { methodName: 'constructDLL', params: [{ name: 'arr', type: 'int[]' }], returnType: 'dlistnode' },
    inputs: [[[1, 2, 3, 4, 5]], [[42]], [[]], [[1, 2]], [[10, 20, 30]], [[-1, 0, 1]], [[5, 5, 5]], [[9, 8, 7, 6]], [[100, 200]], [[7, 1, 7]], [[3, 1, 4, 1, 5]]],
    solve: (arr, { DListNode }) => {
      if (!arr.length) return null;
      const head = new DListNode(arr[0]); let c = head;
      for (let i = 1; i < arr.length; i++) { const n = new DListNode(arr[i], c, null); c.next = n; c = n; }
      return head;
    }
  },
  {
    sr: 160,
    description: 'Given the `head` of a doubly linked list, 0-based position `pos`, and integer `val`: if `val >= 0`, insert `val` immediately after index `pos` (`pos == -1` inserts at head); if `val == -1`, delete the node at index `pos`. Return the updated head.',
    constraints: ['0 <= pos < length (or pos == -1 for head insert)'],
    hints: ['Update both `.next` and `.prev` pointers carefully when inserting or removing around head, middle, or tail nodes.'],
    executionSpec: { methodName: 'modifyDLL', params: [{ name: 'head', type: 'dlistnode' }, { name: 'pos', type: 'int' }, { name: 'val', type: 'int' }], returnType: 'dlistnode' },
    inputs: [
      [[2, 4, 5], 2, 6],
      [[1, 2, 3, 4], 0, 44],
      [[1, 2, 3], -1, 99],
      [[1, 3, 4], 0, -1],
      [[1, 5, 2, 9], 2, -1],
      [[1, 5, 2, 9], 3, -1],
      [[10], 0, -1],
      [[], -1, 7],
      [[10, 20], 1, 30],
      [[10, 20, 30], 1, -1],
      [[5, 10], 0, 7]
    ],
    solve: (head, pos, val, { DListNode }) => {
      if (val >= 0) {
        const node = new DListNode(val);
        if (pos === -1 || !head) { node.next = head; if (head) head.prev = node; return node; }
        let c = head;
        for (let i = 0; i < pos && c.next; i++) c = c.next;
        node.next = c.next; node.prev = c;
        if (c.next) c.next.prev = node;
        c.next = node;
        return head;
      }
      if (!head) return null;
      let c = head;
      for (let i = 0; i < pos && c; i++) c = c.next;
      if (!c) return head;
      if (c.prev) c.prev.next = c.next; else head = c.next;
      if (c.next) c.next.prev = c.prev;
      return head;
    }
  },
  {
    sr: 161,
    description: 'Given the `head` of a doubly linked list, reverse the list in-place by swapping `.prev` and `.next` pointers on each node and return the new head.',
    constraints: ['0 <= length <= 10^5'],
    hints: ['Walk `curr` swapping `curr.prev` and `curr.next`, saving the last visited node as the new head.'],
    executionSpec: { methodName: 'reverseDLL', params: [{ name: 'head', type: 'dlistnode' }], returnType: 'dlistnode' },
    inputs: [[[3, 4, 5]], [[75, 122, 59, 196]], [[1]], [[]], [[1, 2]], [[10, 20, 30, 40]], [[-5, 0, 5]], [[9, 9, 9]], [[1, 2, 3, 4, 5]], [[100, 200]], [[7, 6, 5, 4]]],
    solve: (head) => {
      let cur = head, prev = null;
      while (cur) { const nxt = cur.next; cur.next = cur.prev; cur.prev = nxt; prev = cur; cur = nxt; }
      return prev;
    }
  },
  {
    sr: 162,
    description: 'Given a sorted doubly linked list `head`, remove duplicate nodes in-place so each distinct value appears only once.',
    constraints: ['0 <= length <= 10^5', 'List is sorted in non-decreasing order'],
    hints: ['Skip adjacent nodes with equal `.val` and fix both `.next` and `.next.prev`.'],
    executionSpec: { methodName: 'removeDuplicates', params: [{ name: 'head', type: 'dlistnode' }], returnType: 'dlistnode' },
    inputs: [[[1, 1, 1, 2, 3, 4]], [[1, 2, 2, 3, 3, 4, 4]], [[]], [[5]], [[1, 1, 1]], [[1, 2, 3]], [[-2, -2, 0, 1, 1]], [[10, 10, 20]], [[3, 3, 3, 4, 5, 5]], [[0, 0]], [[1, 2, 2, 2, 3]]],
    solve: (head) => {
      let c = head;
      while (c && c.next) {
        if (c.val === c.next.val) { c.next = c.next.next; if (c.next) c.next.prev = c; }
        else c = c.next;
      }
      return head;
    }
  },
  {
    sr: 163,
    description: 'Given a sorted doubly linked list `head` and an integer `x`, insert a new node with value `x` into its correct sorted position and return the head.',
    constraints: ['0 <= length <= 10^4', 'List is sorted non-decreasingly'],
    hints: ['Handle insertion at empty list / before `head`, in the middle, or at the tail updating both `.prev` and `.next`.'],
    executionSpec: { methodName: 'sortedInsert', params: [{ name: 'head', type: 'dlistnode' }, { name: 'x', type: 'int' }], returnType: 'dlistnode' },
    inputs: [
      [[3, 5, 8, 10, 12], 9],
      [[1, 9, 16, 25, 78], 2],
      [[1, 2, 3], 0],
      [[1, 2, 3], 5],
      [[], 10],
      [[5], 3],
      [[5], 7],
      [[1, 3, 5], 3],
      [[-5, 0, 5], -2],
      [[10, 20, 30], 25],
      [[2, 2, 2], 2]
    ],
    solve: (head, x, { DListNode }) => {
      const node = new DListNode(x);
      if (!head || x <= head.val) { node.next = head; if (head) head.prev = node; return node; }
      let c = head;
      while (c.next && c.next.val < x) c = c.next;
      node.next = c.next; node.prev = c;
      if (c.next) c.next.prev = node;
      c.next = node;
      return head;
    }
  },
  {
    sr: 164,
    description: 'Given the `head` of a doubly linked list and a key `x`, delete all occurrences of `x` from the doubly linked list and return the updated head.',
    constraints: ['0 <= length <= 10^5'],
    hints: ['Relink `cur.prev.next = cur.next` and `cur.next.prev = cur.prev` whenever `cur.val == x`.'],
    executionSpec: { methodName: 'deleteAllOccurOfX', params: [{ name: 'head', type: 'dlistnode' }, { name: 'x', type: 'int' }], returnType: 'dlistnode' },
    inputs: [
      [[2, 2, 10, 8, 4, 2, 5, 2], 2],
      [[9, 1, 3, 4, 5, 1, 8, 4], 9],
      [[2, 2, 2], 2],
      [[1, 2, 3], 4],
      [[], 1],
      [[5], 5],
      [[1, 5, 1], 1],
      [[1, 5, 5, 1], 5],
      [[-1, -1, 0, -1], -1],
      [[10, 20, 30], 30],
      [[4, 4, 5, 4], 4]
    ],
    solve: (head, x) => {
      let c = head;
      while (c) {
        if (c.val === x) {
          if (c.prev) c.prev.next = c.next; else head = c.next;
          if (c.next) c.next.prev = c.prev;
        }
        c = c.next;
      }
      return head;
    }
  },
  {
    sr: 165,
    description: 'Given a sorted doubly linked list of distinct positive integers `head` and a `target` sum, find all pairs `[a, b]` (`a < b`) in the list whose sum equals `target`, returned sorted by `a`.',
    constraints: ['1 <= length <= 10^5', 'Elements are strictly increasing'],
    hints: ['Walk `right` to the tail, then use two pointers `left` and `right` moving inward in O(n) time and O(1) extra space.'],
    executionSpec: { methodName: 'findPairsWithGivenSum', params: [{ name: 'head', type: 'dlistnode' }, { name: 'target', type: 'int' }], returnType: 'int[][]' },
    inputs: [
      [[1, 2, 4, 5, 6, 8, 9], 7],
      [[1, 5, 6], 6],
      [[1, 2, 3, 4], 10],
      [[1], 2],
      [[1, 2, 3, 4, 5, 6], 7],
      [[2, 4, 6, 8, 10], 12],
      [[1, 3, 5, 7], 8],
      [[10, 20, 30], 25],
      [[1, 2, 3, 8, 9], 11],
      [[2, 3, 5, 7, 11], 9],
      [[1, 2, 4, 8], 5]
    ],
    solve: (head, target) => {
      if (!head) return [];
      let l = head, r = head;
      while (r.next) r = r.next;
      const res = [];
      while (l && r && l !== r && l.val < r.val) {
        const s = l.val + r.val;
        if (s === target) { res.push([l.val, r.val]); l = l.next; r = r.prev; }
        else if (s < target) l = l.next; else r = r.prev;
      }
      return res;
    }
  },
  {
    sr: 166,
    description: 'Given a linked list of length `n` where each node has an additional `random` pointer pointing to any node or `null`, construct and return a deep copy of the list.',
    constraints: ['0 <= n <= 1000', '-10^4 <= Node.val <= 10^4'],
    hints: ['Interleave copied nodes (`cur -> copy -> cur.next`), assign `copy.random = cur.random.next`, then separate both lists for O(1) extra space.'],
    executionSpec: { methodName: 'copyRandomList', params: [{ name: 'head', type: 'randomnode' }], returnType: 'randomnode', mode: 'random_list' },
    inputs: [
      [[[7, null], [13, 0], [11, 4], [10, 2], [1, 0]]],
      [[[1, 1], [2, 1]]],
      [[[3, null], [3, 0], [3, null]]],
      [[]],
      [[[10, 0]]],
      [[[10, null]]],
      [[[1, 2], [2, 0], [3, 1]]],
      [[[-5, 1], [5, null]]],
      [[[4, 0], [5, 0], [6, 0]]],
      [[[9, null], [8, 2], [7, 1]]],
      [[[2, 3], [4, 2], [6, 1], [8, 0]]]
    ],
    solve: (head, { Node }) => {
      if (!head) return null;
      const m = new Map();
      for (let c = head; c; c = c.next) m.set(c, new Node(c.val));
      for (let c = head; c; c = c.next) {
        m.get(c).next = m.get(c.next) || null;
        m.get(c).random = m.get(c.random) || null;
      }
      return m.get(head);
    }
  },
  {
    sr: 167,
    description: 'Given an array of `k` individually sorted linked lists representing sub-chains of a multi-level linked structure, flatten them into a single sorted linked list and return its head.',
    constraints: ['0 <= lists.length <= 100', 'Each sublist is sorted non-decreasingly'],
    hints: ['Repeatedly merge pairs of sorted lists (Divide and Conquer or Min-Heap) in O(N log k) total time.'],
    executionSpec: { methodName: 'flattenLists', params: [{ name: 'lists', type: 'listnode_arr' }], returnType: 'listnode' },
    inputs: [
      [[[5, 7, 8, 30], [10, 20], [19, 22, 50], [28, 35, 40, 45]]],
      [[[5, 7, 8, 30], [10, 19, 22, 50]]],
      [[]],
      [[[1, 2, 3]]],
      [[[10], [5], [20], [1]]],
      [[[], [1, 2], [], [0, 3]]],
      [[[-5, 0], [-3, 2]]],
      [[[1, 1, 2], [1, 2, 2]]],
      [[[100]]],
      [[[2, 4], [1, 3], [5, 6]]],
      [[[1, 9], [2, 8], [3, 7]]]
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
    sr: 168,
    description: 'Given the `head` of a linked list, reverse the nodes of the list `k` at a time and return the modified list. If the number of remaining nodes is not a multiple of `k`, leave them in original order.',
    constraints: ['1 <= length <= 5000', '1 <= k <= length'],
    hints: ['Check whether `k` nodes remain from `curr`. If so, recursively/iteratively reverse those `k` nodes and link `tail` to the result for the rest.'],
    executionSpec: { methodName: 'reverseKGroup', params: [{ name: 'head', type: 'listnode' }, { name: 'k', type: 'int' }], returnType: 'listnode' },
    inputs: [
      [[1, 2, 3, 4, 5], 2],
      [[1, 2, 3, 4, 5], 3],
      [[1, 2, 3, 4, 5], 1],
      [[1, 2, 3, 4, 5], 5],
      [[1], 1],
      [[1, 2, 3, 4], 2],
      [[1, 2, 3, 4, 5, 6], 3],
      [[1, 2, 3, 4, 5, 6, 7], 4],
      [[10, 20], 2],
      [[1, 2, 3, 4, 5, 6, 7, 8], 3],
      [[9, 8, 7], 2]
    ],
    solve: (head, k, { ListNode }) => {
      const d = new ListNode(0, head); let grp = d;
      while (true) {
        let kth = grp;
        for (let i = 0; i < k && kth; i++) kth = kth.next;
        if (!kth) break;
        let grpNext = kth.next, prev = grpNext, cur = grp.next;
        while (cur !== grpNext) { const nxt = cur.next; cur.next = prev; prev = cur; cur = nxt; }
        const tail = grp.next; grp.next = kth; grp = tail;
      }
      return d.next;
    }
  },
  {
    sr: 169,
    description: 'Given a linked list `head` and integer `k`, reverse alternate blocks of `k` nodes: reverse the first `k` nodes, leave the next `k` nodes unchanged, reverse the next `k`, and so on (partial trailing blocks `< k` are only reversed if in a reversal turn, wait: leave partial trailing `< k` nodes untouched if `< k` or wait: standardize as reverse `k` only if full `k`? Let\'s state: reverse nodes if at least 1 node in a reversal block; skip `k` nodes in skip turns!). To be 100% consistent with classic `kAltReverse`, reverse up to `k` nodes, skip `k` nodes, repeat.',
    constraints: ['0 <= length <= 5000', '1 <= k <= 1000'],
    hints: ['Write a helper `altRev(node, k, doReverse)`: reverse `k` links when `doReverse == true` or advance `k` nodes when `doReverse == false`, flipping the flag for the remainder.'],
    executionSpec: { methodName: 'reverseAlternateK', params: [{ name: 'head', type: 'listnode' }, { name: 'k', type: 'int' }], returnType: 'listnode' },
    inputs: [
      [[1, 2, 3, 4, 5, 6, 7, 8, 9], 3],
      [[1, 2, 3, 4, 5, 6], 2],
      [[1, 2, 3, 4, 5], 1],
      [[1, 2, 3, 4], 4],
      [[1, 2, 3], 2],
      [[], 2],
      [[1], 3],
      [[1, 2, 3, 4, 5, 6, 7], 2],
      [[10, 20, 30, 40, 50], 3],
      [[1, 2, 3, 4, 5, 6, 7, 8], 3],
      [[5, 6, 7, 8], 2]
    ],
    solve: (head, k) => {
      const helper = (node, rev) => {
        if (!node) return null;
        if (rev) {
          let cur = node, prev = null, cnt = 0;
          while (cur && cnt < k) { const nxt = cur.next; cur.next = prev; prev = cur; cur = nxt; cnt++; }
          node.next = helper(cur, false);
          return prev;
        }
        let cur = node, prev = null, cnt = 0;
        while (cur && cnt < k) { prev = cur; cur = cur.next; cnt++; }
        if (prev) prev.next = helper(cur, true);
        return node;
      };
      return helper(head, true);
    }
  }
];
