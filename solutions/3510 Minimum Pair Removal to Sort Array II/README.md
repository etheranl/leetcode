# [3510. 移除最小数对使数组有序 II (Minimum Pair Removal to Sort Array II)](https://leetcode.cn/problems/minimum-pair-removal-to-sort-array-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`链表`、`双向链表`、`有序集合`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-pair-removal-to-sort-array-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-pair-removal-to-sort-array-ii/description/) | 源码：[JavaScript](./3510%20Minimum%20Pair%20Removal%20to%20Sort%20Array%20II.js) · [Go](./3510%20Minimum%20Pair%20Removal%20to%20Sort%20Array%20II.go) · [Rust](./3510%20Minimum%20Pair%20Removal%20to%20Sort%20Array%20II.rs)

## 题目描述

<p>给你一个数组 <code>nums</code>，你可以执行以下操作任意次数：</p>

<ul>
	<li>选择 <strong>相邻&nbsp;</strong>元素对中 <strong>和最小</strong> 的一对。如果存在多个这样的对，选择最左边的一个。</li>
	<li>用它们的和替换这对元素。</li>
</ul>

<p>返回将数组变为&nbsp;<strong>非递减&nbsp;</strong>所需的&nbsp;<strong>最小操作次数&nbsp;</strong>。</p>

<p>如果一个数组中每个元素都大于或等于它前一个元素（如果存在的话），则称该数组为<strong>非递减</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,2,3,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>元素对 <code>(3,1)</code> 的和最小，为 4。替换后&nbsp;<code>nums = [5,2,4]</code>。</li>
	<li>元素对 <code>(2,4)</code> 的和为 6。替换后&nbsp;<code>nums = [5,6]</code>。</li>
</ul>

<p>数组 <code>nums</code> 在两次操作后变为非递减。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>数组 <code>nums</code> 已经是非递减的。</p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：有序集合

> **思考**
>
> 上一题 $O(n^2)$ 模拟在 $n \le 10^5$ 下不可行。仍须反复合并相邻和最小的一对，但每次扫描全数组过慢。
>
> 用有序集合按 $(\textit{sum}, i)$ 取最小对，另一有序集合维护存活下标以便 $O(\log n)$ 定位左右邻居；再用 $\textit{inv}$ 统计当前逆序相邻对数，只在受影响的两三处更新。当 $\textit{inv}=0$ 时停止。

我们定义一个有序集合 $sl$ 来存储所有相邻元素对的和及其左侧下标的元组 $(s, i)$，定义另一个有序集合 $\textit{idx}$ 来存储当前数组中剩余元素的下标，并使用变量 $\textit{inv}$ 来记录当前数组中的逆序对数量。初始时，我们遍历数组 $\textit{nums}$，将所有相邻元素对的和及其左侧下标的元组加入有序集合 $sl$ 中，并计算逆序对数量 $\textit{inv}$。

在每次操作中，我们从有序集合 $sl$ 中取出和最小的元素对 $(s, i)$，那么我们可以得到下标 $i$ 和 $j$（其中 $j$ 是下标 $i$ 在有序集合 $\textit{idx}$ 中的下一个下标）对应的元素对是当前数组中和最小的相邻元素对。如果 $\textit{nums}[i] > \textit{nums}[j]$，则说明该元素对是一个逆序对，合并替换后逆序对数量 $\textit{inv}$ 减一。

接下来，我们需要更新与下标 $i$ 和 $j$ 相关的元素对：

1. 如果下标 $i$ 在有序集合 $\textit{idx}$ 中有前驱下标 $h$，则需要更新元素对 $(h, i)$。如果 $\textit{nums}[h] > \textit{nums}[i]$，则说明该元素对是一个逆序对，合并替换后逆序对数量 $\textit{inv}$ 减一。然后，我们从有序集合 $sl$ 中移除元素对 $(h, i)$，并将新的元素对 $(h, s)$ 加入有序集合 $sl$ 中。如果 $\textit{nums}[h] > s$，则说明新的元素对是一个逆序对，合并替换后逆序对数量 $\textit{inv}$ 加一。

2. 如果下标 $j$ 在有序集合 $\textit{idx}$ 中有后继下标 $k$，则需要更新元素对 $(j, k)$。如果 $\textit{nums}[j] > \textit{nums}[k]$，则说明该元素对是一个逆序对，合并替换后逆序对数量 $\textit{inv}$ 减一。然后，我们从有序集合 $sl$ 中移除元素对 $(j, k)$，并将新的元素对 $(s, k)$ 加入有序集合 $sl$ 中。如果 $s > \textit{nums}[k]$，则说明新的元素对是一个逆序对，合并替换后逆序对数量 $\textit{inv}$ 加一。

