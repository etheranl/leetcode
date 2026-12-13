# [3717. 使数组变美的最小操作次数 (Minimum Operations to Make the Array Beautiful) 🔒](https://leetcode.cn/problems/minimum-operations-to-make-the-array-beautiful/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-the-array-beautiful/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-the-array-beautiful/description/) | 源码：[JavaScript](./3717%20Minimum%20Operations%20to%20Make%20the%20Array%20Beautiful.js) · [Go](./3717%20Minimum%20Operations%20to%20Make%20the%20Array%20Beautiful.go) · [Rust](./3717%20Minimum%20Operations%20to%20Make%20the%20Array%20Beautiful.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>nums</code>。</p>

<p>如果对于每个索引 <code>i &gt; 0</code>，<code>nums[i]</code> 的值能被 <code>nums[i - 1]</code> <strong>整除</strong>，则该数组称为 <strong>美丽</strong> 数组。</p>

<p>在一次操作中，你可以给任何元素&nbsp;<code>nums[i]</code>&nbsp;（其中 <code>i &gt; 0</code>）<strong>增加</strong>&nbsp;<code>1</code>。</p>

<p>返回使数组变美的 <strong>最小操作数</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [3,7,9]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>在 <code>nums[1]</code>&nbsp;上进行两次操作使数组变美：<code>[3,9,9]</code></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,1,1]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>给定数组已经是美丽的。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [4]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>这个数组只有一个元素，所以它已经是美丽的。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 50​​​</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 枚举

> **思考**
>
> 后项只能增加且必须成为前项的倍数， $n\le 100$、 $\textit{nums}[i]\le 50$，增加后的值不必很大。DP 记录「前一位最终取到的值及其代价」；对每个前值，从 $x$ 向上取到不超过常数上界的倍数，转移最小代价。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Later entries may only increase and must become multiples of the previous one. With $n\le 100$ and $\textit{nums}[i]\le 50$, the raised values stay in a small range. DP stores the value written at the previous index and its cost; from each such value we try multiples of it that are at least $x$ and within a constant cap.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 DP map f[nums[0]] = 0"]
    A --> B{"遍历后续元素 x = nums[i]?"}
    B -->|"是"| C["新建状态表 g，枚举上一位 (pre, s)"]
    C --> D["取 ≥ x 的 pre 最小倍数 cur 并枚举 ≤ 100"]
    D --> E["转移 g[cur] = min(g[cur], s + cur - x)"]
    E --> F["更新滚动状态 f = g"]
    F --> B
    B -->|"否"| Z(["返回 f 中最小操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3717 Minimum Operations to Make the Array Beautiful.js](./3717%20Minimum%20Operations%20to%20Make%20the%20Array%20Beautiful.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-array-beautiful/description/
 */

function minOperations(nums) {
    let f = new Map();
    f.set(nums[0], 0);
    for(let i = 1; i < nums.length; i++){
        const x = nums[i];
        const g = new Map();
        for (const [pre, s] of f.entries()){
            let cur = Math.floor((x + pre - 1) / pre) * pre;
            while(cur <= 100){
                const val = s + (cur - x);
                const old = g.get(cur);
                if (old === undefined || old > val) {
                    g.set(cur, val);
                }
                cur += pre;
            }
        }
        f = g;
    }
    return Math.min(...f.values());
}
```

### Go

> 源码：[3717 Minimum Operations to Make the Array Beautiful.go](./3717%20Minimum%20Operations%20to%20Make%20the%20Array%20Beautiful.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-array-beautiful/description/

func minOperations(nums []int) int {
	f := map[int]int{nums[0]: 0}

	for i := 1; i < len(nums); i++ {
		x := nums[i]
		g := make(map[int]int)
		for pre, s := range f {
			cur := (x + pre - 1) / pre * pre
			for cur <= 100 {
				val := s + (cur - x)
				if old, ok := g[cur]; !ok || old > val {
					g[cur] = val
				}
				cur += pre
			}
		}
		f = g
	}

	ans := math.MaxInt32
	for _, v := range f {
		ans = min(ans, v)
	}
	return ans
}
```

### Rust

> 源码：[3717 Minimum Operations to Make the Array Beautiful.rs](./3717%20Minimum%20Operations%20to%20Make%20the%20Array%20Beautiful.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-array-beautiful/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut f: HashMap<i32, i32> = HashMap::new();
        f.insert(nums[0], 0);

        for i in 1..nums.len() {
            let x = nums[i];
            let mut g: HashMap<i32, i32> = HashMap::new();

            for (&pre, &s) in f.iter() {
                let mut cur = ((x + pre - 1) / pre) * pre;
                while cur <= 100 {
                    let val = s + (cur - x);
                    match g.get(&cur) {
                        None => {
                            g.insert(cur, val);
                        }
                        Some(&old) => {
                            if val < old {
                                g.insert(cur, val);
                            }
                        }
                    }
                    cur += pre;
                }
            }
            f = g;
        }

        *f.values().min().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3717](https://leetcode.cn/problems/minimum-operations-to-make-the-array-beautiful/description/) · [LeetCode #3717](https://leetcode.com/problems/minimum-operations-to-make-the-array-beautiful/description/)。
