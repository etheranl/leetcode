# [2333. 最小差值平方和 (Minimum Sum of Squared Difference)](https://leetcode.cn/problems/minimum-sum-of-squared-difference/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-sum-of-squared-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-sum-of-squared-difference/description/) | 源码：[JavaScript](./2333%20Minimum%20Sum%20of%20Squared%20Difference.js) · [Go](./2333%20Minimum%20Sum%20of%20Squared%20Difference.go) · [Rust](./2333%20Minimum%20Sum%20of%20Squared%20Difference.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>&nbsp;，长度为&nbsp;<code>n</code>&nbsp;。</p>

<p>数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>&nbsp;的 <strong>差值平方和</strong>&nbsp;定义为所有满足&nbsp;<code>0 &lt;= i &lt; n</code>&nbsp;的&nbsp;<code>(nums1[i] - nums2[i])<sup>2</sup></code>&nbsp;之和。</p>

<p>同时给你两个非负整数&nbsp;<code>k1</code> 和&nbsp;<code>k2</code>&nbsp;。你可以将&nbsp;<code>nums1</code>&nbsp;中的任意元素&nbsp;<code>+1</code> 或者&nbsp;<code>-1</code>&nbsp;至多&nbsp;<code>k1</code>&nbsp;次。类似的，你可以将&nbsp;<code>nums2</code>&nbsp;中的任意元素&nbsp;<code>+1</code> 或者&nbsp;<code>-1</code>&nbsp;至多&nbsp;<code>k2</code>&nbsp;次。</p>

<p>请你返回修改数组<em>&nbsp;</em><code>nums1</code><em>&nbsp;</em>至多<em>&nbsp;</em><code>k1</code>&nbsp;次且修改数组<em>&nbsp;</em><code>nums2</code>&nbsp;至多 <code>k2</code><em>&nbsp;</em>次后的最小&nbsp;<strong>差值平方和</strong>&nbsp;。</p>

