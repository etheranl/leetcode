# [2190. 数组中紧跟 key 之后出现最频繁的数字 (Most Frequent Number Following Key In an Array)](https://leetcode.cn/problems/most-frequent-number-following-key-in-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/most-frequent-number-following-key-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/most-frequent-number-following-key-in-an-array/description/) | 源码：[JavaScript](./2190%20Most%20Frequent%20Number%20Following%20Key%20In%20an%20Array.js) · [Go](./2190%20Most%20Frequent%20Number%20Following%20Key%20In%20an%20Array.go) · [Rust](./2190%20Most%20Frequent%20Number%20Following%20Key%20In%20an%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;，同时给你一个整数&nbsp;<code>key</code>&nbsp;，它在&nbsp;<code>nums</code>&nbsp;出现过。</p>

<p><strong>统计&nbsp;</strong>在 <code>nums</code>&nbsp;数组中紧跟着 <code>key</code>&nbsp;后面出现的不同整数&nbsp;<code>target</code>&nbsp;的出现次数。换言之，<code>target</code>&nbsp;的出现次数为满足以下条件的 <code>i</code>&nbsp;的数目：</p>

<ul>
	<li><code>0 &lt;= i &lt;= n - 2</code></li>
	<li><code>nums[i] == key</code>&nbsp;且</li>
	<li><code>nums[i + 1] == target</code>&nbsp;。</li>
</ul>

<p>请你返回出现 <strong>最多</strong>&nbsp;次数的<em>&nbsp;</em><code>target</code>&nbsp;。测试数据保证出现次数最多的 <code>target</code>&nbsp;是唯一的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,100,200,1,100], key = 1
<b>输出：</b>100
<b>解释：</b>对于 target = 100 ，在下标 1 和 4 处出现过 2 次，且都紧跟着 key 。
没有其他整数在 key 后面紧跟着出现，所以我们返回 100 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [2,2,2,2,3], key = 2
<b>输出：</b>2
<b>解释：</b>对于 target = 2 ，在下标 1 ，2 和 3 处出现过 3 次，且都紧跟着 key 。
对于 target = 3 ，在下标 4 出出现过 1 次，且紧跟着 key 。
target = 2 是紧跟着 key 之后出现次数最多的数字，所以我们返回 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
	<li>测试数据保证答案是唯一的。</li>
</ul>

## 解题思路（中文）

### 方法一：遍历计数

> **思考**
>
> 统计每个紧跟在 $\textit{key}$ 之后的值出现次数，返回最频繁者（保证唯一）。一次扫描相邻对即可。
>
> 对 $\textit{nums}$ 的相邻对，若左元等于 $\textit{key}$ 则给右元计数，并维护当前最大值对应的答案。
>
> 哈希表大小不超过值域。

我们用一个哈希表或数组 $\textit{cnt}$ 记录每个 $\textit{target}$ 出现的次数，用一个变量 $mx$ 维护 $\textit{target}$ 出现的最大次数，初始时 $mx = 0$。

遍历数组 $\textit{nums}$，如果 $\textit{nums}[i] = \textit{key}$，则 $\textit{nums}[i + 1]$ 出现的次数 $\textit{cnt}[\textit{nums}[i + 1]]$ 加一，如果此时 $mx \lt \textit{cnt}[\textit{nums}[i + 1]]$，则更新 $mx = \textit{cnt}[\textit{nums}[i + 1]]$，并更新答案 $\textit{ans} = \textit{nums}[i + 1]$。

遍历结束后，返回答案 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(M)$。其中 $n$ 和 $M$ 分别为数组 $\textit{nums}$ 的长度和数组 $\textit{nums}$ 中元素的最大值。

## Solution Explanation (English)

### Solution 1: Traversal and Counting

> **Thinking**
>
> Count values that immediately follow $\textit{key}$ and return the unique mode. One scan of adjacent pairs suffices.
>
> Whenever a pair’s left value equals $\textit{key}$, increment the right value and remember the current best.
>
> The map is bounded by the value range.

We use a hash table or an array $\textit{cnt}$ to record the number of occurrences of each $\textit{target}$, and use a variable $mx$ to maintain the maximum number of occurrences of $\textit{target}$. Initially, $mx = 0$.

Traverse the array $\textit{nums}$. If $\textit{nums}[i] = \textit{key}$, increment the count of $\textit{nums}[i + 1]$ in $\textit{cnt}[\textit{nums}[i + 1]]$. If $mx \lt \textit{cnt}[\textit{nums}[i + 1]]$, update $mx = \textit{cnt}[\textit{nums}[i + 1]]$ and update the answer $\textit{ans} = \textit{nums}[i + 1]$.

After the traversal, return the answer $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(M)$, where $n$ and $M$ are the length of the array $\textit{nums}$ and the maximum value of the elements in the array $\textit{nums}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与 key"]) --> A["初始化计数数组 cnt，最大值 mx = 0，ans = 0"]
    A --> B["遍历下标 i = 0 至 n - 2"]
    B --> C{"nums[i] = key?"}
    C -->|"否"| B
    C -->|"是"| D["cnt[nums[i+1]] 加 1"]
    D --> E{"新频次大于 mx?"}
    E -->|"是"| F["更新 mx 与 ans = nums[i+1]"]
    E -->|"否"| B
    F --> B
    B -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2190 Most Frequent Number Following Key In an Array.js](./2190%20Most%20Frequent%20Number%20Following%20Key%20In%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/most-frequent-number-following-key-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} key
 * @return {number}
 */
var mostFrequent = function (nums, key) {
    const cnt = Array(Math.max(...nums) + 1).fill(0);
    let [ans, mx] = [0, 0];
    for (let i = 0; i < nums.length - 1; ++i) {
        if (nums[i] === key) {
            if (mx < ++cnt[nums[i + 1]]) {
                mx = cnt[nums[i + 1]];
                ans = nums[i + 1];
            }
        }
    }
    return ans;
};
```

### Go

> 源码：[2190 Most Frequent Number Following Key In an Array.go](./2190%20Most%20Frequent%20Number%20Following%20Key%20In%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/most-frequent-number-following-key-in-an-array/description/

func mostFrequent(nums []int, key int) (ans int) {
	cnt := [1001]int{}
	mx := 0
	for i, x := range nums[1:] {
		if nums[i] == key {
			cnt[x]++
			if mx < cnt[x] {
				mx = cnt[x]
				ans = x
			}
		}
	}
	return
}
```

### Rust

> 源码：[2190 Most Frequent Number Following Key In an Array.rs](./2190%20Most%20Frequent%20Number%20Following%20Key%20In%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/most-frequent-number-following-key-in-an-array/description/

impl Solution {
    pub fn most_frequent(nums: Vec<i32>, key: i32) -> i32 {
        let mut counts = [0_u16; 1000];
        let mut prev = 0;

        for num in nums {
            if prev == key {
                counts[num.cast_unsigned() as usize - 1] += 1;
            }

            prev = num;
        }

        (1..).zip(&counts).max_by_key(|&(_, &count)| count).unwrap().0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2190](https://leetcode.cn/problems/most-frequent-number-following-key-in-an-array/description/) · [LeetCode #2190](https://leetcode.com/problems/most-frequent-number-following-key-in-an-array/description/)。
