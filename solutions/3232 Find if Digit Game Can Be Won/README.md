# [3232. 判断是否可以赢得数字游戏 (Find if Digit Game Can Be Won)](https://leetcode.cn/problems/find-if-digit-game-can-be-won/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-if-digit-game-can-be-won/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-if-digit-game-can-be-won/description/) | 源码：[JavaScript](./3232%20Find%20if%20Digit%20Game%20Can%20Be%20Won.js) · [Go](./3232%20Find%20if%20Digit%20Game%20Can%20Be%20Won.go) · [Rust](./3232%20Find%20if%20Digit%20Game%20Can%20Be%20Won.rs)

## 题目描述

<p>给你一个 <strong>正整数 </strong>数组 <code>nums</code>。</p>

<p>Alice 和 Bob 正在玩游戏。在游戏中，Alice 可以从 <code>nums</code> 中选择所有个位数 <strong>或</strong> 所有两位数，剩余的数字归 Bob 所有。如果 Alice 所选数字之和 <strong>严格大于 </strong>Bob 的数字之和，则 Alice 获胜。</p>

<p>如果 Alice 能赢得这场游戏，返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,2,3,4,10]</span></p>

<p><strong>输出：</strong><span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>Alice&nbsp;不管选个位数还是两位数都无法赢得比赛。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,2,3,4,5,14]</span></p>

<p><strong>输出：</strong><span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>Alice&nbsp;选择个位数可以赢得比赛，所选数字之和为 15。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [5,5,5,25]</span></p>

<p><strong>输出：</strong><span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>Alice&nbsp;选择两位数可以赢得比赛，所选数字之和为 25。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 99</code></li>
</ul>

## 解题思路（中文）

### 方法一：求和

> **思考**
>
> Alice 选个位数组或两位数数组，和严格更大则胜。 $n\le 100$，无需搜索走法：双方选择互补，胜负只取决于两组和是否不等。
>
> 分别累加 $<10$ 与 $\ge 10$ 的元素，比较是否不同即可。线性扫描。

根据题目描述，只要个位数之和不等于两位数之和，那么 Alice 一定可以选择一个较大的和来获胜。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Summation

> **Thinking**
>
> Alice picks either all one-digit numbers or all two-digit numbers and wins if that sum is strictly larger. $n\le 100$ needs no search: the two choices are complementary, so she wins iff the two sums differ.
>
> Sum values $<10$ and values $\ge 10$ and compare. One linear scan.

According to the problem description, as long as the sum of the units digits is not equal to the sum of the tens digits, Alice can always choose a larger sum to win.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化个位数和 a = 0，两位数和 b = 0"]
    A --> B["遍历元素 x"]
    B --> C{"x 小于 10?"}
    C -->|"是"| D["a += x"]
    C -->|"否"| E["b += x"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回 a ≠ b 的布尔结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3232 Find if Digit Game Can Be Won.js](./3232%20Find%20if%20Digit%20Game%20Can%20Be%20Won.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-if-digit-game-can-be-won/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function canAliceWin(nums) {
    let [a, b] = [
        0,
        0
    ];
    for (const x of nums){
        if (x < 10) {
            a += x;
        } else {
            b += x;
        }
    }
    return a !== b;
}
```

### Go

> 源码：[3232 Find if Digit Game Can Be Won.go](./3232%20Find%20if%20Digit%20Game%20Can%20Be%20Won.go)

```go
// @desc see:https://leetcode.com/problems/find-if-digit-game-can-be-won/description/

func canAliceWin(nums []int) bool {
	a, b := 0, 0
	for _, x := range nums {
		if x < 10 {
			a += x
		} else {
			b += x
		}
	}
	return a != b
}
```

### Rust

> 源码：[3232 Find if Digit Game Can Be Won.rs](./3232%20Find%20if%20Digit%20Game%20Can%20Be%20Won.rs)

```rust
// @desc see:https://leetcode.com/problems/find-if-digit-game-can-be-won/description/

impl Solution {
    pub fn can_alice_win(nums: Vec<i32>) -> bool {
        let mut diff = 0;

        for num in nums {
            if matches!(num, 0..10) {
                diff += num;
            } else {
                diff -= num;
            }
        }

        diff != 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3232](https://leetcode.cn/problems/find-if-digit-game-can-be-won/description/) · [LeetCode #3232](https://leetcode.com/problems/find-if-digit-game-can-be-won/description/)。
