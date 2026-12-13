# [2343. 裁剪数字后查询第 K 小的数字 (Query Kth Smallest Trimmed Number)](https://leetcode.cn/problems/query-kth-smallest-trimmed-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`分治`、`快速选择`、`基数排序`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/query-kth-smallest-trimmed-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/query-kth-smallest-trimmed-number/description/) | 源码：[JavaScript](./2343%20Query%20Kth%20Smallest%20Trimmed%20Number.js) · [Go](./2343%20Query%20Kth%20Smallest%20Trimmed%20Number.go) · [Rust](./2343%20Query%20Kth%20Smallest%20Trimmed%20Number.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的字符串数组&nbsp;<code>nums</code>&nbsp;，其中每个字符串 <strong>长度相等</strong>&nbsp;且只包含数字。</p>

<p>再给你一个下标从 <strong>0</strong>&nbsp;开始的二维整数数组&nbsp;<code>queries</code>&nbsp;，其中&nbsp;<code>queries[i] = [k<sub>i</sub>, trim<sub>i</sub>]</code>&nbsp;。对于每个&nbsp;<code>queries[i]</code>&nbsp;，你需要：</p>

<ul>
	<li>将&nbsp;<code>nums</code>&nbsp;中每个数字 <strong>裁剪</strong>&nbsp;到剩下 <strong>最右边</strong>&nbsp;<code>trim<sub>i</sub></code>&nbsp;个数位。</li>
	<li>在裁剪过后的数字中，找到 <code>nums</code>&nbsp;中第&nbsp;<code>k<sub>i</sub></code>&nbsp;小数字对应的 <strong>下标</strong>&nbsp;。如果两个裁剪后数字一样大，那么下标 <strong>更小</strong>&nbsp;的数字视为更小的数字。</li>
	<li>将 <code>nums</code>&nbsp;中每个数字恢复到原本字符串。</li>
</ul>

<p>请你返回一个长度与 <code><span style="">queries</span></code>&nbsp;相等的数组<em>&nbsp;</em><code>answer</code>，其中<em>&nbsp;</em><code>answer[i]</code>是第<em>&nbsp;</em><code>i</code><em>&nbsp;</em>次查询的结果。</p>

<p><strong>提示：</strong></p>

<ul>
	<li>裁剪到剩下最右边 <code>x</code>&nbsp;个数位的意思是不断删除最左边的数位，直到剩下 <code>x</code>&nbsp;个数位。</li>
	<li><code>nums</code>&nbsp;中的字符串可能会有前导 0 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = ["102","473","251","814"], queries = [[1,1],[2,3],[4,2],[1,2]]
<b>输出：</b>[2,2,1,0]
<strong>解释：</strong>
1. 裁剪到只剩 1 个数位后，nums = ["2","3","1","4"] 。最小的数字是 1 ，下标为 2 。
2. 裁剪到剩 3 个数位后，nums 没有变化。第 2 小的数字是 251 ，下标为 2 。
3. 裁剪到剩 2 个数位后，nums = ["02","73","51","14"] 。第 4 小的数字是 73 ，下标为 1 。
4. 裁剪到剩 2 个数位后，最小数字是 2 ，下标为 0 。
   注意，裁剪后数字 "02" 值为 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = ["24","37","96","04"], queries = [[2,1],[2,2]]
<b>输出：</b>[3,0]
<strong>解释：</strong>
1. 裁剪到剩 1 个数位，nums = ["4","7","6","4"] 。第 2 小的数字是 4 ，下标为 3 。
   有两个 4 ，下标为 0 的 4 视为小于下标为 3 的 4 。
2. 裁剪到剩 2 个数位，nums 不变。第二小的数字是 24 ，下标为 0 。
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i].length &lt;= 100</code></li>
	<li><code>nums[i]</code> 只包含数字。</li>
	<li>所有&nbsp;<code>nums[i].length</code>&nbsp;的长度 <b>相同</b>&nbsp;。</li>
	<li><code>1 &lt;= queries.length &lt;= 100</code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>1 &lt;= k<sub>i</sub> &lt;= nums.length</code></li>
	<li><code>1 &lt;= trim<sub>i</sub> &lt;= nums[0].length</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能使用 <strong>基数排序算法</strong> 解决此问题吗？这种解法的复杂度又是多少？</p>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 每次查询只看每个数最右侧 $\textit{trim}$ 位，再取第 $k$ 小的原下标。数组与查询规模有限，按查询模拟排序即可。
>
> 对每个 $(k, \textit{trim})$ 取出后缀字符串并带原下标排序，答案为第 $k$ 个的下标。字符串比较自然处理前导零。

根据题意，我们可以模拟裁剪过程，然后对裁剪后的字符串进行排序，最后根据下标找到对应的数字即可。

时间复杂度 $O(mns \log n)$，空间复杂度 $O(n)$。其中 $m$ 和 $n$ 分别为 $\textit{nums}$ 和 $\textit{queries}$ 的长度，而 $s$ 为 $\textit{nums}[i]$ 字符串的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each query keeps the rightmost $\textit{trim}$ digits and asks for the $k$-th smallest original index. The input is small enough to sort per query.
>
> For $(k, \textit{trim})$, sort the suffixes with their indices; the answer is the $k$-th index. String order handles leading zeros.

According to the problem description, we can simulate the cropping process, then sort the cropped strings, and finally find the corresponding number based on the index.

