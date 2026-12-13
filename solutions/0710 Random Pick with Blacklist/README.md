# [710. 黑名单中的随机数 (Random Pick with Blacklist)](https://leetcode.cn/problems/random-pick-with-blacklist/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`二分查找`、`排序`、`随机化`
>
> [力扣中文题面](https://leetcode.cn/problems/random-pick-with-blacklist/description/) · [LeetCode 英文题面](https://leetcode.com/problems/random-pick-with-blacklist/description/) | 源码：[JavaScript](./710%20Random%20Pick%20with%20Blacklist.js) · [Go](./710%20Random%20Pick%20with%20Blacklist.go) · [Rust](./710%20Random%20Pick%20with%20Blacklist.rs)

## 题目描述

<p>给定一个整数 <code>n</code> 和一个 <strong>无重复</strong> 黑名单整数数组&nbsp;<code>blacklist</code>&nbsp;。设计一种算法，从 <code>[0, n - 1]</code> 范围内的任意整数中选取一个&nbsp;<strong>未加入&nbsp;</strong>黑名单&nbsp;<code>blacklist</code>&nbsp;的整数。任何在上述范围内且不在黑名单&nbsp;<code>blacklist</code>&nbsp;中的整数都应该有 <strong>同等的可能性</strong> 被返回。</p>

<p>优化你的算法，使它最小化调用语言 <strong>内置</strong> 随机函数的次数。</p>

<p>实现&nbsp;<code>Solution</code>&nbsp;类:</p>

<ul>
	<li><code>Solution(int n, int[] blacklist)</code>&nbsp;初始化整数 <code>n</code> 和被加入黑名单&nbsp;<code>blacklist</code>&nbsp;的整数</li>
	<li><code>int pick()</code>&nbsp;返回一个范围为 <code>[0, n - 1]</code> 且不在黑名单&nbsp;<code>blacklist</code> 中的随机整数</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入</strong>
["Solution", "pick", "pick", "pick", "pick", "pick", "pick", "pick"]
[[7, [2, 3, 5]], [], [], [], [], [], [], []]
<strong>输出</strong>
[null, 0, 4, 1, 6, 1, 0, 4]

<b>解释
</b>Solution solution = new Solution(7, [2, 3, 5]);
solution.pick(); // 返回0，任何[0,1,4,6]的整数都可以。注意，对于每一个pick的调用，
                 // 0、1、4和6的返回概率必须相等(即概率为1/4)。
solution.pick(); // 返回 4
solution.pick(); // 返回 1
solution.pick(); // 返回 6
solution.pick(); // 返回 1
solution.pick(); // 返回 0
solution.pick(); // 返回 4
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= blacklist.length &lt;= min(10<sup>5</sup>, n - 1)</code></li>
	<li><code>0 &lt;= blacklist[i] &lt; n</code></li>
	<li><code>blacklist</code>&nbsp;中所有值都 <strong>不同</strong></li>
	<li>&nbsp;<code>pick</code>&nbsp;最多被调用&nbsp;<code>2 * 10<sup>4</sup></code>&nbsp;次</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 要从 $[0, n)$ 中等概率抽取不在黑名单中的整数， $n$ 很大而黑名单相对较短，每次现场扫描或拒绝采样都可能反复撞上黑名单。
>
> 合法整数恰好有 $k=n-|B|$ 个。若能把 $[0, k)$ 中「被拉黑」的位置一一映射到 $[k, n)$ 中的白名单，则只需在 $[0, k)$ 上均匀取数，再按映射替换即可。
>
> 预处理时把黑名单放入集合，从 $i=k$ 起跳过黑名单，将每个小于 $k$ 的黑名单值映到下一个可用的大号。 $\textit{pick}$ 时取 $x\in[0,k)$，查表得 $d.\textit{get}(x,x)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Sample uniformly from $[0, n)$ minus a blacklist. $n$ can be huge, so scanning or rejection sampling may hit banned values repeatedly.
>
> There are exactly $k=n-|B|$ legal integers. If every banned index in $[0, k)$ is remapped onto a legal value in $[k, n)$, we only need to draw uniformly from $[0, k)$ and rewrite hits.
>
> Build a set of the blacklist, walk $i$ from $k$ while skipping banned numbers, and map each $b<k$ to the next free $i$. $\textit{pick}$ draws $x$ in $[0, k)$ and returns $d.\textit{get}(x, x)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 blacklist"]) --> A["计算白名单容量 size = n - |blacklist|"]
    A --> B["将小于 size 的黑名单值映射到 [size, n) 可用白名单"]
    B --> C["调用 pick() 在 [0, size) 随机抽取 x"]
    C --> D{"x 存在于映射表中?"}
    D -->|"是"| E(["返回映射后的白名单值"])
    D -->|"否"| F(["直接返回 x"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[710 Random Pick with Blacklist.js](./710%20Random%20Pick%20with%20Blacklist.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/random-pick-with-blacklist/description/
 */

/**
 * @param {number} n
 * @param {number[]} blacklist
 */
var Solution = function(n, blacklist) {
  this.size = n - blacklist.length;
  this.mapping = new Map();
  blacklist = new Set(blacklist);

  let last = n - 1;
  for (const b of blacklist) {
    if (b < this.size) {
      while (blacklist.has(last)) last--;
      this.mapping.set(b, last--);
    }
  }
};

/**
 * @return {number}
 */
Solution.prototype.pick = function() {
  const index = Math.floor(Math.random() * this.size);
  return this.mapping.get(index) ?? index;
};
```

### Go

> 源码：[710 Random Pick with Blacklist.go](./710%20Random%20Pick%20with%20Blacklist.go)

```go
// @desc see:https://leetcode.com/problems/random-pick-with-blacklist/description/

type Solution struct {
	d map[int]int
	k int
}

func Constructor(n int, blacklist []int) Solution {
	k := n - len(blacklist)
	i := k
	black := map[int]bool{}
	for _, b := range blacklist {
		black[b] = true
	}
	d := map[int]int{}
	for _, b := range blacklist {
		if b < k {
			for black[i] {
				i++
			}
			d[b] = i
			i++
		}
	}
	return Solution{d, k}
}

func (this *Solution) Pick() int {
	x := rand.Intn(this.k)
	if v, ok := this.d[x]; ok {
		return v
	}
	return x
}

/**
 * Your Solution object will be instantiated and called as such:
 * obj := Constructor(n, blacklist);
 * param_1 := obj.Pick();
 */
```

### Rust

> 源码：[710 Random Pick with Blacklist.rs](./710%20Random%20Pick%20with%20Blacklist.rs)

```rust
// @desc see:https://leetcode.com/problems/random-pick-with-blacklist/description/

use std::cell::Cell;
use std::collections::{HashMap, HashSet};

pub struct Solution {
    map: HashMap<i32, i32>,
    k: i32,
    rng: Cell<u64>,
}

impl Solution {
    pub fn new(n: i32, blacklist: Vec<i32>) -> Self {
        let k = n - blacklist.len() as i32;
        let black: HashSet<i32> = blacklist.iter().copied().collect();
        let mut map = HashMap::new();
        let mut i = k;
        for b in blacklist {
            if b < k {
                while black.contains(&i) {
                    i += 1;
                }
                map.insert(b, i);
                i += 1;
            }
        }
        Self {
            map,
            k,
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

    pub fn pick(&self) -> i32 {
        let x = (self.next_rand() % (self.k as u64)) as i32;
        *self.map.get(&x).unwrap_or(&x)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #710](https://leetcode.cn/problems/random-pick-with-blacklist/description/) · [LeetCode #710](https://leetcode.com/problems/random-pick-with-blacklist/description/)。
