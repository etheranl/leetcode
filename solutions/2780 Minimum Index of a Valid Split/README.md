# [2780. 合法分割的最小下标 (Minimum Index of a Valid Split)](https://leetcode.cn/problems/minimum-index-of-a-valid-split/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-index-of-a-valid-split/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-index-of-a-valid-split/description/) | 源码：[JavaScript](./2780%20Minimum%20Index%20of%20a%20Valid%20Split.js) · [Go](./2780%20Minimum%20Index%20of%20a%20Valid%20Split.go) · [Rust](./2780%20Minimum%20Index%20of%20a%20Valid%20Split.rs)

## 题目描述

<p>如果在长度为 <code>m</code>&nbsp;的整数数组 <code>arr</code>&nbsp;中 <strong>超过一半</strong> 的元素值为&nbsp;<code>x</code>，那么我们称 <code>x</code>&nbsp;是 <strong>支配元素</strong>&nbsp;。</p>

<p>给你一个下标从 <strong>0</strong>&nbsp;开始长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;，数据保证它含有一个 <strong>支配</strong> 元素。</p>

<p>你需要在下标 <code>i</code>&nbsp;处将&nbsp;<code>nums</code>&nbsp;分割成两个数组&nbsp;<code>nums[0, ..., i]</code> 和&nbsp;<code>nums[i + 1, ..., n - 1]</code>&nbsp;，如果一个分割满足以下条件，我们称它是&nbsp;<strong>合法</strong>&nbsp;的：</p>

<ul>
	<li><code>0 &lt;= i &lt; n - 1</code></li>
	<li><code>nums[0, ..., i]</code>&nbsp;和&nbsp;<code>nums[i + 1, ..., n - 1]</code>&nbsp;的支配元素相同。</li>
</ul>

<p>这里，&nbsp;<code>nums[i, ..., j]</code>&nbsp;表示 <code>nums</code>&nbsp;的一个子数组，它开始于下标&nbsp;<code>i</code>&nbsp;，结束于下标&nbsp;<code>j</code>&nbsp;，两个端点都包含在子数组内。特别地，如果&nbsp;<code>j &lt; i</code>&nbsp;，那么&nbsp;<code>nums[i, ..., j]</code>&nbsp;表示一个空数组。</p>

<p>请你返回一个 <strong>合法分割</strong>&nbsp;的 <strong>最小</strong>&nbsp;下标。如果合法分割不存在，返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,2,2]
<b>输出：</b>2
<b>解释：</b>我们将数组在下标 2 处分割，得到 [1,2,2] 和 [2] 。
数组 [1,2,2] 中，元素 2 是支配元素，因为它在数组中出现了 2 次，且 2 * 2 &gt; 3 。
数组 [2] 中，元素 2 是支配元素，因为它在数组中出现了 1 次，且 1 * 2 &gt; 1 。
两个数组 [1,2,2] 和 [2] 都有与 nums 一样的支配元素，所以这是一个合法分割。
下标 2 是合法分割中的最小下标。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [2,1,3,1,1,1,7,1,2,1]
<b>输出：</b>4
<b>解释：</b>我们将数组在下标 4 处分割，得到 [2,1,3,1,1] 和 [1,7,1,2,1] 。
数组 [2,1,3,1,1] 中，元素 1 是支配元素，因为它在数组中出现了 3 次，且 3 * 2 &gt; 5 。
数组 [1,7,1,2,1] 中，元素 1 是支配元素，因为它在数组中出现了 3 次，且 3 * 2 &gt; 5 。
两个数组 [2,1,3,1,1] 和 [1,7,1,2,1] 都有与 nums 一样的支配元素，所以这是一个合法分割。
下标 4 是所有合法分割中的最小下标。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [3,3,3,3,7,2,2]
<b>输出：</b>-1
<b>解释：</b>没有合法分割。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>nums</code>&nbsp;有且只有一个支配元素。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 合法分割要求左右两段的支配元素相同。支配元素是出现次数严格过半者，整个数组的支配元素若存在则唯一，分割后也必须是它。
>
> 先用计数找出全局众数 $x$ 及其频次，再扫前缀累计 $x$ 的次数，当左右两段都严格过半时返回当前下标。