接下来，我们将下标 $i$ 处的元素替换为 $s$，并从有序集合 $\textit{idx}$ 中移除下标 $j$。我们重复上述过程，直到逆序对数量 $\textit{inv}$ 为零为止。最终，操作次数即为将数组变为非递减所需的最小操作次数。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Sorted Set

> **Thinking**
>
> The $O(n^2)$ simulation of the previous problem fails at $n \le 10^5$. We still merge the adjacent pair with the smallest sum, but a full scan each time is too slow.
>
> A sorted set keyed by $(\textit{sum}, i)$ yields the minimum pair; another stores live indices so the left and right neighbors are $O(\log n)$. An $\textit{inv}$ counter tracks descending adjacent pairs and is updated only at the two or three affected places, stopping when $\textit{inv}=0$.

We define a sorted set $sl$ to store tuples $(s, i)$ of the sum of all adjacent element pairs and their left index, define another sorted set $\textit{idx}$ to store the indices of remaining elements in the current array, and use the variable $\textit{inv}$ to record the number of inversions in the current array. Initially, we traverse the array $\textit{nums}$, add tuples of the sum of all adjacent element pairs and their left index to the sorted set $sl$, and calculate the number of inversions $\textit{inv}$.

In each operation, we retrieve the element pair $(s, i)$ with the minimum sum from the sorted set $sl$. Then we can determine that the element pair corresponding to indices $i$ and $j$ (where $j$ is the next index after $i$ in the sorted set $\textit{idx}$) is the adjacent element pair with the minimum sum in the current array. If $\textit{nums}[i] > \textit{nums}[j]$, this element pair is an inversion, and after merging and replacing, the number of inversions $\textit{inv}$ decreases by one.

Next, we need to update the element pairs related to indices $i$ and $j$:

1. If index $i$ has a predecessor index $h$ in the sorted set $\textit{idx}$, we need to update the element pair $(h, i)$. If $\textit{nums}[h] > \textit{nums}[i]$, this element pair is an inversion, and after merging and replacing, the number of inversions $\textit{inv}$ decreases by one. Then, we remove the element pair $(h, i)$ from the sorted set $sl$ and add the new element pair $(h, s)$ to the sorted set $sl$. If $\textit{nums}[h] > s$, the new element pair is an inversion, and after merging and replacing, the number of inversions $\textit{inv}$ increases by one.

2. If index $j$ has a successor index $k$ in the sorted set $\textit{idx}$, we need to update the element pair $(j, k)$. If $\textit{nums}[j] > \textit{nums}[k]$, this element pair is an inversion, and after merging and replacing, the number of inversions $\textit{inv}$ decreases by one. Then, we remove the element pair $(j, k)$ from the sorted set $sl$ and add the new element pair $(s, k)$ to the sorted set $sl$. If $s > \textit{nums}[k]$, the new element pair is an inversion, and after merging and replacing, the number of inversions $\textit{inv}$ increases by one.

