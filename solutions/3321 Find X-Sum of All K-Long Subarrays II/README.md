# [3321. 计算子数组的 x-sum II (Find X-Sum of All K-Long Subarrays II)](https://leetcode.cn/problems/find-x-sum-of-all-k-long-subarrays-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-x-sum-of-all-k-long-subarrays-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-ii/description/) | 源码：[JavaScript](./3321%20Find%20X-Sum%20of%20All%20K-Long%20Subarrays%20II.js) · [Go](./3321%20Find%20X-Sum%20of%20All%20K-Long%20Subarrays%20II.go) · [Rust](./3321%20Find%20X-Sum%20of%20All%20K-Long%20Subarrays%20II.rs)

## 题目描述

<p>给你一个由 <code>n</code> 个整数组成的数组 <code>nums</code>，以及两个整数 <code>k</code> 和 <code>x</code>。</p>

<p>数组的 <strong>x-sum</strong> 计算按照以下步骤进行：</p>

<ul>
	<li>统计数组中所有元素的出现次数。</li>
	<li>仅保留出现频率最高的前 <code>x</code> 种元素。如果两种元素的出现次数相同，则数值<strong> 较大 </strong>的元素被认为出现次数更多。</li>
	<li>计算结果数组的和。</li>
</ul>

<p><strong>注意</strong>，如果数组中的不同元素少于 <code>x</code> 个，则其 <strong>x-sum</strong> 是数组的元素总和。</p>

<p>返回一个长度为 <code>n - k + 1</code> 的整数数组 <code>answer</code>，其中 <code>answer[i]</code> 是 <span data-keyword="subarray-nonempty">子数组</span> <code>nums[i..i + k - 1]</code> 的 <strong>x-sum</strong>。</p>

<p><strong>子数组</strong> 是数组内的一个连续<b> 非空</b> 的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,1,2,2,3,4,2,3], k = 6, x = 2</span></p>

<p><strong>输出：</strong><span class="example-io">[6,10,12]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于子数组 <code>[1, 1, 2, 2, 3, 4]</code>，只保留元素 1 和 2。因此，<code>answer[0] = 1 + 1 + 2 + 2</code>。</li>
	<li>对于子数组 <code>[1, 2, 2, 3, 4, 2]</code>，只保留元素 2 和 4。因此，<code>answer[1] = 2 + 2 + 2 + 4</code>。注意 4 被保留是因为其数值大于出现其他出现次数相同的元素（3 和 1）。</li>
	<li>对于子数组 <code>[2, 2, 3, 4, 2, 3]</code>，只保留元素 2 和 3。因此，<code>answer[2] = 2 + 2 + 2 + 3 + 3</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [3,8,7,8,7,5], k = 2, x = 2</span></p>

<p><strong>输出：</strong><span class="example-io">[11,15,15,15,12]</span></p>

<p><strong>解释：</strong></p>

<p>由于 <code>k == x</code>，<code>answer[i]</code> 等于子数组 <code>nums[i..i + k - 1]</code> 的总和。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>nums.length == n</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= x &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 有序集合

> **思考**
>
> 题意与 I 相同，但 $n \le 10^5$，每个窗口重算频率不可行，必须在滑动时 $O(\log n)$ 维护 top-$x$。
>
> 两个有序集合分别存放当前 top-$x$ 与其余元素，哈希表记录频率。插入删除仍按「先删旧对、再插新对」的顺序。
>
> 用 $s$ 维护 top-$x$ 的加权和，窗口两端进出后调整集合大小至 $x$，即可线性扫完所有窗口。

我们用一个哈希表 $\textit{cnt}$ 统计窗口中每个元素的出现次数，用一个有序集合 $l$ 存储窗口中出现次数最多的 $x$ 个元素，用另一个有序集合 $r$ 存储剩余的元素。

我们维护一个变量 $s$ 表示 $l$ 中元素的和。初始时，我们将前 $k$ 个元素加入到窗口中，并且更新有序集合 $l$ 和 $r$，并且计算 $s$ 的值。如果 $l$ 的大小小于 $x$，并且 $r$ 不为空，我们就循环将 $r$ 中的最大元素移动到 $l$ 中，直到 $l$ 的大小等于 $x$，过程中更新 $s$ 的值。如果 $l$ 的大小大于 $x$，我们就循环将 $l$ 中的最小元素移动到 $r$ 中，直到 $l$ 的大小等于 $x$，过程中更新 $s$ 的值。此时，我们就可以计算出当前窗口的 $x-\textit{sum}$，添加到答案数组中。然后我们将窗口的左边界元素移出，更新 $\textit{cnt}$，并且更新有序集合 $l$ 和 $r$，以及 $s$ 的值。继续遍历数组，直到遍历结束。

时间复杂度 $O(n \log k)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

相似题目：

- [3013. 将数组分成最小总代价的子数组 II](/solution/3000-3099/3013.Divide%20an%20Array%20Into%20Subarrays%20With%20Minimum%20Cost%20II/README.md)

## Solution Explanation (English)

### Solution 1: Hash Table + Ordered Set