我们用哈希表统计每个元素出现的次数，然后找出出现次数最多的元素 $x$，即为支配元素。要使得分割后的两个数组中都有支配元素，且支配元素相同，那么支配元素一定是 $x$。

接下来，我们只需要遍历数组 $\textit{nums}$，累加前缀中 $x$ 的出现次数 $\textit{cur}$，并判断 $x$ 在后缀中出现的次数是否满足要求即可。如果满足要求，那么当前下标 $i$ 就是一个可行的分割下标，我们只需要选择所有可行分割下标中最小的那个即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A valid split needs the same dominant element on both sides. The dominant value occurs strictly more than half the time and, if it exists, is unique for the whole array, so both sides must use that same value.
>
> Count to obtain the global mode $x$ and its frequency, then scan a prefix count of $x$ and return the first index where both sides are strictly majority $x$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["用哈希表统计频次，找出全局众数 x 及其总数 cnt"]
    A --> B["遍历下标 i，累加前缀中 x 的出现次数 cur"]
    B --> C{"2 × cur 大于 i 且 2 × (cnt - cur) 大于 n - i?"}
    C -->|"是"| Z1(["返回当前分割下标 i - 1"])
    C -->|"否"| D{"是否遍历完数组?"}
    D -->|"否"| B
    D -->|"是"| Z2(["无合法分割，返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2780 Minimum Index of a Valid Split.js](./2780%20Minimum%20Index%20of%20a%20Valid%20Split.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-index-of-a-valid-split/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumIndex(nums) {
    let [x, cnt] = [
        0,
        0
    ];
    const freq = new Map();
    for (const v of nums){
        freq.set(v, (freq.get(v) ?? 0) + 1);
        if (freq.get(v) > cnt) {
            [x, cnt] = [
                v,
                freq.get(v)
            ];
        }
    }
    let cur = 0;
    for(let i = 1; i <= nums.length; ++i){
        if (nums[i - 1] === x) {
            ++cur;
            if (cur * 2 > i && (cnt - cur) * 2 > nums.length - i) {
                return i - 1;
            }
        }
    }
    return -1;
}
```

### Go

> 源码：[2780 Minimum Index of a Valid Split.go](./2780%20Minimum%20Index%20of%20a%20Valid%20Split.go)

```go
// @desc see:https://leetcode.com/problems/minimum-index-of-a-valid-split/description/

func minimumIndex(nums []int) int {
	x, cnt := 0, 0
	freq := map[int]int{}
	for _, v := range nums {
		freq[v]++
		if freq[v] > cnt {
			x, cnt = v, freq[v]
		}
	}
	cur := 0
	for i, v := range nums {
		i++
		if v == x {
			cur++
			if cur*2 > i && (cnt-cur)*2 > len(nums)-i {
				return i - 1
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[2780 Minimum Index of a Valid Split.rs](./2780%20Minimum%20Index%20of%20a%20Valid%20Split.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-index-of-a-valid-split/description/

impl Solution {
    pub fn minimum_index(nums: Vec<i32>) -> i32 {
        let mut candidate = 0;
        let mut count = 0;

        for &num in &nums {
            if count == 0 {
                candidate = num;
                count = 1;
            } else if num == candidate {
                count += 1;
            } else {
                count -= 1;
            }
        }

        let total_count = nums.iter().filter(|&&num| num == candidate).count();

        if total_count * 2 < nums.len() + 2 {
            -1
        } else {
            let mut result = 0;

            count = 0;

            for num in nums {
                if num == candidate {
                    count += 1;

                    if count * 2 > result + 1 {
                        break;
                    }
                }

                result += 1;
            }

            result
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2780](https://leetcode.cn/problems/minimum-index-of-a-valid-split/description/) · [LeetCode #2780](https://leetcode.com/problems/minimum-index-of-a-valid-split/description/)。
