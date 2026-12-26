import { ProblemMeta } from '../types';

export const PROBLEMS: Record<number, ProblemMeta> = {
  // 1. Sliding Window
  3: { id: 3, title: 'Longest Substring Without Repeating Characters', slug: 'longest-substring-without-repeating-characters', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg', 'Apple'] },
  76: { id: 76, title: 'Minimum Window Substring', slug: 'minimum-window-substring', difficulty: 'Hard', companies: ['Meta', 'Google', 'Amazon', 'Microsoft', 'Airbnb', 'Uber', 'LinkedIn'] },
  209: { id: 209, title: 'Minimum Size Subarray Sum', slug: 'minimum-size-subarray-sum', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Microsoft', 'Bloomberg', 'Meta'] },
  424: { id: 424, title: 'Longest Repeating Character Replacement', slug: 'longest-repeating-character-replacement', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Uber'] },
  567: { id: 567, title: 'Permutation in String', slug: 'permutation-in-string', difficulty: 'Medium', companies: ['Microsoft', 'Meta', 'Amazon', 'Google', 'Oracle'] },
  904: { id: 904, title: 'Fruit Into Baskets', slug: 'fruit-into-baskets', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'ByteDance'] },

  // 2. Two Pointers
  11: { id: 11, title: 'Container With Most Water', slug: 'container-with-most-water', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Apple', 'Bloomberg'] },
  15: { id: 15, title: '3Sum', slug: '3sum', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Bloomberg', 'Apple', 'Adobe'] },
  16: { id: 16, title: '3Sum Closest', slug: '3sum-closest', difficulty: 'Medium', companies: ['Amazon', 'Meta', 'Bloomberg', 'Google', 'Microsoft'] },
  18: { id: 18, title: '4Sum', slug: '4sum', difficulty: 'Medium', companies: ['Amazon', 'Apple', 'Google', 'Meta', 'Microsoft'] },
  42: { id: 42, title: 'Trapping Rain Water', slug: 'trapping-rain-water', difficulty: 'Hard', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg', 'Goldman Sachs', 'Stripe'] },
  167: { id: 167, title: 'Two Sum II - Input Array Is Sorted', slug: 'two-sum-ii-input-array-is-sorted', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Apple'] },

  // 3. Fast / Slow Pointers
  141: { id: 141, title: 'Linked List Cycle', slug: 'linked-list-cycle', difficulty: 'Easy', companies: ['Amazon', 'Microsoft', 'Google', 'Meta', 'Apple', 'Bloomberg'] },
  142: { id: 142, title: 'Linked List Cycle II', slug: 'linked-list-cycle-ii', difficulty: 'Medium', companies: ['Amazon', 'Microsoft', 'Google', 'Meta', 'Adobe'] },
  19: { id: 19, title: 'Remove Nth Node From End of List', slug: 'remove-nth-node-from-end-of-list', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Apple'] },
  876: { id: 876, title: 'Middle of the Linked List', slug: 'middle-of-the-linked-list', difficulty: 'Easy', companies: ['Amazon', 'Google', 'Microsoft', 'Adobe'] },
  160: { id: 160, title: 'Intersection of Two Linked Lists', slug: 'intersection-of-two-linked-lists', difficulty: 'Easy', companies: ['Amazon', 'Microsoft', 'LinkedIn', 'Meta', 'Airbnb'] },
  234: { id: 234, title: 'Palindrome Linked List', slug: 'palindrome-linked-list', difficulty: 'Easy', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Apple'] },

  // 4. Binary Search on Sorted Data
  33: { id: 33, title: 'Search in Rotated Sorted Array', slug: 'search-in-rotated-sorted-array', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Bloomberg', 'LinkedIn', 'Uber'] },
  34: { id: 34, title: 'Find First and Last Position of Element in Sorted Array', slug: 'find-first-and-last-position-of-element-in-sorted-array', difficulty: 'Medium', companies: ['Meta', 'Google', 'Amazon', 'Microsoft', 'LinkedIn', 'Bloomberg'] },
  35: { id: 35, title: 'Search Insert Position', slug: 'search-insert-position', difficulty: 'Easy', companies: ['Google', 'Amazon', 'Microsoft', 'Apple', 'Bloomberg'] },
  153: { id: 153, title: 'Find Minimum in Rotated Sorted Array', slug: 'find-minimum-in-rotated-sorted-array', difficulty: 'Medium', companies: ['Amazon', 'Meta', 'Microsoft', 'Google', 'Bloomberg', 'Nvidia'] },
  162: { id: 162, title: 'Find Peak Element', slug: 'find-peak-element', difficulty: 'Medium', companies: ['Meta', 'Google', 'Amazon', 'Microsoft', 'Uber', 'Bloomberg'] },
  704: { id: 704, title: 'Binary Search', slug: 'binary-search', difficulty: 'Easy', companies: ['Google', 'Amazon', 'Microsoft', 'Meta', 'Apple'] },

  // 5. Binary Search on Answer
  875: { id: 875, title: 'Koko Eating Bananas', slug: 'koko-eating-bananas', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'DoorDash', 'Airbnb', 'Microsoft'] },
  1011: { id: 1011, title: 'Capacity To Ship Packages Within D Days', slug: 'capacity-to-ship-packages-within-d-days', difficulty: 'Medium', companies: ['Amazon', 'Meta', 'Google', 'Uber', 'DoorDash'] },
  410: { id: 410, title: 'Split Array Largest Sum', slug: 'split-array-largest-sum', difficulty: 'Hard', companies: ['Google', 'Amazon', 'Meta', 'ByteDance', 'Nvidia'] },
  774: { id: 774, title: 'Minimize Max Distance to Gas Station', slug: 'minimize-max-distance-to-gas-station', difficulty: 'Hard', companies: ['Google', 'Uber', 'Amazon'], premium: true },
  1283: { id: 1283, title: 'Find the Smallest Divisor Given a Threshold', slug: 'find-the-smallest-divisor-given-a-threshold', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Salesforce'] },
  1482: { id: 1482, title: 'Minimum Number of Days to Make m Bouquets', slug: 'minimum-number-of-days-to-make-m-bouquets', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Bloomberg', 'Oracle'] },

  // 6. Hashing / Frequency Maps
  1: { id: 1, title: 'Two Sum', slug: 'two-sum', difficulty: 'Easy', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Apple', 'Bloomberg', 'Adobe'] },
  49: { id: 49, title: 'Group Anagrams', slug: 'group-anagrams', difficulty: 'Medium', companies: ['Amazon', 'Meta', 'Google', 'Microsoft', 'Bloomberg', 'Uber'] },
  128: { id: 128, title: 'Longest Consecutive Sequence', slug: 'longest-consecutive-sequence', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Bloomberg', 'Stripe'] },
  217: { id: 217, title: 'Contains Duplicate', slug: 'contains-duplicate', difficulty: 'Easy', companies: ['Amazon', 'Apple', 'Google', 'Microsoft', 'Meta'] },
  242: { id: 242, title: 'Valid Anagram', slug: 'valid-anagram', difficulty: 'Easy', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg', 'Apple'] },
  347: { id: 347, title: 'Top K Frequent Elements', slug: 'top-k-frequent-elements', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Bloomberg', 'Uber', 'Apple'] },

  // 7. Prefix Sum / Running Sum
  303: { id: 303, title: 'Range Sum Query - Immutable', slug: 'range-sum-query-immutable', difficulty: 'Easy', companies: ['Meta', 'Google', 'Amazon', 'Microsoft'] },
  560: { id: 560, title: 'Subarray Sum Equals K', slug: 'subarray-sum-equals-k', difficulty: 'Medium', companies: ['Meta', 'Google', 'Amazon', 'Microsoft', 'Bloomberg', 'Uber', 'Goldman Sachs'] },
  724: { id: 724, title: 'Find Pivot Index', slug: 'find-pivot-index', difficulty: 'Easy', companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Apple'] },
  930: { id: 930, title: 'Binary Subarrays With Sum', slug: 'binary-subarrays-with-sum', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'ByteDance'] },
  974: { id: 974, title: 'Subarray Sums Divisible by K', slug: 'subarray-sums-divisible-by-k', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Nvidia'] },
  523: { id: 523, title: 'Continuous Subarray Sum', slug: 'continuous-subarray-sum', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Bloomberg'] },

  // 8. Difference Array / Range Updates
  370: { id: 370, title: 'Range Addition', slug: 'range-addition', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Citadel'], premium: true },
  1094: { id: 1094, title: 'Car Pooling', slug: 'car-pooling', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Uber', 'Meta', 'Microsoft'] },
  1109: { id: 1109, title: 'Corporate Flight Bookings', slug: 'corporate-flight-bookings', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Goldman Sachs', 'Bloomberg'] },
  1893: { id: 1893, title: 'Check if All the Integers in a Range Are Covered', slug: 'check-if-all-the-integers-in-a-range-are-covered', difficulty: 'Easy', companies: ['Google', 'Amazon', 'Microsoft'] },
  1943: { id: 1943, title: 'Describe the Painting', slug: 'describe-the-painting', difficulty: 'Medium', companies: ['Google', 'Meta', 'Databricks'] },
  2381: { id: 2381, title: 'Shifting Letters II', slug: 'shifting-letters-ii', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Microsoft', 'Adobe'] },

  // 9. Monotonic Stack
  739: { id: 739, title: 'Daily Temperatures', slug: 'daily-temperatures', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg', 'Apple'] },
  496: { id: 496, title: 'Next Greater Element I', slug: 'next-greater-element-i', difficulty: 'Easy', companies: ['Amazon', 'Google', 'Meta', 'Bloomberg', 'Microsoft'] },
  503: { id: 503, title: 'Next Greater Element II', slug: 'next-greater-element-ii', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Microsoft', 'Meta', 'Bloomberg'] },
  84: { id: 84, title: 'Largest Rectangle in Histogram', slug: 'largest-rectangle-in-histogram', difficulty: 'Hard', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg', 'Citadel'] },
  85: { id: 85, title: 'Maximal Rectangle', slug: 'maximal-rectangle', difficulty: 'Hard', companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Nvidia'] },
  901: { id: 901, title: 'Online Stock Span', slug: 'online-stock-span', difficulty: 'Medium', companies: ['Amazon', 'Bloomberg', 'Google', 'Goldman Sachs', 'Microsoft'] },

  // 10. Monotonic Queue / Deque
  239: { id: 239, title: 'Sliding Window Maximum', slug: 'sliding-window-maximum', difficulty: 'Hard', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Uber', 'Citadel', 'DoorDash'] },
  862: { id: 862, title: 'Shortest Subarray with Sum at Least K', slug: 'shortest-subarray-with-sum-at-least-k', difficulty: 'Hard', companies: ['Google', 'Amazon', 'Meta', 'Goldman Sachs'] },
  1425: { id: 1425, title: 'Constrained Subsequence Sum', slug: 'constrained-subsequence-sum', difficulty: 'Hard', companies: ['Google', 'Amazon', 'Citadel'] },
  1438: { id: 1438, title: 'Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit', slug: 'longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit', difficulty: 'Medium', companies: ['Google', 'Uber', 'Amazon', 'Meta', 'Databricks'] },
  1499: { id: 1499, title: 'Max Value of Equation', slug: 'max-value-of-equation', difficulty: 'Hard', companies: ['Google', 'Amazon', 'Bloomberg'] },
  1696: { id: 1696, title: 'Jump Game VI', slug: 'jump-game-vi', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Microsoft', 'ByteDance'] },

  // 11. Heap / Top K
  215: { id: 215, title: 'Kth Largest Element in an Array', slug: 'kth-largest-element-in-an-array', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Bloomberg', 'Apple', 'LinkedIn'] },
  692: { id: 692, title: 'Top K Frequent Words', slug: 'top-k-frequent-words', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Bloomberg', 'Uber', 'Microsoft'] },
  703: { id: 703, title: 'Kth Largest Element in a Stream', slug: 'kth-largest-element-in-a-stream', difficulty: 'Easy', companies: ['Amazon', 'Google', 'Meta', 'Microsoft'] },
  973: { id: 973, title: 'K Closest Points to Origin', slug: 'k-closest-points-to-origin', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'Uber', 'DoorDash', 'Microsoft'] },
  1046: { id: 1046, title: 'Last Stone Weight', slug: 'last-stone-weight', difficulty: 'Easy', companies: ['Amazon', 'Google', 'Nvidia', 'Microsoft'] },

  // 12. Intervals
  56: { id: 56, title: 'Merge Intervals', slug: 'merge-intervals', difficulty: 'Medium', companies: ['Meta', 'Google', 'Amazon', 'Microsoft', 'Bloomberg', 'Uber', 'Salesforce'] },
  57: { id: 57, title: 'Insert Interval', slug: 'insert-interval', difficulty: 'Medium', companies: ['Google', 'Meta', 'Amazon', 'Microsoft', 'LinkedIn', 'Bloomberg'] },
  252: { id: 252, title: 'Meeting Rooms', slug: 'meeting-rooms', difficulty: 'Easy', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Bloomberg'], premium: true },
  253: { id: 253, title: 'Meeting Rooms II', slug: 'meeting-rooms-ii', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Bloomberg', 'Microsoft', 'Uber', 'Oracle'], premium: true },
  435: { id: 435, title: 'Non-overlapping Intervals', slug: 'non-overlapping-intervals', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Apple', 'Atlassian'] },
  452: { id: 452, title: 'Minimum Number of Arrows to Burst Balloons', slug: 'minimum-number-of-arrows-to-burst-balloons', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Adobe'] },

  // 13. Greedy Scheduling / Sorting
  45: { id: 45, title: 'Jump Game II', slug: 'jump-game-ii', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Microsoft', 'Meta', 'Bloomberg', 'Apple'] },
  55: { id: 55, title: 'Jump Game', slug: 'jump-game', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Microsoft', 'Meta', 'Apple', 'Uber'] },
  406: { id: 406, title: 'Queue Reconstruction by Height', slug: 'queue-reconstruction-by-height', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Microsoft'] },
  621: { id: 621, title: 'Task Scheduler', slug: 'task-scheduler', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Uber', 'DoorDash'] },
  763: { id: 763, title: 'Partition Labels', slug: 'partition-labels', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft'] },
  134: { id: 134, title: 'Gas Station', slug: 'gas-station', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Microsoft', 'Bloomberg', 'Meta', 'Goldman Sachs'] },

  // 14. Linked List Manipulation
  21: { id: 21, title: 'Merge Two Sorted Lists', slug: 'merge-two-sorted-lists', difficulty: 'Easy', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Apple', 'Bloomberg'] },
  23: { id: 23, title: 'Merge k Sorted Lists', slug: 'merge-k-sorted-lists', difficulty: 'Hard', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Uber', 'LinkedIn', 'Airbnb'] },
  24: { id: 24, title: 'Swap Nodes in Pairs', slug: 'swap-nodes-in-pairs', difficulty: 'Medium', companies: ['Amazon', 'Microsoft', 'Meta', 'Google', 'Bloomberg'] },
  25: { id: 25, title: 'Reverse Nodes in k-Group', slug: 'reverse-nodes-in-k-group', difficulty: 'Hard', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'ByteDance', 'Bloomberg'] },
  92: { id: 92, title: 'Reverse Linked List II', slug: 'reverse-linked-list-ii', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Bloomberg'] },
  138: { id: 138, title: 'Copy List with Random Pointer', slug: 'copy-list-with-random-pointer', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Microsoft', 'Google', 'Bloomberg', 'Uber'] },

  // 15. Tree DFS
  104: { id: 104, title: 'Maximum Depth of Binary Tree', slug: 'maximum-depth-of-binary-tree', difficulty: 'Easy', companies: ['Amazon', 'Google', 'Microsoft', 'Meta', 'LinkedIn', 'Apple'] },
  112: { id: 112, title: 'Path Sum', slug: 'path-sum', difficulty: 'Easy', companies: ['Amazon', 'Google', 'Microsoft', 'Meta', 'Bloomberg'] },
  113: { id: 113, title: 'Path Sum II', slug: 'path-sum-ii', difficulty: 'Medium', companies: ['Amazon', 'Meta', 'Google', 'Microsoft', 'Bloomberg'] },
  543: { id: 543, title: 'Diameter of Binary Tree', slug: 'diameter-of-binary-tree', difficulty: 'Easy', companies: ['Meta', 'Google', 'Amazon', 'Microsoft', 'Bloomberg', 'Apple'] },
  124: { id: 124, title: 'Binary Tree Maximum Path Sum', slug: 'binary-tree-maximum-path-sum', difficulty: 'Hard', companies: ['Meta', 'Google', 'Amazon', 'Microsoft', 'DoorDash', 'ByteDance'] },
  226: { id: 226, title: 'Invert Binary Tree', slug: 'invert-binary-tree', difficulty: 'Easy', companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Apple'] },

  // 16. Tree BFS / Level Order
  102: { id: 102, title: 'Binary Tree Level Order Traversal', slug: 'binary-tree-level-order-traversal', difficulty: 'Medium', companies: ['Amazon', 'Meta', 'Google', 'Microsoft', 'Bloomberg', 'LinkedIn'] },
  103: { id: 103, title: 'Binary Tree Zigzag Level Order Traversal', slug: 'binary-tree-zigzag-level-order-traversal', difficulty: 'Medium', companies: ['Amazon', 'Meta', 'Google', 'Microsoft', 'Bloomberg'] },
  199: { id: 199, title: 'Binary Tree Right Side View', slug: 'binary-tree-right-side-view', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Bloomberg'] },
  515: { id: 515, title: 'Find Largest Value in Each Tree Row', slug: 'find-largest-value-in-each-tree-row', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'LinkedIn'] },
  637: { id: 637, title: 'Average of Levels in Binary Tree', slug: 'average-of-levels-in-binary-tree', difficulty: 'Easy', companies: ['Meta', 'Amazon', 'Google', 'Microsoft'] },
  116: { id: 116, title: 'Populating Next Right Pointers in Each Node', slug: 'populating-next-right-pointers-in-each-node', difficulty: 'Medium', companies: ['Amazon', 'Meta', 'Microsoft', 'Google', 'Bloomberg'] },

  // 17. BST Problems
  98: { id: 98, title: 'Validate Binary Search Tree', slug: 'validate-binary-search-tree', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Bloomberg', 'Salesforce'] },
  99: { id: 99, title: 'Recover Binary Search Tree', slug: 'recover-binary-search-tree', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Microsoft', 'Meta', 'Bloomberg'] },
  230: { id: 230, title: 'Kth Smallest Element in a BST', slug: 'kth-smallest-element-in-a-bst', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Uber', 'Bloomberg'] },
  235: { id: 235, title: 'Lowest Common Ancestor of a Binary Search Tree', slug: 'lowest-common-ancestor-of-a-binary-search-tree', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'LinkedIn'] },
  450: { id: 450, title: 'Delete Node in a BST', slug: 'delete-node-in-a-bst', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Oracle'] },
  700: { id: 700, title: 'Search in a Binary Search Tree', slug: 'search-in-a-binary-search-tree', difficulty: 'Easy', companies: ['Google', 'Amazon', 'Microsoft', 'Meta'] },

  // 18. Backtracking Basics
  46: { id: 46, title: 'Permutations', slug: 'permutations', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'LinkedIn', 'Bloomberg'] },
  47: { id: 47, title: 'Permutations II', slug: 'permutations-ii', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'LinkedIn'] },
  77: { id: 77, title: 'Combinations', slug: 'combinations', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Apple'] },
  78: { id: 78, title: 'Subsets', slug: 'subsets', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Bloomberg', 'Apple'] },
  90: { id: 90, title: 'Subsets II', slug: 'subsets-ii', difficulty: 'Medium', companies: ['Amazon', 'Meta', 'Google', 'Microsoft', 'Bloomberg'] },
  39: { id: 39, title: 'Combination Sum', slug: 'combination-sum', difficulty: 'Medium', companies: ['Airbnb', 'Amazon', 'Google', 'Meta', 'Microsoft', 'Uber'] },

  // 19. Backtracking with Constraints
  40: { id: 40, title: 'Combination Sum II', slug: 'combination-sum-ii', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Airbnb'] },
  17: { id: 17, title: 'Letter Combinations of a Phone Number', slug: 'letter-combinations-of-a-phone-number', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Apple', 'Uber'] },
  79: { id: 79, title: 'Word Search', slug: 'word-search', difficulty: 'Medium', companies: ['Amazon', 'Meta', 'Google', 'Microsoft', 'Bloomberg', 'Uber'] },
  131: { id: 131, title: 'Palindrome Partitioning', slug: 'palindrome-partitioning', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'ByteDance'] },
  51: { id: 51, title: 'N-Queens', slug: 'n-queens', difficulty: 'Hard', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Apple', 'ByteDance'] },
  52: { id: 52, title: 'N-Queens II', slug: 'n-queens-ii', difficulty: 'Hard', companies: ['Google', 'Amazon', 'Microsoft', 'Meta'] },

  // 20. Graph BFS / DFS
  200: { id: 200, title: 'Number of Islands', slug: 'number-of-islands', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg', 'Uber', 'DoorDash'] },
  695: { id: 695, title: 'Max Area of Island', slug: 'max-area-of-island', difficulty: 'Medium', companies: ['Amazon', 'Meta', 'Google', 'Microsoft', 'DoorDash'] },
  733: { id: 733, title: 'Flood Fill', slug: 'flood-fill', difficulty: 'Easy', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Apple'] },
  994: { id: 994, title: 'Rotting Oranges', slug: 'rotting-oranges', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Oracle', 'Atlassian'] },
  1091: { id: 1091, title: 'Shortest Path in Binary Matrix', slug: 'shortest-path-in-binary-matrix', difficulty: 'Medium', companies: ['Meta', 'Google', 'Amazon', 'Microsoft', 'Uber'] },
  1254: { id: 1254, title: 'Number of Closed Islands', slug: 'number-of-closed-islands', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'ByteDance'] },

  // 21. Topological Sort / DAG
  207: { id: 207, title: 'Course Schedule', slug: 'course-schedule', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Uber', 'DoorDash', 'Salesforce'] },
  210: { id: 210, title: 'Course Schedule II', slug: 'course-schedule-ii', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Uber', 'Atlassian', 'Palantir'] },
  802: { id: 802, title: 'Find Eventual Safe States', slug: 'find-eventual-safe-states', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Microsoft'] },
  1462: { id: 1462, title: 'Course Schedule IV', slug: 'course-schedule-iv', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Databricks'] },
  1203: { id: 1203, title: 'Sort Items by Groups Respecting Dependencies', slug: 'sort-items-by-groups-respecting-dependencies', difficulty: 'Hard', companies: ['Google', 'Amazon', 'Palantir'] },
  2115: { id: 2115, title: 'Find All Possible Recipes from Given Supplies', slug: 'find-all-possible-recipes-from-given-supplies', difficulty: 'Medium', companies: ['Google', 'DoorDash', 'Amazon', 'Meta'] },

  // 22. Union Find / DSU
  547: { id: 547, title: 'Number of Provinces', slug: 'number-of-provinces', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg'] },
  684: { id: 684, title: 'Redundant Connection', slug: 'redundant-connection', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Uber'] },
  1319: { id: 1319, title: 'Number of Operations to Make Network Connected', slug: 'number-of-operations-to-make-network-connected', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Microsoft', 'Meta'] },
  1579: { id: 1579, title: 'Remove Max Number of Edges to Keep Graph Fully Traversable', slug: 'remove-max-number-of-edges-to-keep-graph-fully-traversable', difficulty: 'Hard', companies: ['Google', 'Amazon', 'Meta', 'Snowflake'] },
  990: { id: 990, title: 'Satisfiability of Equality Equations', slug: 'satisfiability-of-equality-equations', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Microsoft', 'Stripe'] },
  1202: { id: 1202, title: 'Smallest String With Swaps', slug: 'smallest-string-with-swaps', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Bloomberg'] },

  // 23. Shortest Path
  743: { id: 743, title: 'Network Delay Time', slug: 'network-delay-time', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Microsoft', 'Meta', 'Uber', 'Databricks'] },
  787: { id: 787, title: 'Cheapest Flights Within K Stops', slug: 'cheapest-flights-within-k-stops', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Airbnb', 'Meta', 'Uber', 'Bloomberg'] },
  1514: { id: 1514, title: 'Path with Maximum Probability', slug: 'path-with-maximum-probability', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Bloomberg'] },
  1631: { id: 1631, title: 'Path With Minimum Effort', slug: 'path-with-minimum-effort', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Uber', 'DoorDash', 'Meta'] },
  1334: { id: 1334, title: 'Find the City With the Smallest Number of Neighbors at a Threshold Distance', slug: 'find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Microsoft', 'Salesforce'] },
  1976: { id: 1976, title: 'Number of Ways to Arrive at Destination', slug: 'number-of-ways-to-arrive-at-destination', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Uber', 'DoorDash'] },

  // 24. MST / Graph Greedy
  1584: { id: 1584, title: 'Min Cost to Connect All Points', slug: 'min-cost-to-connect-all-points', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Microsoft', 'Meta', 'Nvidia'] },
  1135: { id: 1135, title: 'Connecting Cities With Minimum Cost', slug: 'connecting-cities-with-minimum-cost', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Uber'], premium: true },
  1168: { id: 1168, title: 'Optimize Water Distribution in a Village', slug: 'optimize-water-distribution-in-a-village', difficulty: 'Hard', companies: ['Google', 'Amazon', 'Meta'], premium: true },
  1489: { id: 1489, title: 'Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree', slug: 'find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree', difficulty: 'Hard', companies: ['Google', 'Amazon', 'Jane Street'] },
  778: { id: 778, title: 'Swim in Rising Water', slug: 'swim-in-rising-water', difficulty: 'Hard', companies: ['Google', 'Amazon', 'Meta', 'Uber', 'Citadel'] },
  1102: { id: 1102, title: 'Path With Maximum Minimum Value', slug: 'path-with-maximum-minimum-value', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'DoorDash'], premium: true },

  // 25. Trie
  208: { id: 208, title: 'Implement Trie (Prefix Tree)', slug: 'implement-trie-prefix-tree', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Uber', 'Bloomberg', 'Apple'] },
  211: { id: 211, title: 'Design Add and Search Words Data Structure', slug: 'design-add-and-search-words-data-structure', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Bloomberg'] },
  212: { id: 212, title: 'Word Search II', slug: 'word-search-ii', difficulty: 'Hard', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Airbnb', 'Uber', 'Databricks'] },
  648: { id: 648, title: 'Replace Words', slug: 'replace-words', difficulty: 'Medium', companies: ['Uber', 'Google', 'Amazon', 'Microsoft'] },
  677: { id: 677, title: 'Map Sum Pairs', slug: 'map-sum-pairs', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Microsoft', 'Snowflake'] },
  1268: { id: 1268, title: 'Search Suggestions System', slug: 'search-suggestions-system', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Microsoft', 'Salesforce', 'Atlassian'] },

  // 26. Bit Manipulation
  136: { id: 136, title: 'Single Number', slug: 'single-number', difficulty: 'Easy', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Apple', 'Nvidia'] },
  137: { id: 137, title: 'Single Number II', slug: 'single-number-ii', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Microsoft', 'Nvidia', 'Meta'] },
  191: { id: 191, title: 'Number of 1 Bits', slug: 'number-of-1-bits', difficulty: 'Easy', companies: ['Apple', 'Microsoft', 'Amazon', 'Google', 'Nvidia'] },
  338: { id: 338, title: 'Counting Bits', slug: 'counting-bits', difficulty: 'Easy', companies: ['Google', 'Amazon', 'Microsoft', 'Meta', 'Nvidia'] },
  268: { id: 268, title: 'Missing Number', slug: 'missing-number', difficulty: 'Easy', companies: ['Amazon', 'Microsoft', 'Google', 'Meta', 'Bloomberg', 'Apple'] },
  190: { id: 190, title: 'Reverse Bits', slug: 'reverse-bits', difficulty: 'Easy', companies: ['Apple', 'Amazon', 'Microsoft', 'Nvidia', 'Google'] },

  // 27. 1D DP Basics
  70: { id: 70, title: 'Climbing Stairs', slug: 'climbing-stairs', difficulty: 'Easy', companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Meta', 'Adobe'] },
  198: { id: 198, title: 'House Robber', slug: 'house-robber', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Apple', 'Bloomberg'] },
  213: { id: 213, title: 'House Robber II', slug: 'house-robber-ii', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Microsoft', 'Meta', 'Adobe'] },
  322: { id: 322, title: 'Coin Change', slug: 'coin-change', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg', 'Goldman Sachs', 'Stripe'] },
  279: { id: 279, title: 'Perfect Squares', slug: 'perfect-squares', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Apple'] },
  300: { id: 300, title: 'Longest Increasing Subsequence', slug: 'longest-increasing-subsequence', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg', 'Oracle', 'Citadel'] },

  // 28. Knapsack / Subset DP
  416: { id: 416, title: 'Partition Equal Subset Sum', slug: 'partition-equal-subset-sum', difficulty: 'Medium', companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Apple', 'Goldman Sachs'] },
  494: { id: 494, title: 'Target Sum', slug: 'target-sum', difficulty: 'Medium', companies: ['Meta', 'Google', 'Amazon', 'Microsoft', 'ByteDance'] },
  518: { id: 518, title: 'Coin Change II', slug: 'coin-change-ii', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg', 'Goldman Sachs'] },
  474: { id: 474, title: 'Ones and Zeroes', slug: 'ones-and-zeroes', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Microsoft', 'Meta'] },
  1049: { id: 1049, title: 'Last Stone Weight II', slug: 'last-stone-weight-ii', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Citadel'] },
  879: { id: 879, title: 'Profitable Schemes', slug: 'profitable-schemes', difficulty: 'Hard', companies: ['Google', 'Amazon', 'Jane Street', 'Goldman Sachs'] },

  // 29. Grid DP
  62: { id: 62, title: 'Unique Paths', slug: 'unique-paths', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Apple', 'Bloomberg'] },
  63: { id: 63, title: 'Unique Paths II', slug: 'unique-paths-ii', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg'] },
  64: { id: 64, title: 'Minimum Path Sum', slug: 'minimum-path-sum', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Microsoft', 'Meta', 'Goldman Sachs', 'Apple'] },
  221: { id: 221, title: 'Maximal Square', slug: 'maximal-square', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Apple', 'Airbnb'] },
  931: { id: 931, title: 'Minimum Falling Path Sum', slug: 'minimum-falling-path-sum', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Goldman Sachs', 'Microsoft'] },
  120: { id: 120, title: 'Triangle', slug: 'triangle', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Microsoft', 'Apple', 'Meta'] },

  // 30. String DP / Sequence DP
  1143: { id: 1143, title: 'Longest Common Subsequence', slug: 'longest-common-subsequence', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'DoorDash', 'Atlassian'] },
  72: { id: 72, title: 'Edit Distance', slug: 'edit-distance', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Bloomberg', 'Salesforce', 'ByteDance'] },
  115: { id: 115, title: 'Distinct Subsequences', slug: 'distinct-subsequences', difficulty: 'Hard', companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Citadel'] },
  583: { id: 583, title: 'Delete Operation for Two Strings', slug: 'delete-operation-for-two-strings', difficulty: 'Medium', companies: ['Google', 'Amazon', 'Meta', 'Microsoft'] },
  97: { id: 97, title: 'Interleaving String', slug: 'interleaving-string', difficulty: 'Medium', companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg'] },
  1312: { id: 1312, title: 'Minimum Insertion Steps to Make a String Palindrome', slug: 'minimum-insertion-steps-to-make-a-string-palindrome', difficulty: 'Hard', companies: ['Google', 'Amazon', 'Meta', 'ByteDance'] },
};

export const ALL_PROBLEM_IDS: number[] = Object.keys(PROBLEMS)
  .map(Number)
  .sort((a, b) => a - b);

export const getLeetCodeUrl = (slug: string): string =>
  `https://leetcode.com/problems/${slug}/description/`;

export const ALL_COMPANIES: { name: string; count: number }[] = (() => {
  const counts = new Map<string, number>();
  Object.values(PROBLEMS).forEach((p) => {
    p.companies.forEach((c) => {
      counts.set(c, (counts.get(c) || 0) + 1);
    });
  });
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
})();