The time complexity is $O(mns \log n)$, and the space complexity is $O(n)$, where $m$ and $n$ are the lengths of $\textit{nums}$ and $\textit{queries}$ respectively, and $s$ is the length of the string $\textit{nums}[i]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串数组 nums 与 queries"]) --> A["依次取出查询 (k, trim)"]
    A --> B["裁剪每个元素最右侧 trim 位并绑定原下标"]
    B --> C["按裁剪后字典序及原下标排序或用大小 k 堆筛选"]
    C --> D["取第 k 小元素对应的原下标存入结果"]
    D -->|"仍有查询"| A
    D -->|"全部完成"| Z(["返回答案下标数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2343 Query Kth Smallest Trimmed Number.js](./2343%20Query%20Kth%20Smallest%20Trimmed%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/query-kth-smallest-trimmed-number/description/
 */

/**
 * @param {string[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var smallestTrimmedNumbers = function(nums, queries) {
  if (nums.length === 0) return [];

  const result = [];
  const stringLength = nums[0].length;
  let startIndex = 0;

  const maxHeap = new _PQ((a, b) => {
    for (let i = startIndex; i < stringLength; i++) {
      if (nums[a].charAt(i) !== nums[b].charAt(i)) {
        return nums[b].charAt(i).charCodeAt(0) - nums[a].charAt(i).charCodeAt(0);
      }
    }
    return b - a;
  });

  for (let i = 0; i < queries.length; i++) {
    startIndex = stringLength - queries[i][1];
    maxHeap.clear();

    for (let j = 0; j < nums.length; j++) {
      maxHeap.enqueue(j);
      if (maxHeap.size() > queries[i][0]) {
        maxHeap.dequeue();
      }
    }

    result[i] = maxHeap.dequeue();
  }

  return result;
};

class _PQ {
  constructor(cmp) {
    this._h = [];
    this._c = typeof cmp === 'function' ? cmp : (cmp && cmp.compare) ? cmp.compare : (a, b) => a - b;
  }
  size() { return this._h.length; }
  isEmpty() { return this._h.length === 0; }
  front() { return this._h[0]; }
  back() { return this._h[this._h.length - 1]; }
  clear() { this._h.length = 0; }
  toArray() { return this._h.slice(); }
  push(v) { return this.enqueue(v); }
  pop() { return this.dequeue(); }
  enqueue(v) {
    const h = this._h, c = this._c;
    let i = h.push(v) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (c(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
    return this;
  }
  dequeue() {
    const h = this._h, c = this._c;
    if (!h.length) return undefined;
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1, r = l + 1;
        let b = i;
        if (l < h.length && c(h[l], h[b]) < 0) b = l;
        if (r < h.length && c(h[r], h[b]) < 0) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
    return top;
  }
}
```

### Go

> 源码：[2343 Query Kth Smallest Trimmed Number.go](./2343%20Query%20Kth%20Smallest%20Trimmed%20Number.go)

```go
// @desc see:https://leetcode.com/problems/query-kth-smallest-trimmed-number/description/

func smallestTrimmedNumbers(nums []string, queries [][]int) []int {
	type pair struct {
		s string
		i int
	}
	ans := make([]int, len(queries))
	t := make([]pair, len(nums))
	for i, q := range queries {
		for j, s := range nums {
			t[j] = pair{s[len(s)-q[1]:], j}
		}
		sort.Slice(t, func(i, j int) bool { a, b := t[i], t[j]; return a.s < b.s || a.s == b.s && a.i < b.i })
		ans[i] = t[q[0]-1].i
	}
	return ans
}
```

### Rust

> 源码：[2343 Query Kth Smallest Trimmed Number.rs](./2343%20Query%20Kth%20Smallest%20Trimmed%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/query-kth-smallest-trimmed-number/description/

use std::mem;

impl Solution {
    fn sort_by_index(memory: &[u8], num_length: usize, index: usize, nums: &[u8], buffer: &mut [u8]) {
        let mut counts = [0_u8; 10];

        memory.iter().skip(index).step_by(num_length).for_each(|&c| {
            if let Some(target) = counts.get_mut(usize::from(c) - usize::from(b'0') + 1) {
                *target += 1;
            }
        });

        let mut sum = 0;

        for count in &mut counts[1..] {
            sum += *count;
            *count = sum;
        }

        for &num_index in nums {
            let target_index =
                &mut counts[usize::from(memory[num_length * usize::from(num_index) + index]) - usize::from(b'0')];

            buffer[usize::from(*target_index)] = num_index;

            *target_index += 1;
        }
    }

    pub fn smallest_trimmed_numbers(nums: Vec<String>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = nums.len();
        let num_length = nums.first().map_or(0, String::len);
        let memory = nums.into_iter().flat_map(String::into_bytes).collect::<Vec<_>>();
        let mut result = vec![0; queries.len()];

        let mut queries = result
            .iter_mut()
            .zip(queries)
            .map(|(target, query)| {
                let [k, trim] = <[_; 2]>::map(query.try_into().ok().unwrap(), |x| x as u8);

                (trim, k, target)
            })
            .collect::<Vec<_>>();

        queries.sort_unstable_by_key(|&(trim, _, _)| trim);

        let mut nums = &mut [0; 100][..n];
        let mut buffer = &mut [0; 100][..n];
        let mut sorted_from = num_length;

        nums.iter_mut().zip(0..).for_each(|(target, i)| *target = i);

        for (trim, k, target) in queries {
            let required_sorted_from = num_length - usize::from(trim);

            (required_sorted_from..sorted_from).rev().for_each(|i| {
                Self::sort_by_index(&memory, num_length, i, nums, buffer);

                mem::swap(&mut nums, &mut buffer);
            });

            sorted_from = required_sorted_from;

            *target = i32::from(nums[usize::from(k) - 1]);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2343](https://leetcode.cn/problems/query-kth-smallest-trimmed-number/description/) · [LeetCode #2343](https://leetcode.com/problems/query-kth-smallest-trimmed-number/description/)。
