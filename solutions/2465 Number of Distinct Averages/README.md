# [2465. 不同的平均值数目 (Number of Distinct Averages)](https://leetcode.cn/problems/number-of-distinct-averages/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-distinct-averages/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-distinct-averages/description/) | 源码：[JavaScript](./2465%20Number%20of%20Distinct%20Averages.js) · [Go](./2465%20Number%20of%20Distinct%20Averages.go) · [Rust](./2465%20Number%20of%20Distinct%20Averages.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始长度为 <strong>偶数</strong>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>只要&nbsp;<code>nums</code> <strong>不是</strong>&nbsp;空数组，你就重复执行以下步骤：</p>

<ul>
	<li>找到&nbsp;<code>nums</code>&nbsp;中的最小值，并删除它。</li>
	<li>找到&nbsp;<code>nums</code>&nbsp;中的最大值，并删除它。</li>
	<li>计算删除两数的平均值。</li>
</ul>

<p>两数 <code>a</code>&nbsp;和 <code>b</code>&nbsp;的 <strong>平均值</strong>&nbsp;为&nbsp;<code>(a + b) / 2</code>&nbsp;。</p>

<ul>
	<li>比方说，<code>2</code>&nbsp;和&nbsp;<code>3</code>&nbsp;的平均值是&nbsp;<code>(2 + 3) / 2 = 2.5</code>&nbsp;。</li>
</ul>

<p>返回上述过程能得到的 <strong>不同</strong>&nbsp;平均值的数目。</p>

<p><strong>注意</strong>&nbsp;，如果最小值或者最大值有重复元素，可以删除任意一个。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [4,1,4,0,3,5]
<b>输出：</b>2
<strong>解释：</strong>
1. 删除 0 和 5 ，平均值是 (0 + 5) / 2 = 2.5 ，现在 nums = [4,1,4,3] 。
2. 删除 1 和 4 ，平均值是 (1 + 4) / 2 = 2.5 ，现在 nums = [4,3] 。
3. 删除 3 和 4 ，平均值是 (3 + 4) / 2 = 3.5 。
2.5 ，2.5 和 3.5 之中总共有 2 个不同的数，我们返回 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,100]
<b>输出：</b>1
<strong>解释：</strong>
删除 1 和 100 后只有一个平均值，所以我们返回 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>nums.length</code>&nbsp;是偶数。</li>
	<li><code>0 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 每次取当前最小与最大，平均值种类数即不同的 $(\textit{min}+\textit{max})$ 个数（差 $2$ 倍只是常数）。 $n \le 100$，排序后首尾配对，用集合去重。

题目中要求每次找到数组 $\textit{nums}$ 中的最小值和最大值，然后删除它们，再计算删除两数的平均值。因此，我们可以先对数组 $\textit{nums}$ 进行排序，然后每次取数组的首尾元素，计算它们的和，用哈希表或数组 $\textit{cnt}$ 记录每个和出现的次数，最后统计不同的和的个数即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Each step pairs the current min and max; distinct averages are distinct sums (the factor $1/2$ does not matter). With $n\le 100$, sort and pair ends into a set.

The problem requires us to find the minimum and maximum values in the array $\textit{nums}$ each time, delete them, and then calculate the average of the two deleted numbers. Therefore, we can first sort the array $\textit{nums}$, then take the first and last elements of the array each time, calculate their sum, use a hash table or array $\textit{cnt}$ to record the number of times each sum appears, and finally count the number of different sums.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入偶数长度数组 nums"]) --> A["对 nums 升序排序"]
    A --> B["初始化空集合 Set 与首尾双指针"]
    B --> C["计算首尾元素之和 nums[i] + nums[n-1-i]"]
    C --> D["将两数之和插入集合 Set 去重"]
    D -->|"指针未相遇"| C
    D -->|"遍历结束"| Z(["返回集合 Set 的大小"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2465 Number of Distinct Averages.js](./2465%20Number%20of%20Distinct%20Averages.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-distinct-averages/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function distinctAverages(nums) {
    nums.sort((a, b)=>a - b);
    const s = new Set();
    const n = nums.length;
    for(let i = 0; i < n >> 1; ++i){
        s.add(nums[i] + nums[n - i - 1]);
    }
    return s.size;
}
```

### Go

> 源码：[2465 Number of Distinct Averages.go](./2465%20Number%20of%20Distinct%20Averages.go)

```go
// @desc see:https://leetcode.com/problems/number-of-distinct-averages/description/

func distinctAverages(nums []int) (ans int) {
	sort.Ints(nums)
	n := len(nums)
	s := map[int]struct{}{}
	for i := 0; i < n>>1; i++ {
		s[nums[i]+nums[n-i-1]] = struct{}{}
	}
	return len(s)
}
```

### Rust

> 源码：[2465 Number of Distinct Averages.rs](./2465%20Number%20of%20Distinct%20Averages.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-distinct-averages/description/

impl Solution {
    pub fn distinct_averages(nums: Vec<i32>) -> i32 {
        let mut nums = nums;
        nums.sort();
        let n = nums.len();
        let mut cnt = vec![0; 201];
        let mut ans = 0;

        for i in 0..n >> 1 {
            let x = (nums[i] + nums[n - i - 1]) as usize;
            cnt[x] += 1;

            if cnt[x] == 1 {
                ans += 1;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2465](https://leetcode.cn/problems/number-of-distinct-averages/description/) · [LeetCode #2465](https://leetcode.com/problems/number-of-distinct-averages/description/)。