> **Thinking**
>
> The definition matches part I, but $n \le 10^5$, so rebuilding each window is too slow. The top-$x$ set must update in $O(\log n)$ per move.
>
> Two ordered sets store the current top-$x$ pairs and the remainder; a map stores frequencies. Updates still delete the old pair before inserting the new one.
>
> $s$ keeps the weighted sum of the top-$x$ set. After each insertion and deletion we rebalance until $|l|=x$, which processes every window in one pass.

We use a hash table $\textit{cnt}$ to count the occurrences of each element in the window, an ordered set $l$ to store the $x$ elements with the highest occurrences in the window, and another ordered set $r$ to store the remaining elements.

We maintain a variable $s$ to represent the sum of the elements in $l$. Initially, we add the first $k$ elements to the window, update the ordered sets $l$ and $r$, and calculate the value of $s$. If the size of $l$ is less than $x$ and $r$ is not empty, we repeatedly move the largest element from $r$ to $l$ until the size of $l$ equals $x$, updating the value of $s$ in the process. If the size of $l$ is greater than $x$, we repeatedly move the smallest element from $l$ to $r$ until the size of $l$ equals $x$, updating the value of $s$ in the process. At this point, we can calculate the current window's $x-\textit{sum}$ and add it to the answer array. Then we remove the left boundary element of the window, update $\textit{cnt}$, and update the ordered sets $l$ and $r$, as well as the value of $s$. Continue traversing the array until the traversal is complete.

The time complexity is $O(n \log k)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

Similar problems:

