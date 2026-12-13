# [1224. 最大相等频率 (Maximum Equal Frequency)](https://leetcode.cn/problems/maximum-equal-frequency/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-equal-frequency/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-equal-frequency/description/) | 源码：[JavaScript](./1224%20Maximum%20Equal%20Frequency.js) · [Go](./1224%20Maximum%20Equal%20Frequency.go) · [Rust](./1224%20Maximum%20Equal%20Frequency.rs)

## 题目描述

<p>给你一个正整数数组&nbsp;<code>nums</code>，请你帮忙从该数组中找出能满足下面要求的 <strong>最长</strong> 前缀，并返回该前缀的长度：</p>

<ul>
	<li>从前缀中 <strong>恰好删除一个</strong> 元素后，剩下每个数字的出现次数都相同。</li>
</ul>

<p>如果删除这个元素后没有剩余元素存在，仍可认为每个数字都具有相同的出现次数（也就是 0 次）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,1,1,5,3,3,5]
<strong>输出：</strong>7
<strong>解释：</strong>对于长度为 7 的子数组 [2,2,1,1,5,3,3]，如果我们从中删去 nums[4] = 5，就可以得到 [2,2,1,1,3,3]，里面每个数字都出现了两次。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1,2,2,2,3,3,3,4,4,4,5]
<strong>输出：</strong>13
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数组或哈希表

> **思考**
>
> 需找最长前缀，删除恰好一个元素后其余值的出现次数全部相同。 $n \le 10^5$，不能对每个前缀重新统计。
>
> 维护值的频次 $\textit{cnt}$ 与「频次的频次」 $\textit{ccnt}$，以及当前最大频次 $mx$。前缀合法当且仅当：全是 $1$；或次数只有 $mx$ 与 $mx-1$ 且恰有一个值达到 $mx$；或除一个只出现一次的值外全是 $mx$。
>
> 从左到右更新两个计数器，每步用 $\textit{ccnt}$ 与 $mx$ 在 $O(1)$ 内检验三种形态，记录满足条件的最大下标。

我们用 $\textit{cnt}$ 记录 $\textit{nums}$ 中每个元素 $v$ 出现的次数，而 $\textit{ccnt}$ 记录每个次数出现的次数，元素出现的最大次数用 $mx$ 表示。

遍历 $\textit{nums}$：

- 若最大次数 $mx=1$，说明当前前缀中每个数字均出现 $1$ 次，删除任意一个后，都满足剩余数字次数相同；
- 若所有数字出现的次数均为 $mx$ 和 $mx-1$，并且只有一个数字的出现次数为 $mx$，那么我们删除出现 $mx$ 次数的一个数字，剩余数字次数均为 $mx-1$，满足条件；
- 若除了一个数字，其它所有数字出现次数均为 $mx$ 次，那么我们删除出现一次的数字，剩余数字次数均为 $mx$，满足条件。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 表示 $\textit{nums}$ 数组的长度。

## Solution Explanation (English)

### Solution 1: Array or Hash Table

> **Thinking**
>
> We need the longest prefix from which deleting one element equalizes remaining frequencies. $n \le 10^5$, so we cannot recount every prefix.
>
> Keep value frequencies $\textit{cnt}$, the frequency-of-frequencies $\textit{ccnt}$, and the maximum frequency $mx$. A prefix works iff all frequencies are $1$; or they are only $mx$ and $mx-1$ with a unique value at $mx$; or all are $mx$ except one singleton.
>
> We update both maps left to right and test the three shapes in $O(1)$ from $\textit{ccnt}$ and $mx$, recording the largest valid index.

We use $\textit{cnt}$ to record the number of times each element $v$ appears in $\textit{nums}$, and $\textit{ccnt}$ to record the number of times each count appears. The maximum number of times an element appears is represented by $mx$.

While traversing $\textit{nums}$:

