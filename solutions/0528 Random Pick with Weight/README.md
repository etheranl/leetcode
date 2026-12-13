# [528. 按权重随机选择 (Random Pick with Weight)](https://leetcode.cn/problems/random-pick-with-weight/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`二分查找`、`前缀和`、`随机化`
>
> [力扣中文题面](https://leetcode.cn/problems/random-pick-with-weight/description/) · [LeetCode 英文题面](https://leetcode.com/problems/random-pick-with-weight/description/) | 源码：[JavaScript](./528%20Random%20Pick%20with%20Weight.js) · [Go](./528%20Random%20Pick%20with%20Weight.go) · [Rust](./528%20Random%20Pick%20with%20Weight.rs)

## 题目描述

<p>给你一个 <strong>下标从 0 开始</strong> 的正整数数组&nbsp;<code>w</code> ，其中&nbsp;<code>w[i]</code> 代表第 <code>i</code> 个下标的权重。</p>

<p>请你实现一个函数&nbsp;<code>pickIndex</code>&nbsp;，它可以 <strong>随机地</strong> 从范围 <code>[0, w.length - 1]</code> 内（含 <code>0</code> 和 <code>w.length - 1</code>）选出并返回一个下标。选取下标 <code>i</code>&nbsp;的 <strong>概率</strong> 为 <code>w[i] / sum(w)</code> 。</p>

<ol>
</ol>

<ul>
	<li>例如，对于 <code>w = [1, 3]</code>，挑选下标 <code>0</code> 的概率为 <code>1 / (1 + 3)&nbsp;= 0.25</code> （即，25%），而选取下标 <code>1</code> 的概率为 <code>3 / (1 + 3)&nbsp;= 0.75</code>（即，<code>75%</code>）。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["Solution","pickIndex"]
[[[1]],[]]
<strong>输出：</strong>
[null,0]
<strong>解释：</strong>
Solution solution = new Solution([1]);
solution.pickIndex(); // 返回 0，因为数组中只有一个元素，所以唯一的选择是返回下标 0。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>
["Solution","pickIndex","pickIndex","pickIndex","pickIndex","pickIndex"]
[[[1,3]],[],[],[],[],[]]
<strong>输出：</strong>
[null,1,1,1,1,0]
<strong>解释：</strong>
Solution solution = new Solution([1, 3]);
solution.pickIndex(); // 返回 1，返回下标 1，返回该下标概率为 3/4 。
solution.pickIndex(); // 返回 1
solution.pickIndex(); // 返回 1
solution.pickIndex(); // 返回 1
solution.pickIndex(); // 返回 0，返回下标 0，返回该下标概率为 1/4 。

由于这是一个随机问题，允许多个答案，因此下列输出都可以被认为是正确的:
[null,1,1,1,1,0]
[null,1,1,1,1,1]
[null,1,1,1,0,0]
[null,1,1,1,0,1]
[null,1,0,1,0,0]
......
诸若此类。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= w.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= w[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>pickIndex</code>&nbsp;将被调用不超过 <code>10<sup>4</sup></code>&nbsp;次</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 按权重 $w[i]$ 做离散抽样，调用次数很多，不能每次线性扫描累加。
>
> 前缀和把权重变成数轴上的区间，均匀随机一个 $[1, S]$ 中的整数后再二分定位所属区间。构造 $O(n)$，单次抽取 $O(\log n)$。下标要减一，因为前缀和数组在开头垫了 $0$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must sample index $i$ with probability proportional to $w[i]$, many times, so a linear scan per call is wasteful.
>
> Prefix sums turn weights into intervals on $[1, S]$. Draw a uniform integer and binary-search the interval. Build is $O(n)$ and each pick is $O(\log n)$. Subtract one because the prefix array is padded with a leading $0$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入权重数组 w"]) --> A["构造累加前缀和数组 prefix 并记录总权重 total"]
    A --> B["pickIndex 时生成 [0, total) 均匀随机数 target"]
    B --> C["二分查找 prefix 中首个大于 target 的最小下标"]
    C --> Z(["返回该下标作为按权重抽样结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[528 Random Pick with Weight.js](./528%20Random%20Pick%20with%20Weight.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/random-pick-with-weight/description/
 */

/**
 * @param {number[]} w
 */
var Solution = function (w) {
  this.prefix = [];
  let total = 0;
  for (const weight of w) this.prefix.push(total += weight);
};

/**
 * @return {number}
 */
Solution.prototype.pickIndex = function () {
  const target = Math.random() * this.prefix[this.prefix.length - 1];
  let lo = 0, hi = this.prefix.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (this.prefix[mid] > target) hi = mid; else lo = mid + 1;
  }
  return lo;
};
```

### Go

> 源码：[528 Random Pick with Weight.go](./528%20Random%20Pick%20with%20Weight.go)

```go
// @desc see:https://leetcode.com/problems/random-pick-with-weight/description/

type Solution struct {
	s []int
}

func Constructor(w []int) Solution {
	n := len(w)
	s := make([]int, n+1)
	for i := 0; i < n; i++ {
		s[i+1] = s[i] + w[i]
	}
	return Solution{s}
}

func (this *Solution) PickIndex() int {
	n := len(this.s)
	x := 1 + rand.Intn(this.s[n-1])
	left, right := 1, n-1
	for left < right {
		mid := (left + right) >> 1
		if this.s[mid] >= x {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left - 1
}

/**
 * Your Solution object will be instantiated and called as such:
 * obj := Constructor(w);
 * param_1 := obj.PickIndex();
 */
```

### Rust

> 源码：[528 Random Pick with Weight.rs](./528%20Random%20Pick%20with%20Weight.rs)

```rust
// @desc see:https://leetcode.com/problems/random-pick-with-weight/description/

use std::cell::Cell;

pub struct Solution {
    prefix: Vec<i64>,
    rng: Cell<u64>,
}

impl Solution {
    pub fn new(w: Vec<i32>) -> Self {
        let mut prefix = Vec::with_capacity(w.len() + 1);
        prefix.push(0);
        for x in w {
            let last = *prefix.last().unwrap();
            prefix.push(last + x as i64);
        }
        Self {
            prefix,
            rng: Cell::new(0x9E37_79B9_7F4A_7C15),
        }
    }

    fn next_rand(&self) -> u64 {
        let mut x = self.rng.get();
        x ^= x << 13;
        x ^= x >> 7;
        x ^= x << 17;
        self.rng.set(x);
        x
    }

    pub fn pick_index(&self) -> i32 {
        let total = *self.prefix.last().unwrap() as u64;
        let x = 1 + (self.next_rand() % total) as i64;
        let idx = self.prefix.partition_point(|&v| v < x);
        (idx - 1) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #528](https://leetcode.cn/problems/random-pick-with-weight/description/) · [LeetCode #528](https://leetcode.com/problems/random-pick-with-weight/description/)。