- [3013. Divide an Array Into Subarrays With Minimum Cost II](/solution/3000-3099/3013.Divide%20an%20Array%20Into%20Subarrays%20With%20Minimum%20Cost%20II/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, k, x"]) --> A["初始化哈希表 cnt、有序集合 L(top-x) 与 R(其余) 及和 s"]
    A --> B["元素入窗或出窗：先从 L 或 R 移除旧的 (freq, val) 对"]
    B --> C["更新 cnt[val] 后重新插入新 (freq, val) 对并维护 s"]
    C --> D["平衡 L 与 R 大小使 L 恰好保有最大的 x 项并更新 s"]
    D --> E{"已形成长度为 k 的完整窗口?"}
    E -->|"是"| F["将当前加权和 s 记录到答案数组"]
    E -->|"否"| B
    F --> B
    B --> Z(["滑窗结束返回结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3321 Find X-Sum of All K-Long Subarrays II.js](./3321%20Find%20X-Sum%20of%20All%20K-Long%20Subarrays%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-ii/description/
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
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
var findXSum = function(nums, k, x) {
  const n = nums.length;
  const topHeap = new Heap((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  const restHeap = new Heap((a, b) => (a[0] !== b[0] ? b[0] - a[0] : b[1] - a[1]));

  const cnt = new Map();
  const inTop = new Map();
  const ver = new Map();
  let tick = 0;
  let topSize = 0;
  let topSum = 0;

  function pruneTop() {
    while (topHeap.size > 0) {
      const e = topHeap.peek();
      if (e[2] !== ver.get(e[1]) || !inTop.get(e[1])) {
        topHeap.pop();
      } else {
        break;
      }
    }
  }

  function pruneRest() {
    while (restHeap.size > 0) {
      const e = restHeap.peek();
      if (e[2] !== ver.get(e[1]) || inTop.get(e[1])) {
        restHeap.pop();
      } else {
        break;
      }
    }
  }

  function update(v, delta) {
    const oldFreq = cnt.get(v) || 0;
    const newFreq = oldFreq + delta;
    if (inTop.get(v)) {
      topSum -= oldFreq * v;
      topSize--;
      inTop.set(v, false);
    }
    cnt.set(v, newFreq);
    const id = ++tick;
    ver.set(v, id);
    if (newFreq > 0) {
      restHeap.push([newFreq, v, id]);
    }
  }

  function balance() {
    while (topSize < x) {
      pruneRest();
      if (restHeap.size === 0) break;
      const [rf, rv] = restHeap.pop();
      const id = ++tick;
      ver.set(rv, id);
      inTop.set(rv, true);
      topSize++;
      topSum += rf * rv;
      topHeap.push([rf, rv, id]);
    }
    while (true) {
      pruneTop();
      pruneRest();
      if (topHeap.size === 0 || restHeap.size === 0) break;
      const [tf, tv] = topHeap.peek();
      const [rf, rv] = restHeap.peek();
      if (rf > tf || (rf === tf && rv > tv)) {
        topHeap.pop();
        restHeap.pop();
        const idT = ++tick;
        ver.set(tv, idT);
        inTop.set(tv, false);
        topSum -= tf * tv;
        restHeap.push([tf, tv, idT]);

        const idR = ++tick;
        ver.set(rv, idR);
        inTop.set(rv, true);
        topSum += rf * rv;
        topHeap.push([rf, rv, idR]);
      } else {
        break;
      }
    }
  }

  const ans = new Array(n - k + 1);
  for (let i = 0; i < n; i++) {
    update(nums[i], 1);
    const j = i - k + 1;
    if (j < 0) continue;
    balance();
    ans[j] = topSum;
    update(nums[j], -1);
  }
  return ans;
};
```

### Go

> 源码：[3321 Find X-Sum of All K-Long Subarrays II.go](./3321%20Find%20X-Sum%20of%20All%20K-Long%20Subarrays%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-ii/description/

func findXSum(nums []int, k int, x int) []int64 {
	type pair struct{ cnt, v int }
	cmpFn := func(a, b pair) int { return cmp.Or(a.cnt-b.cnt, a.v-b.v) }
	l := redblacktree.NewWith[pair, struct{}](cmpFn)
	r := redblacktree.NewWith[pair, struct{}](cmpFn)
	cnt := map[int]int{}
	var s int64

	add := func(v int) {
		if cnt[v] == 0 {
			return
		}
		p := pair{cnt[v], v}
		if !l.Empty() && cmpFn(l.Left().Key, p) < 0 {
			s += int64(p.cnt) * int64(p.v)
			l.Put(p, struct{}{})
		} else {
			r.Put(p, struct{}{})
		}
	}
	remove := func(v int) {
		if cnt[v] == 0 {
			return
		}
		p := pair{cnt[v], v}
		if _, ok := l.Get(p); ok {
			s -= int64(p.cnt) * int64(p.v)
			l.Remove(p)
		} else {
			r.Remove(p)
		}
	}

	n := len(nums)
	ans := make([]int64, 0, n-k+1)
	for i, v := range nums {
		remove(v)
		cnt[v]++
		add(v)
		j := i - k + 1
		if j < 0 {
			continue
		}
		for !r.Empty() && l.Size() < x {
			p := r.Right().Key
			s += int64(p.cnt) * int64(p.v)
			r.Remove(p)
			l.Put(p, struct{}{})
		}
		for l.Size() > x {
			p := l.Left().Key
			s -= int64(p.cnt) * int64(p.v)
			l.Remove(p)
			r.Put(p, struct{}{})
		}
		ans = append(ans, s)
		remove(nums[j])
		cnt[nums[j]]--
		add(nums[j])
	}
	return ans
}
```

### Rust

> 源码：[3321 Find X-Sum of All K-Long Subarrays II.rs](./3321%20Find%20X-Sum%20of%20All%20K-Long%20Subarrays%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-ii/description/

use std::collections::{BTreeSet, HashMap};

impl Solution {
    pub fn find_x_sum(nums: Vec<i32>, k: i32, x: i32) -> Vec<i64> {
        let k = k as usize;
        let x = x as usize;
        let mut l: BTreeSet<(i32, i32)> = BTreeSet::new();
        let mut r: BTreeSet<(i32, i32)> = BTreeSet::new();
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        let mut sum = 0i64;

        let add = |v: i32,
                   cnt: &HashMap<i32, i32>,
                   l: &mut BTreeSet<(i32, i32)>,
                   r: &mut BTreeSet<(i32, i32)>,
                   sum: &mut i64| {
            let c = *cnt.get(&v).unwrap_or(&0);
            if c == 0 {
                return;
            }
            let p = (c, v);
            if let Some(&min_l) = l.first() {
                if min_l < p {
                    *sum += (p.0 as i64) * (p.1 as i64);
                    l.insert(p);
                    return;
                }
            }
            r.insert(p);
        };

        let remove = |v: i32,
                      cnt: &HashMap<i32, i32>,
                      l: &mut BTreeSet<(i32, i32)>,
                      r: &mut BTreeSet<(i32, i32)>,
                      sum: &mut i64| {
            let c = *cnt.get(&v).unwrap_or(&0);
            if c == 0 {
                return;
            }
            let p = (c, v);
            if l.remove(&p) {
                *sum -= (p.0 as i64) * (p.1 as i64);
            } else {
                r.remove(&p);
            }
        };

        let n = nums.len();
        let mut ans = Vec::with_capacity(n - k + 1);
        for (i, &v) in nums.iter().enumerate() {
            remove(v, &cnt, &mut l, &mut r, &mut sum);
            *cnt.entry(v).or_insert(0) += 1;
            add(v, &cnt, &mut l, &mut r, &mut sum);

            if i + 1 < k {
                continue;
            }
            let j = i + 1 - k;

            while !r.is_empty() && l.len() < x {
                let p = r.pop_last().unwrap();
                sum += (p.0 as i64) * (p.1 as i64);
                l.insert(p);
            }
            while l.len() > x {
                let p = l.pop_first().unwrap();
                sum -= (p.0 as i64) * (p.1 as i64);
                r.insert(p);
            }
            ans.push(sum);

            let out = nums[j];
            remove(out, &cnt, &mut l, &mut r, &mut sum);
            *cnt.entry(out).or_insert(0) -= 1;
            add(out, &cnt, &mut l, &mut r, &mut sum);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3321](https://leetcode.cn/problems/find-x-sum-of-all-k-long-subarrays-ii/description/) · [LeetCode #3321](https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-ii/description/)。
