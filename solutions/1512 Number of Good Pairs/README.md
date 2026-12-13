# [1512. 好数对的数目 (Number of Good Pairs)](https://leetcode.cn/problems/number-of-good-pairs/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-good-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-good-pairs/description/) | 源码：[JavaScript](./1512%20Number%20of%20Good%20Pairs.js) · [Go](./1512%20Number%20of%20Good%20Pairs.go) · [Rust](./1512%20Number%20of%20Good%20Pairs.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 。</p>

<p>如果一组数字 <code>(i,j)</code> 满足 <code>nums[i]</code> == <code>nums[j]</code> 且 <code>i</code> &lt; <code>j</code> ，就可以认为这是一组 <strong>好数对</strong> 。</p>

<p>返回好数对的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3,1,1,3]
<strong>输出：</strong>4
<strong>解释：</strong>有 4 组好数对，分别是 (0,3), (0,4), (3,4), (2,5) ，下标从 0 开始
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,1,1,1]
<strong>输出：</strong>6
<strong>解释：</strong>数组中的每组数字都是好数对</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 统计满足 $i<j$ 且 $\textit{nums}[i]=\textit{nums}[j]$ 的下标对。双重循环在 $n\le 100$ 时可通过，但每次都回头扫描相同值。
>
> 对当前 $x$ 而言，它能与此前出现的每一个 $x$ 各组成一对。用计数器记录已扫过的频次，遇到 $x$ 时先把已有次数加入答案再自增，一次遍历即可。

遍历数组，对于每个元素 $x$，计算 $x$ 之前有多少个元素与其相等，即为 $x$ 与之前元素组成的好数对的数目。遍历完数组后，即可得到答案。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 为数组长度，而 $C$ 为数组中元素的取值范围。本题中 $C = 101$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Count index pairs with $i<j$ and $\textit{nums}[i]=\textit{nums}[j]$. A double loop would pass for $n\le 100$, but it rescans earlier equals on every step.
>
> The current $x$ forms one pair with each previous $x$. A frequency map of values already seen lets us add that count and then increment, so one pass suffices.

Traverse the array, and for each element $x$, count how many elements before it are equal to $x$. This count represents the number of good pairs formed by $x$ and the previous elements. After traversing the entire array, we obtain the answer.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the array, and $C$ is the range of values in the array. In this problem, $C = 101$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 数组"]) --> A["初始化计数数组 cnt 全为 0，ans = 0"]
    A --> B["遍历元素 x"]
    B --> C["将已有频次 cnt[x] 累加进 ans"]
    C --> D["频次自增 cnt[x]++"]
    D --> B
    B --> Z(["遍历结束返回好数对总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1512 Number of Good Pairs.js](./1512%20Number%20of%20Good%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-good-pairs/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var numIdenticalPairs = function (nums) {
    const cnt = Array(101).fill(0);
    let ans = 0;
    for (const x of nums) {
        ans += cnt[x]++;
    }
    return ans;
};
```

### Go

> 源码：[1512 Number of Good Pairs.go](./1512%20Number%20of%20Good%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/number-of-good-pairs/description/

func numIdenticalPairs(nums []int) (ans int) {
	cnt := [101]int{}
	for _, x := range nums {
		ans += cnt[x]
		cnt[x]++
	}
	return
}
```

### Rust

> 源码：[1512 Number of Good Pairs.rs](./1512%20Number%20of%20Good%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-good-pairs/description/

impl Solution {
    pub fn num_identical_pairs(nums: Vec<i32>) -> i32 {
        let mut ans = 0;
        let mut cnt = [0; 101];
        for &x in nums.iter() {
            ans += cnt[x as usize];
            cnt[x as usize] += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1512](https://leetcode.cn/problems/number-of-good-pairs/description/) · [LeetCode #1512](https://leetcode.com/problems/number-of-good-pairs/description/)。
