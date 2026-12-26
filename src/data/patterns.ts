import { PatternDef } from '../types';

export const PATTERNS: PatternDef[] = [
  {
    number: 1,
    id: 'sliding-window',
    name: 'Sliding Window',
    category: 'Arrays & Strings',
    signal: 'Contiguous subarray/substring asking for longest, shortest, or count meeting a monotonic window constraint.',
    templateHint: `let l = 0, best = 0;
for (let r = 0; r < n; r++) {
  // expand window with s[r]
  while (windowInvalid()) {
    // shrink window from s[l++]
  }
  best = Math.max(best, r - l + 1);
}`,
    problemIds: [3, 76, 209, 424, 567, 904],
  },
  {
    number: 2,
    id: 'two-pointers',
    name: 'Two Pointers',
    category: 'Arrays & Strings',
    signal: 'Sorted array or pair/triplet/quadruplet target, or optimizing area/water between left and right boundaries.',
    templateHint: `let l = 0, r = n - 1;
while (l < r) {
  const val = combine(a[l], a[r]);
  if (val === target) { /* record */ l++; r--; }
  else if (val < target) l++;
  else r--;
}`,
    problemIds: [11, 15, 16, 18, 42, 167],
  },
  {
    number: 3,
    id: 'fast-slow-pointers',
    name: 'Fast / Slow Pointers',
    category: 'Linked Lists',
    signal: 'Linked list cycle detection, middle node, nth node from end, or palindrome check in O(1) extra space.',
    templateHint: `let slow = head, fast = head;
while (fast && fast.next) {
  slow = slow.next;
  fast = fast.next.next;
  if (slow === fast) return true; // cycle
}`,
    problemIds: [141, 142, 19, 876, 160, 234],
  },
  {
    number: 4,
    id: 'binary-search-sorted',
    name: 'Binary Search on Sorted Data',
    category: 'Binary Search',
    signal: 'Sorted or rotated sorted array where you can discard half the search space in O(1) per comparison.',
    templateHint: `let l = 0, r = n - 1;
while (l <= r) {
  const mid = l + ((r - l) >> 1);
  if (a[mid] === target) return mid;
  if (a[mid] < target) l = mid + 1;
  else r = mid - 1;
}
return l;`,
    problemIds: [33, 34, 35, 153, 162, 704],
  },
  {
    number: 5,
    id: 'binary-search-answer',
    name: 'Binary Search on Answer',
    category: 'Binary Search',
    signal: 'Ask for minimum feasible X or maximum valid X where feasibility(X) flips monotonically (FFF...TTT or TTT...FFF).',
    templateHint: `let lo = minAns, hi = maxAns;
while (lo < hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (can(mid)) hi = mid;
  else lo = mid + 1;
}
return lo;`,
    problemIds: [875, 1011, 410, 774, 1283, 1482],
  },
  {
    number: 6,
    id: 'hashing-frequency',
    name: 'Hashing / Frequency Maps',
    category: 'Hashing & Prefix',
    signal: 'O(1) complement lookup, grouping by signature, frequency counts, anagrams, or consecutive sequences.',
    templateHint: `const map = new Map();
for (const x of nums) {
  map.set(x, (map.get(x) || 0) + 1);
}`,
    problemIds: [1, 49, 128, 217, 242, 347],
  },
  {
    number: 7,
    id: 'prefix-sum',
    name: 'Prefix Sum / Running Sum',
    category: 'Hashing & Prefix',
    signal: 'Subarray sum/remainder equals K (especially with negative numbers where sliding window breaks) or repeated range sum queries.',
    templateHint: `const seen = new Map([[0, 1]]);
let prefix = 0, ans = 0;
for (const x of nums) {
  prefix += x;
  ans += seen.get(prefix - k) || 0;
  seen.set(prefix, (seen.get(prefix) || 0) + 1);
}`,
    problemIds: [303, 560, 724, 930, 974, 523],
  },
  {
    number: 8,
    id: 'difference-array',
    name: 'Difference Array / Range Updates',
    category: 'Hashing & Prefix',
    signal: 'Many offline range add updates [l, r, +delta] applied before querying final array values or max overlap.',
    templateHint: `const diff = new Array(n + 1).fill(0);
for (const [l, r, d] of updates) {
  diff[l] += d;
  if (r + 1 < diff.length) diff[r + 1] -= d;
}
for (let i = 1; i < n; i++) diff[i] += diff[i - 1];`,
    problemIds: [370, 1094, 1109, 1893, 1943, 2381],
  },
  {
    number: 9,
    id: 'monotonic-stack',
    name: 'Monotonic Stack',
    category: 'Stacks & Queues',
    signal: 'Next/previous greater or smaller element, span length, or largest rectangle limited by shorter neighbors.',
    templateHint: `const st = []; // indices
for (let i = 0; i < n; i++) {
  while (st.length && a[i] > a[st[st.length - 1]]) {
    const idx = st.pop();
    ans[idx] = i - idx;
  }
  st.push(i);
}`,
    problemIds: [739, 496, 503, 84, 85, 901],
  },
  {
    number: 10,
    id: 'monotonic-queue',
    name: 'Monotonic Queue / Deque',
    category: 'Stacks & Queues',
    signal: 'Sliding window maximum/minimum, shortest subarray with negatives using prefix deque, or bounded-jump DP.',
    templateHint: `const dq = []; // indices, decreasing values
for (let i = 0; i < n; i++) {
  while (dq.length && dq[0] <= i - k) dq.shift();
  while (dq.length && a[dq[dq.length - 1]] <= a[i]) dq.pop();
  dq.push(i);
  if (i >= k - 1) ans.push(a[dq[0]]);
}`,
    problemIds: [239, 862, 1425, 1438, 1499, 1696],
  },
  {
    number: 11,
    id: 'heap-top-k',
    name: 'Heap / Top K',
    category: 'Heaps & Intervals',
    signal: 'Kth largest/smallest, K most frequent/closest, running stream top-K, or repeated extract-max simulation.',
    templateHint: `// Maintain min-heap of size k for top-k largest
for (const x of nums) {
  heap.push(x);
  if (heap.size() > k) heap.pop();
}
return heap.peek();`,
    problemIds: [215, 347, 692, 703, 973, 1046],
  },
  {
    number: 12,
    id: 'intervals',
    name: 'Intervals',
    category: 'Heaps & Intervals',
    signal: 'Overlapping [start, end] ranges: merge, insert, detect conflict, count simultaneous rooms, or remove minimum.',
    templateHint: `intervals.sort((a, b) => a[0] - b[0]);
const res = [intervals[0]];
for (let i = 1; i < intervals.length; i++) {
  const last = res[res.length - 1];
  if (intervals[i][0] <= last[1]) last[1] = Math.max(last[1], intervals[i][1]);
  else res.push(intervals[i]);
}`,
    problemIds: [56, 57, 252, 253, 435, 452],
  },
  {
    number: 13,
    id: 'greedy-scheduling',
    name: 'Greedy Scheduling / Sorting',
    category: 'Greedy',
    signal: 'Local optimal choice yields global optimum: farthest reach, cooldown scheduling, partition last-index, circular gas.',
    templateHint: `let far = 0, end = 0, jumps = 0;
for (let i = 0; i < n - 1; i++) {
  far = Math.max(far, i + nums[i]);
  if (i === end) { jumps++; end = far; }
}`,
    problemIds: [45, 55, 406, 621, 763, 134],
  },
  {
    number: 14,
    id: 'linked-list-manipulation',
    name: 'Linked List Manipulation',
    category: 'Linked Lists',
    signal: 'In-place pointer rewiring: dummy head, merge sorted lists, swap pairs, reverse k-group/sublist, or clone random pointers.',
    templateHint: `const dummy = new ListNode(0, head);
let prev = dummy, cur = head;
while (cur) {
  const next = cur.next;
  // rewire pointers cleanly
  prev = cur; cur = next;
}
return dummy.next;`,
    problemIds: [21, 23, 24, 25, 92, 138],
  },
  {
    number: 15,
    id: 'tree-dfs',
    name: 'Tree DFS',
    category: 'Trees',
    signal: 'Height, diameter, root-to-leaf path sum, max path sum, or mirror transformation solved via post-order recursion.',
    templateHint: `function dfs(node) {
  if (!node) return 0;
  const left = dfs(node.left);
  const right = dfs(node.right);
  // combine left & right for global answer
  return node.val + Math.max(left, right);
}`,
    problemIds: [104, 112, 113, 543, 124, 226],
  },
  {
    number: 16,
    id: 'tree-bfs',
    name: 'Tree BFS / Level Order',
    category: 'Trees',
    signal: 'Level-by-level grouping, zigzag order, right side view, level max/avg, or linking next-right pointers.',
    templateHint: `const q = [root];
while (q.length) {
  const sz = q.length;
  for (let i = 0; i < sz; i++) {
    const node = q.shift();
    if (node.left) q.push(node.left);
    if (node.right) q.push(node.right);
  }
}`,
    problemIds: [102, 103, 199, 515, 637, 116],
  },
  {
    number: 17,
    id: 'bst-problems',
    name: 'BST Problems',
    category: 'Trees',
    signal: 'Exploit ordered invariant (left < root < right), inorder sorted traversal, range bounds (lo, hi), or split at LCA.',
    templateHint: `function valid(node, lo = -Infinity, hi = Infinity) {
  if (!node) return true;
  if (node.val <= lo || node.val >= hi) return false;
  return valid(node.left, lo, node.val) && valid(node.right, node.val, hi);
}`,
    problemIds: [98, 99, 230, 235, 450, 700],
  },
  {
    number: 18,
    id: 'backtracking-basics',
    name: 'Backtracking Basics',
    category: 'Backtracking',
    signal: 'Generate all permutations, subsets, combinations, or unbounded target sums — small N (≤ 15–20).',
    templateHint: `function backtrack(start, path) {
  if (done(path)) { res.push([...path]); return; }
  for (let i = start; i < nums.length; i++) {
    path.push(nums[i]);
    backtrack(i + 1, path);
    path.pop();
  }
}`,
    problemIds: [46, 47, 77, 78, 90, 39],
  },
  {
    number: 19,
    id: 'backtracking-constraints',
    name: 'Backtracking with Constraints',
    category: 'Backtracking',
    signal: 'Search with pruning: skip duplicates, grid word search, palindrome partitions, or conflict sets (N-Queens).',
    templateHint: `if (i > start && nums[i] === nums[i - 1]) continue;
if (!isValid(choice)) continue;
place(choice);
backtrack(nextState);
undo(choice);`,
    problemIds: [40, 17, 79, 131, 51, 52],
  },
  {
    number: 20,
    id: 'graph-bfs-dfs',
    name: 'Graph BFS / DFS',
    category: 'Graphs',
    signal: 'Grid islands/regions, flood fill, multi-source spreading time, or unweighted shortest path in matrix.',
    templateHint: `const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
while (q.length) {
  const [r, c, d] = q.shift();
  for (const [dr, dc] of dirs) {
    const nr = r + dr, nc = c + dc;
    if (inBounds(nr, nc) && !vis[nr][nc]) {
      vis[nr][nc] = true; q.push([nr, nc, d + 1]);
    }
  }
}`,
    problemIds: [200, 695, 733, 994, 1091, 1254],
  },
  {
    number: 21,
    id: 'topological-sort',
    name: 'Topological Sort / DAG',
    category: 'Graphs',
    signal: 'Prerequisites, dependency ordering, cycle detection in directed graphs, or recipes/safe nodes propagation.',
    templateHint: `const q = nodes.filter(u => indeg[u] === 0);
const order = [];
while (q.length) {
  const u = q.shift();
  order.push(u);
  for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
}
return order.length === n ? order : [];`,
    problemIds: [207, 210, 802, 1462, 1203, 2115],
  },
  {
    number: 22,
    id: 'union-find',
    name: 'Union Find / DSU',
    category: 'Graphs',
    signal: 'Dynamic connectivity, connected components, redundant edge cycle, equality equations, or equivalence swaps.',
    templateHint: `const find = x => (p[x] === x ? x : (p[x] = find(p[x])));
const union = (a, b) => {
  const ra = find(a), rb = find(b);
  if (ra === rb) return false;
  if (rank[ra] < rank[rb]) p[ra] = rb;
  else { p[rb] = ra; if (rank[ra] === rank[rb]) rank[ra]++; }
  return true;
};`,
    problemIds: [547, 684, 1319, 1579, 990, 1202],
  },
  {
    number: 23,
    id: 'shortest-path',
    name: 'Shortest Path',
    category: 'Graphs',
    signal: 'Weighted graph min cost/time, max probability, min effort path, stop-constrained BFS/Bellman-Ford, or all-pairs Floyd-Warshall.',
    templateHint: `// Dijkstra: min-heap of [dist, node]
dist[src] = 0; pq.push([0, src]);
while (!pq.isEmpty()) {
  const [d, u] = pq.pop();
  if (d > dist[u]) continue;
  for (const [v, w] of adj[u])
    if (d + w < dist[v]) { dist[v] = d + w; pq.push([d + w, v]); }
}`,
    problemIds: [743, 787, 1514, 1631, 1334, 1976],
  },
  {
    number: 24,
    id: 'mst-graph-greedy',
    name: 'MST / Graph Greedy',
    category: 'Graphs',
    signal: 'Connect all nodes with minimum total cost (Kruskal/Prim) or minimax bottleneck path across grid/edges.',
    templateHint: `edges.sort((a, b) => a[2] - b[2]);
let cost = 0, used = 0;
for (const [u, v, w] of edges) {
  if (union(u, v)) {
    cost += w;
    if (++used === n - 1) return cost;
  }
}`,
    problemIds: [1584, 1135, 1168, 1489, 778, 1102],
  },
  {
    number: 25,
    id: 'trie',
    name: 'Trie',
    category: 'Strings & Bits',
    signal: 'Prefix matching, autocomplete, wildcard dictionary lookup, root word replacement, or pruning grid word searches.',
    templateHint: `class TrieNode {
  constructor() { this.children = {}; this.end = false; }
}
// Walk char by char creating/checking node.children[ch]`,
    problemIds: [208, 211, 212, 648, 677, 1268],
  },
  {
    number: 26,
    id: 'bit-manipulation',
    name: 'Bit Manipulation',
    category: 'Strings & Bits',
    signal: 'Unique element among pairs/triplets, counting 1-bits, missing number, reversing bits, or O(1) space XOR trick.',
    templateHint: `// Clear lowest set bit: n &= (n - 1)
// Cancel duplicates: ans ^= num
// Get i-th bit: (n >> i) & 1`,
    problemIds: [136, 137, 191, 338, 268, 190],
  },
  {
    number: 27,
    id: '1d-dp',
    name: '1D DP Basics',
    category: 'Dynamic Programming',
    signal: 'State depends on prior indices (i-1, i-2, i-coin): climbing, robbing, min coins, squares, or LIS.',
    templateHint: `const dp = new Array(n + 1).fill(base);
dp[0] = init;
for (let i = 1; i <= n; i++) {
  dp[i] = transition(dp, i);
}
return dp[n];`,
    problemIds: [70, 198, 213, 322, 279, 300],
  },
  {
    number: 28,
    id: 'knapsack-subset-dp',
    name: 'Knapsack / Subset DP',
    category: 'Dynamic Programming',
    signal: 'Pick/skip items to hit target sum/capacity (0/1 iterate capacity backwards; unbounded iterate forwards).',
    templateHint: `// 0/1 Knapsack (each item used once)
for (const x of nums) {
  for (let s = target; s >= x; s--) {
    dp[s] = dp[s] || dp[s - x];
  }
}`,
    problemIds: [416, 494, 518, 474, 1049, 879],
  },
  {
    number: 29,
    id: 'grid-dp',
    name: 'Grid DP',
    category: 'Dynamic Programming',
    signal: 'Counting paths or min/max path cost moving down/right/diagonal, or maximal square ending at (r, c).',
    templateHint: `for (let r = 0; r < m; r++) {
  for (let c = 0; c < n; c++) {
    dp[r][c] = combine(dp[r - 1]?.[c], dp[r]?.[c - 1], grid[r][c]);
  }
}`,
    problemIds: [62, 63, 64, 221, 931, 120],
  },
  {
    number: 30,
    id: 'string-sequence-dp',
    name: 'String / Sequence DP',
    category: 'Dynamic Programming',
    signal: 'Two strings/sequences compared at (i, j): LCS, edit distance, distinct subsequences, interleaving, or palindrome insertions.',
    templateHint: `for (let i = 1; i <= m; i++) {
  for (let j = 1; j <= n; j++) {
    if (s[i - 1] === t[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
    else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
  }
}`,
    problemIds: [1143, 72, 115, 583, 97, 1312],
  },
];

export const ROLE_LABELS = ['Idea', 'Idea', 'Repetition', 'Repetition', 'Stretch', 'Stretch'] as const;