Next, we replace the element at index $i$ with $s$ and remove index $j$ from the sorted set $\textit{idx}$. We repeat the above process until the number of inversions $\textit{inv}$ becomes zero. Finally, the number of operations is the minimum number of operations required to make the array non-decreasing.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大规模数组 nums"]) --> A["建存活下标有序表与相邻和小根堆"]
    A --> B["统计初始相邻逆序对数 inv"]
    B --> C{"inv 大于 0?"}
    C -->|"否"| Z(["返回操作次数 ans"])
    C -->|"是"| D["取出堆顶最小相邻对并合并"]
    D --> E["仅更新左右邻居的逆序计数与堆记录"]
    E --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3510 Minimum Pair Removal to Sort Array II.js](./3510%20Minimum%20Pair%20Removal%20to%20Sort%20Array%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-pair-removal-to-sort-array-ii/description/
 */

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumPairRemoval = function(nums) {
  const n = nums.length;
  if (n <= 1) return 0;

  const val = Float64Array.from(nums);
  const prev = new Int32Array(n);
  const next = new Int32Array(n);
  const ver = new Int32Array(n);
  const heap = new Heap((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));

  let inv = 0;
  for (let i = 0; i < n; i++) {
    prev[i] = i - 1;
    next[i] = i + 1 < n ? i + 1 : -1;
  }
  for (let i = 0; i < n - 1; i++) {
    if (val[i] > val[i + 1]) inv++;
    ver[i] = 1;
    heap.push([val[i] + val[i + 1], i, 1]);
  }

  let ans = 0;
  while (inv > 0) {
    let top;
    while (true) {
      top = heap.pop();
      if (top[2] === ver[top[1]]) break;
    }
    const s = top[0];
    const i = top[1];
    const j = next[i];
    const h = prev[i];
    const k = next[j];

    ans++;
    if (val[i] > val[j]) inv--;
    if (h !== -1 && val[h] > val[i]) inv--;
    if (k !== -1 && val[j] > val[k]) inv--;

    val[i] = s;
    next[i] = k;
    if (k !== -1) prev[k] = i;
    ver[j]++;

    if (h !== -1) {
      if (val[h] > val[i]) inv++;
      ver[h]++;
      heap.push([val[h] + val[i], h, ver[h]]);
    }
    ver[i]++;
    if (k !== -1) {
      if (val[i] > val[k]) inv++;
      heap.push([val[i] + val[k], i, ver[i]]);
    }
  }
  return ans;
};
```

### Go

> 源码：[3510 Minimum Pair Removal to Sort Array II.go](./3510%20Minimum%20Pair%20Removal%20to%20Sort%20Array%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-pair-removal-to-sort-array-ii/description/

func minimumPairRemoval(nums []int) (ans int) {
	type pair struct{ s, i int }

	n := len(nums)
	inv := 0

	sl := redblacktree.NewWith[pair, struct{}](func(a, b pair) int { return cmp.Or(a.s-b.s, a.i-b.i) })
	idx := redblacktree.New[int, struct{}]()
	for i := 0; i < n; i++ {
		idx.Put(i, struct{}{})
	}

	for i := 0; i < n-1; i++ {
		if nums[i] > nums[i+1] {
			inv++
		}
		sl.Put(pair{nums[i] + nums[i+1], i}, struct{}{})
	}

	for inv > 0 {
		ans++

		it := sl.Iterator()
		it.First()
		p := it.Key()
		sl.Remove(p)

		s, i := p.s, p.i

		jNode, _ := idx.Ceiling(i + 1)
		j := jNode.Key

		if nums[i] > nums[j] {
			inv--
		}

		if hNode, ok := idx.Floor(i - 1); ok {
			h := hNode.Key

			if nums[h] > nums[i] {
				inv--
			}
			sl.Remove(pair{nums[h] + nums[i], h})

			if nums[h] > s {
				inv++
			}
			sl.Put(pair{nums[h] + s, h}, struct{}{})
		}

		if kNode, ok := idx.Ceiling(j + 1); ok {
			k := kNode.Key

			if nums[j] > nums[k] {
				inv--
			}
			sl.Remove(pair{nums[j] + nums[k], j})

			if s > nums[k] {
				inv++
			}
			sl.Put(pair{s + nums[k], i}, struct{}{})
		}

		nums[i] = s
		idx.Remove(j)
	}

	return
}
```

### Rust

> 源码：[3510 Minimum Pair Removal to Sort Array II.rs](./3510%20Minimum%20Pair%20Removal%20to%20Sort%20Array%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-pair-removal-to-sort-array-ii/description/

use std::collections::BTreeSet;

impl Solution {
    pub fn minimum_pair_removal(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut vals: Vec<i64> = nums.into_iter().map(|x| x as i64).collect();
        let mut inv = 0usize;
        let mut sl: BTreeSet<(i64, usize)> = BTreeSet::new();
        let mut idx: BTreeSet<usize> = (0..n).collect();

        for i in 0..n.saturating_sub(1) {
            if vals[i] > vals[i + 1] {
                inv += 1;
            }
            sl.insert((vals[i] + vals[i + 1], i));
        }

        let mut ans = 0i32;
        while inv > 0 {
            ans += 1;
            let (s, i) = sl.pop_first().unwrap();
            let j = idx.range((i + 1)..).next().copied().unwrap();
            if vals[i] > vals[j] {
                inv -= 1;
            }

            if let Some(h) = idx.range(..i).next_back().copied() {
                if vals[h] > vals[i] {
                    inv -= 1;
                }
                sl.remove(&(vals[h] + vals[i], h));
                if vals[h] > s {
                    inv += 1;
                }
                sl.insert((vals[h] + s, h));
            }

            if let Some(k) = idx.range((j + 1)..).next().copied() {
                if vals[j] > vals[k] {
                    inv -= 1;
                }
                sl.remove(&(vals[j] + vals[k], j));
                if s > vals[k] {
                    inv += 1;
                }
                sl.insert((s + vals[k], i));
            }

            vals[i] = s;
            idx.remove(&j);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3510](https://leetcode.cn/problems/minimum-pair-removal-to-sort-array-ii/description/) · [LeetCode #3510](https://leetcode.com/problems/minimum-pair-removal-to-sort-array-ii/description/)。