- If the maximum count $mx=1$, it means that each number in the current prefix appears $1$ time. If we delete any one of them, the remaining numbers will all have the same count.
- If all numbers appear $mx$ and $mx-1$ times, and only one number appears $mx$ times, then we can delete one occurrence of the number that appears $mx$ times. The remaining numbers will all have a count of $mx-1$, which meets the condition.
- If, except for one number, all other numbers appear $mx$ times, then we can delete the number that appears once. The remaining numbers will all have a count of $mx$, which meets the condition.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the $\textit{nums}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化值频次 cnt、频次之频次 ccnt 与 mx"]
    A --> B["从左到右扫描 nums[i] 更新 cnt 与 ccnt"]
    B --> C["同步更新当前最大频次 mx"]
    C --> D{"满足全 1、单峰值 mx 或单孤立 1?"}
    D -->|"是"| E["更新最大前缀长度 ans = i + 1"]
    D -->|"否"| F{"仍有未扫描元素?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["返回最长合法前缀长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1224 Maximum Equal Frequency.js](./1224%20Maximum%20Equal%20Frequency.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-equal-frequency/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxEqualFreq(nums) {
    const n = nums.length;
    const map = new Map();
    for (const num of nums){
        map.set(num, (map.get(num) ?? 0) + 1);
    }
    for(let i = n - 1; i > 0; i--){
        for (const k of map.keys()){
            map.set(k, map.get(k) - 1);
            let num = 0;
            for (const v of map.values()){
                if (v !== 0) {
                    num = v;
                    break;
                }
            }
            let isOk = true;
            let sum = 1;
            for (const v of map.values()){
                if (v !== 0 && v !== num) {
                    isOk = false;
                    break;
                }
                sum += v;
            }
            if (isOk) {
                return sum;
            }
            map.set(k, map.get(k) + 1);
        }
        map.set(nums[i], map.get(nums[i]) - 1);
    }
    return 1;
}
```

### Go

> 源码：[1224 Maximum Equal Frequency.go](./1224%20Maximum%20Equal%20Frequency.go)

```go
// @desc see:https://leetcode.com/problems/maximum-equal-frequency/description/

func maxEqualFreq(nums []int) int {
	cnt := map[int]int{}
	ccnt := map[int]int{}
	ans, mx := 0, 0
	for i, v := range nums {
		i++
		if cnt[v] > 0 {
			ccnt[cnt[v]]--
		}
		cnt[v]++
		mx = max(mx, cnt[v])
		ccnt[cnt[v]]++
		if mx == 1 {
			ans = i
		} else if ccnt[mx]*mx+ccnt[mx-1]*(mx-1) == i && ccnt[mx] == 1 {
			ans = i
		} else if ccnt[mx]*mx+1 == i && ccnt[1] == 1 {
			ans = i
		}
	}
	return ans
}
```

### Rust

> 源码：[1224 Maximum Equal Frequency.rs](./1224%20Maximum%20Equal%20Frequency.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-equal-frequency/description/

use std::collections::HashMap;

impl Solution {
    fn add_and_get(lhs: &mut u32, rhs: u32) -> u32 {
        *lhs = u32::wrapping_add(*lhs, rhs);

        *lhs
    }

    pub fn max_equal_freq(nums: Vec<i32>) -> i32 {
        let mut counts = HashMap::<_, u32>::new();
        let mut count_counts = vec![0_u32; nums.len() + 1];
        let mut count_count_count = 0;
        let mut result = 0;

        for (candidate, num) in (1..).zip(nums) {
            if count_count_count < 2 {
                result = candidate;
            }

            let count = *counts.entry(num).and_modify(|count| *count += 1).or_insert(1) as usize;

            if Self::add_and_get(&mut count_counts[count - 1], u32::MAX) == 0 {
                count_count_count -= 1;
            }

            if Self::add_and_get(&mut count_counts[count], 1) == 1 {
                count_count_count += 1;
            }

            if count_count_count == 2 && (count_counts[1] == 1 || count_counts.get(count + 1).copied() == Some(1)) {
                result = candidate;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1224](https://leetcode.cn/problems/maximum-equal-frequency/description/) · [LeetCode #1224](https://leetcode.com/problems/maximum-equal-frequency/description/)。
