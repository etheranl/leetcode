# [1748. 唯一元素的和 (Sum of Unique Elements)](https://leetcode.cn/problems/sum-of-unique-elements/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-unique-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-unique-elements/description/) | 源码：[JavaScript](./1748%20Sum%20of%20Unique%20Elements.js) · [Go](./1748%20Sum%20of%20Unique%20Elements.go) · [Rust](./1748%20Sum%20of%20Unique%20Elements.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 。数组中唯一元素是那些只出现 <strong>恰好一次</strong> 的元素。</p>

<p>请你返回 <code>nums</code> 中唯一元素的 <strong>和</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,2,3,2]
<b>输出：</b>4
<b>解释：</b>唯一元素为 [1,3] ，和为 4 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,1,1,1,1]
<b>输出：</b>0
<b>解释：</b>没有唯一元素，和为 0 。
</pre>

<p><strong>示例 3 ：</strong></p>

<pre><b>输入：</b>nums = [1,2,3,4,5]
<b>输出：</b>15
<b>解释：</b>唯一元素为 [1,2,3,4,5] ，和为 15 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 只把恰好出现一次的元素求和。值域与长度均不超过 $100$，计数后筛频次为 $1$ 的键即可。

我们可以用数组或哈希表 `cnt` 统计数组 `nums` 中每个数字出现的次数，然后遍历 `cnt`，对于出现次数为 1 的数字，将其加入答案。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(M)$。其中 $n$ 和 $m$ 分别是数组 $\textit{nums}$ 的长度和 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Sum values that occur exactly once. Both the length and the values are at most $100$, so count frequencies and add keys whose count is $1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化长度为 101 的频次数组 cnt"]
    A --> B["遍历 nums，统计每个元素出现次数 cnt[x]++"]
    B --> C["初始化求和变量 ans = 0"]
    C --> D["遍历 x = 0 到 100，若 cnt[x] == 1 则累加 x"]
    D --> Z(["返回唯一元素总和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1748 Sum of Unique Elements.js](./1748%20Sum%20of%20Unique%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-unique-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function sumOfUnique(nums) {
    const cnt = new Array(101).fill(0);
    for (const x of nums){
        ++cnt[x];
    }
    let ans = 0;
    for(let x = 0; x < 101; ++x){
        if (cnt[x] == 1) {
            ans += x;
        }
    }
    return ans;
}
```

### Go

> 源码：[1748 Sum of Unique Elements.go](./1748%20Sum%20of%20Unique%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-unique-elements/description/

func sumOfUnique(nums []int) (ans int) {
	cnt := [101]int{}
	for _, x := range nums {
		cnt[x]++
	}
	for x := 0; x < 101; x++ {
		if cnt[x] == 1 {
			ans += x
		}
	}
	return
}
```

### Rust

> 源码：[1748 Sum of Unique Elements.rs](./1748%20Sum%20of%20Unique%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-unique-elements/description/

impl Solution {
    pub fn sum_of_unique(nums: Vec<i32>) -> i32 {
        let mut cnt = [0; 101];
        for x in nums {
            cnt[x as usize] += 1;
        }
        let mut ans = 0;
        for x in 1..101 {
            if cnt[x] == 1 {
                ans += x;
            }
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1748](https://leetcode.cn/problems/sum-of-unique-elements/description/) · [LeetCode #1748](https://leetcode.com/problems/sum-of-unique-elements/description/)。
