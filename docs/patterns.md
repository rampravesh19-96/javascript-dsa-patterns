# DSA Patterns Guide

## Arrays & Hash Maps

- When to use it: fast lookups, frequency counting, index tracking, deduplication
- Common keywords: duplicate, anagram, two sum, frequency, group, consecutive
- Example problems: Two Sum, Group Anagrams, Subarray Sum Equals K
- Interview tips: explain what the map stores and why it gives O(1) average lookup

## Two Pointers

- When to use it: sorted arrays, palindrome checks, shrinking from both ends, in-place writes
- Common keywords: sorted, pair, reverse, remove duplicates, move zeroes
- Example problems: Valid Palindrome, 3Sum, Container With Most Water
- Interview tips: state pointer movement rules clearly before coding

## Sliding Window

- When to use it: contiguous subarray or substring optimization
- Common keywords: longest substring, minimum window, at most k, fixed length, consecutive
- Example problems: Best Time to Buy and Sell Stock, Longest Substring Without Repeating Characters, Minimum Window Substring
- Interview tips: define what the window tracks and what condition makes it expand or shrink

## Stack & Queue

- When to use it: nested structures, reverse processing, monotonic order, recent events
- Common keywords: valid parentheses, next greater, daily temperatures, evaluate, decode
- Example problems: Valid Parentheses, Daily Temperatures, Largest Rectangle in Histogram
- Interview tips: mention why LIFO or FIFO matches the problem structure

## Binary Search

- When to use it: sorted search spaces or monotonic answer spaces
- Common keywords: sorted array, minimum feasible, search insert, rotated, first bad version
- Example problems: Binary Search, Koko Eating Bananas, Search in Rotated Sorted Array
- Interview tips: always define your invariant and mid update rules

## Linked List

- When to use it: pointer rewiring, cycle detection, in-place node operations
- Common keywords: reverse, reorder, merge, remove nth, slow and fast pointers
- Example problems: Reverse Linked List, Reorder List, Add Two Numbers
- Interview tips: draw the pointers and mention edge cases like empty or single-node lists

## Trees

- When to use it: hierarchical data, DFS or BFS traversals, subtree reasoning
- Common keywords: depth, path, balanced, validate BST, level order
- Example problems: Invert Binary Tree, Diameter of Binary Tree, Binary Tree Level Order Traversal
- Interview tips: say what your recursive function returns before implementing it

## Heap / Priority Queue

- When to use it: repeated access to min or max element, scheduling, top-k
- Common keywords: kth largest, median, top frequent, hire, priority
- Example problems: Kth Largest Element in an Array, Last Stone Weight, Task Scheduler
- Interview tips: be explicit about whether you need a min heap or max heap

## Backtracking

- When to use it: generate all combinations, permutations, or search paths
- Common keywords: subsets, combinations, permutations, word search, partition
- Example problems: Subsets, Combination Sum, Word Search
- Interview tips: explain the decision tree and how you undo choices

## Graphs

- When to use it: relationships, reachability, shortest path in unweighted graphs, grids
- Common keywords: islands, schedule, clone graph, connected components, path exists
- Example problems: Number of Islands, Course Schedule, Rotting Oranges
- Interview tips: clarify whether the graph is directed, undirected, weighted, or implicit

## Intervals

- When to use it: overlapping ranges, scheduling, meeting conflicts
- Common keywords: merge, insert, overlap, rooms, schedule
- Example problems: Insert Interval, Merge Intervals, Meeting Rooms II
- Interview tips: sorting by start time is often the key first step

## Dynamic Programming

- When to use it: overlapping subproblems and optimal substructure
- Common keywords: count ways, max profit, min cost, subsequence, break
- Example problems: Climbing Stairs, House Robber, Coin Change
- Interview tips: start with the state definition and transition before optimizing space

## JavaScript / Frontend Utilities

- When to use it: closures, async control, object transforms, utility helpers
- Common keywords: debounce, throttle, memoize, promise, group by, compose
- Example problems: Debounce, Promise Time Limit, Cache With Time Limit
- Interview tips: explain both runtime behavior and API ergonomics
