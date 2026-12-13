# [519. 随机翻转矩阵 (Random Flip Matrix)](https://leetcode.cn/problems/random-flip-matrix/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`水塘抽样`、`哈希表`、`数学`、`随机化`
>
> [力扣中文题面](https://leetcode.cn/problems/random-flip-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/random-flip-matrix/description/) | 源码：[JavaScript](./519%20Random%20Flip%20Matrix.js) · [Go](./519%20Random%20Flip%20Matrix.go) · [Rust](./519%20Random%20Flip%20Matrix.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的二元矩阵 <code>matrix</code> ，且所有值被初始化为 <code>0</code> 。请你设计一个算法，随机选取一个满足&nbsp;<code>matrix[i][j] == 0</code> 的下标&nbsp;<code>(i, j)</code> ，并将它的值变为 <code>1</code> 。所有满足 <code>matrix[i][j] == 0</code> 的下标 <code>(i, j)</code> 被选取的概率应当均等。</p>

<p>尽量最少调用内置的随机函数，并且优化时间和空间复杂度。</p>

<p>实现 <code>Solution</code> 类：</p>

<ul>
	<li><code>Solution(int m, int n)</code> 使用二元矩阵的大小 <code>m</code> 和 <code>n</code> 初始化该对象</li>
	<li><code>int[] flip()</code> 返回一个满足&nbsp;<code>matrix[i][j] == 0</code> 的随机下标 <code>[i, j]</code> ，并将其对应格子中的值变为 <code>1</code></li>
	<li><code>void reset()</code> 将矩阵中所有的值重置为 <code>0</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入</strong>
["Solution", "flip", "flip", "flip", "reset", "flip"]
[[3, 1], [], [], [], [], []]
<strong>输出</strong>
[null, [1, 0], [2, 0], [0, 0], null, [2, 0]]

<strong>解释</strong>
Solution solution = new Solution(3, 1);
solution.flip();  // 返回 [1, 0]，此时返回 [0,0]、[1,0] 和 [2,0] 的概率应当相同
solution.flip();  // 返回 [2, 0]，因为 [1,0] 已经返回过了，此时返回 [2,0] 和 [0,0] 的概率应当相同
solution.flip();  // 返回 [0, 0]，根据前面已经返回过的下标，此时只能返回 [0,0]
solution.reset(); // 所有值都重置为 0 ，并可以再次选择下标返回
solution.flip();  // 返回 [2, 0]，此时返回 [0,0]、[1,0] 和 [2,0] 的概率应当相同</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 10<sup>4</sup></code></li>
	<li>每次调用<code>flip</code> 时，矩阵中至少存在一个值为 0 的格子。</li>
	<li>最多调用 <code>1000</code> 次 <code>flip</code> 和 <code>reset</code> 方法。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次在尚未翻转的格子中均匀抽样。若维护全部未翻转坐标，空间为 $O(mn)$，在 $mn$ 很大时浪费。
>
> 把矩阵看成 $[0,\textit{total})$ 的一维池，用 Fisher–Yates：在 $[0,\textit{total})$ 中随机下标 $x$，把 $x$ 与最后一个未用下标交换，并缩减 $\textit{total}$。实际交换用哈希表记录「被换入」的下标，缺省则下标等于自身。`reset` 清空映射并恢复 $\textit{total}$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Uniformly sampling an unflipped cell is easy if we store every remaining coordinate, but that is $O(mn)$ memory.
>
> Treat the grid as the interval $[0,\textit{total})$ and apply Fisher–Yates: draw $x$ in $[0,\textit{total})$, swap it with the last unused index, and shrink $\textit{total}$. A hash map stores only remapped indices; an absent key is the identity. `reset` clears the map and restores $\textit{total}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵维度 m × n"]) --> A["设剩余格数 rem = m*n, 初始化交换映射 swapped"]
    A --> B["flip 时随机抽取下标 pick ∈ [0, rem), rem 减 1"]
    B --> C["查表得到实际格 idx = swapped[pick] ?? pick"]
    C --> D["将末尾元素 mappedTail = swapped[rem] ?? rem 写入 swapped[pick]"]
    D --> Z(["返回二维坐标 [floor(idx/n), idx % n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[519 Random Flip Matrix.js](./519%20Random%20Flip%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/random-flip-matrix/description/
 */

/**
 * @param {number} m
 * @param {number} n
 */
var Solution = function (m, n) {
  this.cols = n;
  this.total = m * n;
  this.remaining = this.total;
  this.swapped = new Map();
};

/**
 * @return {number[]}
 */
Solution.prototype.flip = function () {
  const pick = Math.floor(Math.random() * this.remaining--);
  const value = this.swapped.has(pick) ? this.swapped.get(pick) : pick;
  this.swapped.set(pick, this.swapped.has(this.remaining) ? this.swapped.get(this.remaining) : this.remaining);
  return [Math.floor(value / this.cols), value % this.cols];
};

/**
 * @return {void}
 */
Solution.prototype.reset = function () {
  this.remaining = this.total;
  this.swapped.clear();
};
```

### Go

> 源码：[519 Random Flip Matrix.go](./519%20Random%20Flip%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/random-flip-matrix/description/

import (
	"math/rand"
)

type Solution struct {
	r     int
	c     int
	total int
	mp    map[int]int
}

func Constructor(m int, n int) Solution {
	return Solution{
		r:     m,
		c:     n,
		total: m * n,
		mp:    map[int]int{},
	}
}

func (this *Solution) Flip() []int {
	k := rand.Intn(this.total)
	val := k
	if v, ok := this.mp[k]; ok {
		val = v
	}
	if _, ok := this.mp[this.total-1]; ok {
		this.mp[k] = this.mp[this.total-1]
	} else {
		this.mp[k] = this.total - 1
	}
	delete(this.mp, this.total-1)
	this.total--
	newR, newC := val/this.c, val%this.c
	return []int{newR, newC}
}

func (this *Solution) Reset() {
	this.total = this.r * this.c
	this.mp = map[int]int{}
}
```

### Rust

> 源码：[519 Random Flip Matrix.rs](./519%20Random%20Flip%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/random-flip-matrix/description/

use std::collections::HashMap;

struct Solution {
    rows: i32,
    cols: i32,
    total: i32,
    map: HashMap<i32, i32>,
    seed: u64,
}

impl Solution {
    fn new(m: i32, n: i32) -> Self {
        Self {
            rows: m,
            cols: n,
            total: m * n,
            map: HashMap::new(),
            seed: 0x9e3779b97f4a7c15,
        }
    }

    fn next_u64(&mut self) -> u64 {
        let mut x = self.seed;
        x ^= x << 13;
        x ^= x >> 7;
        x ^= x << 17;
        self.seed = x;
        x
    }

    fn flip(&mut self) -> Vec<i32> {
        let r = (self.next_u64() % (self.total as u64)) as i32;
        self.total -= 1;
        let idx = *self.map.get(&r).unwrap_or(&r);
        let tail = *self.map.get(&self.total).unwrap_or(&self.total);
        self.map.insert(r, tail);
        vec![idx / self.cols, idx % self.cols]
    }

    fn reset(&mut self) {
        self.total = self.rows * self.cols;
        self.map.clear();
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Go 题解实现参考自 [halfrost/LeetCode-Go](https://github.com/halfrost/LeetCode-Go)（MIT）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #519](https://leetcode.cn/problems/random-flip-matrix/description/) · [LeetCode #519](https://leetcode.com/problems/random-flip-matrix/description/)。