<p><strong>注意：</strong>你可以将数组中的元素变成&nbsp;<strong>负</strong>&nbsp;整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums1 = [1,2,3,4], nums2 = [2,10,20,19], k1 = 0, k2 = 0
<b>输出：</b>579
<b>解释：</b>nums1 和 nums2 中的元素不能修改，因为 k1 = 0 和 k2 = 0 。
差值平方和为：(1 - 2)<sup>2 </sup>+ (2 - 10)<sup>2 </sup>+ (3 - 20)<sup>2 </sup>+ (4 - 19)<sup>2</sup>&nbsp;= 579 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums1 = [1,4,10,12], nums2 = [5,8,6,9], k1 = 1, k2 = 1
<b>输出：</b>43
<b>解释：</b>一种得到最小差值平方和的方式为：
- 将 nums1[0] 增加一次。
- 将 nums2[2] 增加一次。
最小差值平方和为：
(2 - 5)<sup>2 </sup>+ (4 - 8)<sup>2 </sup>+ (10 - 7)<sup>2 </sup>+ (12 - 9)<sup>2</sup>&nbsp;= 43 。
注意，也有其他方式可以得到最小差值平方和，但没有得到比 43 更小答案的方案。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums1.length == nums2.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums1[i], nums2[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k1, k2 &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 计数

> **思考**
>
> 对任一位置做一次 $\pm 1$，无论改的是 $\textit{nums1}$ 还是 $\textit{nums2}$，都只是把该位置的绝对差值减一，因此 $k_1$ 与 $k_2$ 可以合成总预算 $k$。 $n \le 10^5$，预算最高到 $2 \times 10^9$，按次模拟或用堆维护当前最大值都会超时。
>
> 平方严格凸，同一次操作减在更大的差值上，平方和下降更多，所以应当总是削当前最大的差值。差值本身不超过 $10^5$，相等的差值可以整层下移。
>
> 统计每个差值的出现次数后从大到小扫描：预算够覆盖整层，就把这一层全部并入下一层；否则用完剩余预算并停止。所有差值之和不超过 $k$ 时，答案为 $0$。

我们令 $k = k_1 + k_2$，并计算每个位置的差值 $d_i = |\textit{nums1}_i - \textit{nums2}_i|$。若这些差值之和不超过 $k$，则可以把它们全部降为 $0$，答案为 $0$。

否则用数组 $\textit{cnt}$ 记录每个差值出现的次数，记最大差值为 $m$。从 $v = m$ 起向下枚举：这一层有 $\textit{cnt}[v]$ 个数，实际能减一的个数是 $\textit{take} = \min(\textit{cnt}[v], k)$。把这 $\textit{take}$ 个数挪到 $v - 1$，并令 $k$ 减去 $\textit{take}$。 $k$ 用尽后即可停止。

答案等于 $\sum_v v^2 \cdot \textit{cnt}[v]$。

时间复杂度 $O(n + M)$，空间复杂度 $O(M)$。其中 $n$ 是数组长度， $M$ 是差值的最大值，本题中 $M \le 10^5$。

## Solution Explanation (English)

### Solution 1: Greedy + Counting

> **Thinking**
>
> One $\pm 1$ on either array decreases the absolute difference at that index by one, so $k_1$ and $k_2$ form a single budget $k$. With $n \le 10^5$ and up to $2 \times 10^9$ operations, simulating each step or maintaining a heap of the current maxima is too slow.
>
> The square is strictly convex, so the same operation reduces the sum of squares by more when it is applied to a larger difference. Differences lie in $[0, 10^5]$, and equal values can be lowered together.
>
> Count the frequency of each difference and scan from the largest downward: if the remaining budget covers a whole level, merge that level into the next lower value; otherwise spend what is left and stop. When the sum of differences is already at most $k$, the answer is $0$.

Set $k = k_1 + k_2$ and let $d_i = |\textit{nums1}_i - \textit{nums2}_i|$. If the sum of these differences is at most $k$, every difference can be reduced to $0$ and the answer is $0$.

Otherwise, record the frequency of each difference in $\textit{cnt}$, and let $m$ be the maximum difference. Scan $v$ downward from $m$: this level contains $\textit{cnt}[v]$ values, and $\textit{take} = \min(\textit{cnt}[v], k)$ of them can be decreased by one. Move those $\textit{take}$ counts to $v - 1$ and subtract $\textit{take}$ from $k$. Stop when $k$ is exhausted.

The answer is $\sum_v v^2 \cdot \textit{cnt}[v]$.

The time complexity is $O(n + M)$, and the space complexity is $O(M)$, where $n$ is the array length and $M$ is the maximum difference. In this problem, $M \le 10^5$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1, nums2, k1, k2"]) --> A["合并总操作次数 k = k1 + k2, 统计各绝对差值频次"]
    A --> B["从最大差值 mx 向下整层遍历"]
    B --> C{"当前层频次 cnt ≤ 剩余预算 k?"}
    C -->|"是"| D["整层下移到 mx-1, k 减去 cnt"]
    C -->|"否"| E["部分元素下移 1 位: k 个变成 mx-1, cnt-k 个保持 mx"]
    D -->|"mx 大于 0"| B
    D -->|"mx 归零"| F["累加各差值平方乘以频次"]
    E --> F
    F --> Z(["返回最小差值平方和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2333 Minimum Sum of Squared Difference.js](./2333%20Minimum%20Sum%20of%20Squared%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-sum-of-squared-difference/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k1
 * @param {number} k2
 * @return {number}
 */
var minSumSquareDiff = function(nums1, nums2, k1, k2) {
  const n = nums1.length;
  const frequencyMap = new Map();

  for (let i = 0; i < n; i++) {
    const diff = Math.abs(nums1[i] - nums2[i]);
    frequencyMap.set(diff, (frequencyMap.get(diff) || 0) + 1);
  }

  let totalMoves = k1 + k2;
  const maxHeap = new _PQ((a, b) => b[0] - a[0]);

  for (const [value, count] of frequencyMap) {
    if (value === 0) continue;
    maxHeap.enqueue([value, count]);
  }

  while (!maxHeap.isEmpty() && totalMoves > 0) {
    const [value, count] = maxHeap.dequeue();

    if (maxHeap.isEmpty()) {
      const moves = Math.min(totalMoves, count);
      totalMoves -= moves;
      const remainingCount = count - moves;

      if (value - 1 > 0) {
        maxHeap.enqueue([value - 1, moves]);
      }
      if (remainingCount > 0) {
        maxHeap.enqueue([value, remainingCount]);
      }
    } else {
      const moves = Math.min(totalMoves, count);
      totalMoves -= moves;
      const remainingCount = count - moves;

      if (remainingCount > 0) {
        maxHeap.enqueue([value, remainingCount]);
      }

      if (!maxHeap.isEmpty() && maxHeap.front()[0] === value - 1) {
        const [nextValue, nextCount] = maxHeap.dequeue();
        maxHeap.enqueue([nextValue, nextCount + moves]);
      } else if (value - 1 > 0) {
        maxHeap.enqueue([value - 1, moves]);
      }
    }
  }

  let result = 0;
  while (!maxHeap.isEmpty()) {
    const [value, count] = maxHeap.dequeue();
    result += value * value * count;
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

> 源码：[2333 Minimum Sum of Squared Difference.go](./2333%20Minimum%20Sum%20of%20Squared%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/minimum-sum-of-squared-difference/description/

func minSumSquareDiff(nums1 []int, nums2 []int, k1 int, k2 int) int64 {
	k := k1 + k2
	var s int64
	mx := 0
	cnt := make([]int, 100001)
	for i, a := range nums1 {
		v := abs(a - nums2[i])
		cnt[v]++
		s += int64(v)
		mx = max(mx, v)
	}
	if s <= int64(k) {
		return 0
	}
	for v := mx; v > 0 && k > 0; v-- {
		if cnt[v] == 0 {
			continue
		}
		take := min(cnt[v], k)
		k -= take
		cnt[v] -= take
		cnt[v-1] += take
	}
	var ans int64
	for v := 0; v <= mx; v++ {
		ans += int64(v) * int64(v) * int64(cnt[v])
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2333 Minimum Sum of Squared Difference.rs](./2333%20Minimum%20Sum%20of%20Squared%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-sum-of-squared-difference/description/

impl Solution {
    pub fn min_sum_square_diff(nums1: Vec<i32>, nums2: Vec<i32>, k1: i32, k2: i32) -> i64 {
        let mut k = i64::from(k1) + i64::from(k2);
        let mut s = 0i64;
        let mut cnt = [0i32; 100_001];
        let mut mx = 0usize;
        for (a, b) in nums1.iter().zip(&nums2) {
            let v = (a - b).unsigned_abs() as usize;
            cnt[v] += 1;
            s += v as i64;
            mx = mx.max(v);
        }
        if s <= k {
            return 0;
        }
        for v in (1..=mx).rev() {
            if k == 0 {
                break;
            }
            if cnt[v] == 0 {
                continue;
            }
            let take = i64::from(cnt[v]).min(k) as i32;
            k -= i64::from(take);
            cnt[v] -= take;
            cnt[v - 1] += take;
        }
        cnt[..=mx]
            .iter()
            .enumerate()
            .map(|(v, &c)| {
                let v = v as i64;
                v * v * i64::from(c)
            })
            .sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2333](https://leetcode.cn/problems/minimum-sum-of-squared-difference/description/) · [LeetCode #2333](https://leetcode.com/problems/minimum-sum-of-squared-difference/description/)。
