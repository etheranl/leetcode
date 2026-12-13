# [398. 随机数索引 (Random Pick Index)](https://leetcode.cn/problems/random-pick-index/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`水塘抽样`、`哈希表`、`数学`、`随机化`
>
> [力扣中文题面](https://leetcode.cn/problems/random-pick-index/description/) · [LeetCode 英文题面](https://leetcode.com/problems/random-pick-index/description/) | 源码：[JavaScript](./398%20Random%20Pick%20Index.js) · [Go](./398%20Random%20Pick%20Index.go) · [Rust](./398%20Random%20Pick%20Index.rs)

## 题目描述

<p>给你一个可能含有 <strong>重复元素</strong> 的整数数组&nbsp;<code>nums</code> ，请你随机输出给定的目标数字&nbsp;<code>target</code> 的索引。你可以假设给定的数字一定存在于数组中。</p>

<p>实现 <code>Solution</code> 类：</p>

<ul>
	<li><code>Solution(int[] nums)</code> 用数组 <code>nums</code> 初始化对象。</li>
	<li><code>int pick(int target)</code> 从 <code>nums</code> 中选出一个满足 <code>nums[i] == target</code> 的随机索引 <code>i</code> 。如果存在多个有效的索引，则每个索引的返回概率应当相等。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入</strong>
["Solution", "pick", "pick", "pick"]
[[[1, 2, 3, 3, 3]], [3], [1], [3]]
<strong>输出</strong>
[null, 4, 0, 2]

<strong>解释</strong>
Solution solution = new Solution([1, 2, 3, 3, 3]);
solution.pick(3); // 随机返回索引 2, 3 或者 4 之一。每个索引的返回概率应该相等。
solution.pick(1); // 返回 0 。因为只有 nums[0] 等于 1 。
solution.pick(3); // 随机返回索引 2, 3 或者 4 之一。每个索引的返回概率应该相等。
</pre>

<p>&nbsp;</p>

<div class="top-view__1vxA">
<div class="original__bRMd">
<div>
<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>-2<sup>31</sup> &lt;= nums[i] &lt;= 2<sup>31</sup> - 1</code></li>
	<li><code>target</code> 是 <code>nums</code> 中的一个整数</li>
	<li>最多调用 <code>pick</code> 函数 <code>10<sup>4</sup></code> 次</li>
</ul>
</div>
</div>
</div>

<div class="fullscreen-btn-layer__2kn7">&nbsp;</div>

## 解题思路（中文）

### 方法一

> **思考**
>
> 在数组中等概率返回 $\textit{target}$ 的一个下标。预处理下标列表需 $O(n)$ 空间。水塘抽样按流式处理。
>
> 扫到第 $n$ 个匹配时以 $1/n$ 替换答案下标。不存全部位置。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Return a uniform random index of $\textit{target}$. Storing all indices uses $O(n)$ space. Reservoir sampling streams them.
>
> On the $n$-th match replace the answer with probability $1/n$. No index list is stored.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与查询目标 target"]) --> A["初始化候选下标 ans 与命中计数 count = 0"]
    A --> B["线性扫描数组下标 i"]
    B --> C{"nums[i] == target?"}
    C -->|"否"| B
    C -->|"是"| D["命中计数 count 自增 1"]
    D --> E["以 1 / count 概率将 ans 更新为 i"]
    E --> B
    B --> Z(["扫描结束返回等概率下标 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[398 Random Pick Index.js](./398%20Random%20Pick%20Index.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/random-pick-index/description/
 */

/**
 * @param {number[]} nums
 */
var Solution = function (nums) {
  this.positions = new Map();
  nums.forEach((num, i) => {
    if (!this.positions.has(num)) this.positions.set(num, []);
    this.positions.get(num).push(i);
  });
};

/** 
 * @param {number} target
 * @return {number}
 */
Solution.prototype.pick = function (target) {
  const list = this.positions.get(target);
  return list[Math.floor(Math.random() * list.length)];
};
```

### Go

> 源码：[398 Random Pick Index.go](./398%20Random%20Pick%20Index.go)

```go
// @desc see:https://leetcode.com/problems/random-pick-index/description/

type Solution struct {
	nums []int
}

func Constructor(nums []int) Solution {
	return Solution{nums}
}

func (this *Solution) Pick(target int) int {
	n, ans := 0, 0
	for i, v := range this.nums {
		if v == target {
			n++
			x := 1 + rand.Intn(n)
			if n == x {
				ans = i
			}
		}
	}
	return ans
}

/**
 * Your Solution object will be instantiated and called as such:
 * obj := Constructor(nums);
 * param_1 := obj.Pick(target);
 */
```

### Rust

> 源码：[398 Random Pick Index.rs](./398%20Random%20Pick%20Index.rs)

```rust
// @desc see:https://leetcode.com/problems/random-pick-index/description/

struct Solution {
    nums: Vec<i32>,
    seed: u64,
}

impl Solution {
    fn new(nums: Vec<i32>) -> Self {
        Self {
            nums,
            seed: 0x9e3779b97f4a7c15,
        }
    }

    fn pick(&mut self, target: i32) -> i32 {
        let mut ans = -1;
        let mut count = 0u64;
        let mut x = self.seed;
        for (i, &v) in self.nums.iter().enumerate() {
            if v == target {
                count += 1;
                x ^= x << 13;
                x ^= x >> 7;
                x ^= x << 17;
                if x % count == 0 {
                    ans = i as i32;
                }
            }
        }
        self.seed = x;
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #398](https://leetcode.cn/problems/random-pick-index/description/) · [LeetCode #398](https://leetcode.com/problems/random-pick-index/description/)。
