# [3022. 给定操作次数内使剩余元素的或值最小 (Minimize OR of Remaining Elements Using Operations)](https://leetcode.cn/problems/minimize-or-of-remaining-elements-using-operations/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-or-of-remaining-elements-using-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-or-of-remaining-elements-using-operations/description/) | 源码：[JavaScript](./3022%20Minimize%20OR%20of%20Remaining%20Elements%20Using%20Operations.js) · [Go](./3022%20Minimize%20OR%20of%20Remaining%20Elements%20Using%20Operations.go) · [Rust](./3022%20Minimize%20OR%20of%20Remaining%20Elements%20Using%20Operations.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>一次操作中，你可以选择 <code>nums</code>&nbsp;中满足&nbsp;<code>0 &lt;= i &lt; nums.length - 1</code>&nbsp;的一个下标 <code>i</code>&nbsp;，并将&nbsp;<code>nums[i]</code> 和&nbsp;<code>nums[i + 1]</code>&nbsp;替换为数字&nbsp;<code>nums[i] &amp; nums[i + 1]</code>&nbsp;，其中&nbsp;<code>&amp;</code>&nbsp;表示按位&nbsp;<code>AND</code>&nbsp;操作。</p>

<p>请你返回 <strong>至多</strong>&nbsp;<code>k</code>&nbsp;次操作以内，使 <code>nums</code>&nbsp;中所有剩余元素按位 <code>OR</code>&nbsp;结果的 <strong>最小值</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [3,5,3,2,7], k = 2
<b>输出：</b>3
<b>解释：</b>执行以下操作：
1. 将 nums[0] 和 nums[1] 替换为 (nums[0] &amp; nums[1]) ，得到 nums 为 [1,3,2,7] 。
2. 将 nums[2] 和 nums[3] 替换为 (nums[2] &amp; nums[3]) ，得到 nums 为 [1,3,2] 。
最终数组的按位或值为 3 。
3 是 k 次操作以内，可以得到的剩余元素的最小按位或值。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [7,3,15,14,2,8], k = 4
<b>输出：</b>2
<b>解释：</b>执行以下操作：
1. 将 nums[0] 和 nums[1] 替换为 (nums[0] &amp; nums[1]) ，得到 nums 为 [3,15,14,2,8] 。
2. 将 nums[0] 和 nums[1] 替换为 (nums[0] &amp; nums[1]) ，得到 nums 为 [3,14,2,8] 。
3. 将 nums[0] 和 nums[1] 替换为 (nums[0] &amp; nums[1]) ，得到 nums 为 [2,2,8] 。
4. 将 nums[1] 和 nums[2] 替换为 (nums[1] &amp; nums[2]) ，得到 nums 为 [2,0] 。
最终数组的按位或值为 2 。
2 是 k 次操作以内，可以得到的剩余元素的最小按位或值。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [10,7,10,3,9,14,9,4], k = 1
<b>输出：</b>15
<b>解释：</b>不执行任何操作，nums 的按位或值为 15 。
15 是 k 次操作以内，可以得到的剩余元素的最小按位或值。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt; 2<sup>30</sup></code></li>
	<li><code>0 &lt;= k &lt; nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次把相邻两项换成它们的按位与，最多 $k$ 次， $n \le 10^5$。最终序列的 OR 希望尽量小。
>
> OR 的高位比低位更值钱，应从高到低尝试关掉每一位。关掉某位，意味着可以用至多 $k$ 次与运算，把所有「该位为 $1$」的段合并掉。
>
> 对每一位构造探测掩码，扫描数组统计必须额外消耗的合并次数；若不超过 $k$ 则该位可以关掉，否则记入答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> An operation replaces two adjacent values by their bitwise AND, at most $k$ times, with $n \le 10^5$. We want the OR of what remains to be as small as possible.
>
> High OR bits cost more than low ones, so we try to turn bits off from high to low. Turning a bit off means the $1$-segments of that bit can be merged away with at most $k$ ANDs.
>
> For each bit we build a probe mask and count extra merges. If the count is at most $k$ the bit can be cleared; otherwise it stays in the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["初始化已清零掩码 mask = 0, ans = 0"]
    A --> B["从高位到低位枚举比特 i, 令 test = mask 按位或 位 i"]
    B --> C["扫描数组累计段与值 val, 未清零则合并次数 cnt 加 1"]
    C --> D{"cnt ≤ k?"}
    D -->|"是"| E["该位可消去: 更新 mask = test"]
    D -->|"否"| F["该位无法消去: ans 加上位 i"]
    E --> G{"还有更低位?"}
    F --> G
    G -->|"是"| B
    G -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3022 Minimize OR of Remaining Elements Using Operations.js](./3022%20Minimize%20OR%20of%20Remaining%20Elements%20Using%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-or-of-remaining-elements-using-operations/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOrAfterOperations = function(nums, k) {
  let mask = 0;
  let ans = 0;
  for (let i = 29; i >= 0; i--) {
    const bit = 1 << i;
    const test = mask | bit;
    let cnt = 0;
    let val = 0;
    for (let j = 0; j < nums.length; j++) {
      val = val === 0 ? test & nums[j] : val & nums[j];
      if (val !== 0) cnt++;
    }
    if (cnt > k) {
      ans |= bit;
    } else {
      mask |= bit;
    }
  }
  return ans;
};
```

### Go

> 源码：[3022 Minimize OR of Remaining Elements Using Operations.go](./3022%20Minimize%20OR%20of%20Remaining%20Elements%20Using%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/minimize-or-of-remaining-elements-using-operations/description/

func minOrAfterOperations(nums []int, k int) int {
    ans := 0
    rans := 0
    for i := 29; i >= 0; i-- {
        test := ans + (1 << i)
        cnt := 0
        val := 0
        for _, num := range nums {
            if val == 0 {
                val = test & num
            } else {
                val &= test & num
            }
            if val != 0 {
                cnt++
            }
        }
        if cnt > k {
            rans += (1 << i)
        } else {
            ans += (1 << i)
        }
    }
    return rans
}
```

### Rust

> 源码：[3022 Minimize OR of Remaining Elements Using Operations.rs](./3022%20Minimize%20OR%20of%20Remaining%20Elements%20Using%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-or-of-remaining-elements-using-operations/description/

impl Solution {
    pub fn min_or_after_operations(nums: Vec<i32>, k: i32) -> i32 {
        let mut ans = 0i32;
        let mut rans = 0i32;
        for i in (0..=29).rev() {
            let test = ans | (1 << i);
            let mut cnt = 0;
            let mut val = 0;
            for &num in &nums {
                if val == 0 {
                    val = test & num;
                } else {
                    val &= test & num;
                }
                if val != 0 {
                    cnt += 1;
                }
            }
            if cnt > k {
                rans |= 1 << i;
            } else {
                ans |= 1 << i;
            }
        }
        rans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3022](https://leetcode.cn/problems/minimize-or-of-remaining-elements-using-operations/description/) · [LeetCode #3022](https://leetcode.com/problems/minimize-or-of-remaining-elements-using-operations/description/)。
