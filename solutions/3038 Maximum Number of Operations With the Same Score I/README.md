# [3038. 相同分数的最大操作数目 I (Maximum Number of Operations With the Same Score I)](https://leetcode.cn/problems/maximum-number-of-operations-with-the-same-score-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-operations-with-the-same-score-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-i/description/) | 源码：[JavaScript](./3038%20Maximum%20Number%20of%20Operations%20With%20the%20Same%20Score%20I.js) · [Go](./3038%20Maximum%20Number%20of%20Operations%20With%20the%20Same%20Score%20I.go) · [Rust](./3038%20Maximum%20Number%20of%20Operations%20With%20the%20Same%20Score%20I.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;，如果&nbsp;<code>nums</code>&nbsp;<strong>至少</strong>&nbsp;包含&nbsp;<code>2</code>&nbsp;个元素，你可以执行以下操作：</p>

<ul>
	<li>选择 <code>nums</code>&nbsp;中的前两个元素并将它们删除。</li>
</ul>

<p>一次操作的 <strong>分数</strong>&nbsp;是被删除元素的和。</p>

<p>在确保<strong>&nbsp;所有操作分数相同</strong>&nbsp;的前提下，请你求出 <strong>最多</strong>&nbsp;能进行多少次操作。</p>

<p>请你返回按照上述要求 <strong>最多</strong>&nbsp;可以进行的操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [3,2,1,4,5]
<b>输出：</b>2
<b>解释：</b>我们执行以下操作：
- 删除前两个元素，分数为 3 + 2 = 5 ，nums = [1,4,5] 。
- 删除前两个元素，分数为 1 + 4 = 5 ，nums = [5] 。
由于只剩下 1 个元素，我们无法继续进行任何操作。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [3,2,6,1,4]
<b>输出：1</b>
<b>解释：</b>我们执行以下操作：
- 删除前两个元素，分数为 3 + 2 = 5 ，nums = [6,1,4] 。
由于下一次操作的分数与前一次不相等，我们无法继续进行任何操作。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 每次只能取最前面两个数，分数必须与第一次相同。 $n \le 100$，按规则模拟即可。
>
> 第一次的和 $s$ 固定了后续每一次操作。一旦不足两个元素或和不为 $s$ 就停止。
>
> 按下标步长 $2$ 扫描并计数。

我们先计算前两个元素的和，记为 $s$，然后遍历数组，每次操作取两个元素，如果和不等于 $s$，则停止遍历。最后返回操作次数即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> Each operation takes the first two remaining numbers and must keep the first score. $n \le 100$, so we simulate the rule.
>
> The first sum $s$ locks every later operation. We stop when fewer than two elements remain or the sum is not $s$.
>
> A scan with step $2$ counts the operations.

First, we calculate the sum of the first two elements, denoted as $s$. Then we traverse the array, taking two elements at a time. If their sum is not equal to $s$, we stop the traversal. Finally, we return the number of operations performed.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["计算目标分数 s = nums[0] + nums[1], ans = 0"]
    A --> B["初始化下标 i = 0"]
    B --> C{"i + 1 小于 n 且 nums[i] + nums[i+1] = s?"}
    C -->|"是"| D["ans 加 1, i 加上 2"]
    D --> C
    C -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3038 Maximum Number of Operations With the Same Score I.js](./3038%20Maximum%20Number%20of%20Operations%20With%20the%20Same%20Score%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxOperations(nums) {
    const s = nums[0] + nums[1];
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i + 1 < n && nums[i] + nums[i + 1] === s; i += 2){
        ++ans;
    }
    return ans;
}
```

### Go

> 源码：[3038 Maximum Number of Operations With the Same Score I.go](./3038%20Maximum%20Number%20of%20Operations%20With%20the%20Same%20Score%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-i/description/

func maxOperations(nums []int) (ans int) {
	s, n := nums[0]+nums[1], len(nums)
	for i := 0; i+1 < n && nums[i]+nums[i+1] == s; i += 2 {
		ans++
	}
	return
}
```

### Rust

> 源码：[3038 Maximum Number of Operations With the Same Score I.rs](./3038%20Maximum%20Number%20of%20Operations%20With%20the%20Same%20Score%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-i/description/

impl Solution {
    pub fn max_operations(nums: Vec<i32>) -> i32 {
        let mut iter = nums.as_chunks::<2>().0.iter().map(|&[x, y]| x + y);
        let first = iter.next().unwrap();

        (iter.take_while(|&sum| sum == first).count() + 1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3038](https://leetcode.cn/problems/maximum-number-of-operations-with-the-same-score-i/description/) · [LeetCode #3038](https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-i/description/)。
