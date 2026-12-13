# [2023. 连接后等于目标字符串的字符串对 (Number of Pairs of Strings With Concatenation Equal to Target)](https://leetcode.cn/problems/number-of-pairs-of-strings-with-concatenation-equal-to-target/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-pairs-of-strings-with-concatenation-equal-to-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-pairs-of-strings-with-concatenation-equal-to-target/description/) | 源码：[JavaScript](./2023%20Number%20of%20Pairs%20of%20Strings%20With%20Concatenation%20Equal%20to%20Target.js) · [Go](./2023%20Number%20of%20Pairs%20of%20Strings%20With%20Concatenation%20Equal%20to%20Target.go) · [Rust](./2023%20Number%20of%20Pairs%20of%20Strings%20With%20Concatenation%20Equal%20to%20Target.rs)

## 题目描述

<p>给你一个 <strong>数字</strong>&nbsp;字符串数组 <code>nums</code>&nbsp;和一个 <strong>数字</strong>&nbsp;字符串 <code>target</code>&nbsp;，请你返回 <code>nums[i] + nums[j]</code>&nbsp;（两个字符串连接）结果等于 <code>target</code>&nbsp;的下标 <code>(i, j)</code>&nbsp;（需满足 <code>i != j</code>）的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = ["777","7","77","77"], target = "7777"
<b>输出：</b>4
<b>解释：</b>符合要求的下标对包括：
- (0, 1)："777" + "7"
- (1, 0)："7" + "777"
- (2, 3)："77" + "77"
- (3, 2)："77" + "77"
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = ["123","4","12","34"], target = "1234"
<b>输出：</b>2
<b>解释：</b>符合要求的下标对包括
- (0, 1)："123" + "4"
- (2, 3)："12" + "34"
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = ["1","1","1"], target = "11"
<b>输出：</b>6
<b>解释：</b>符合要求的下标对包括
- (0, 1)："1" + "1"
- (1, 0)："1" + "1"
- (0, 2)："1" + "1"
- (2, 0)："1" + "1"
- (1, 2)："1" + "1"
- (2, 1)："1" + "1"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i].length &lt;= 100</code></li>
	<li><code>2 &lt;= target.length &lt;= 100</code></li>
	<li><code>nums[i]</code>&nbsp;和&nbsp;<code>target</code>&nbsp;只包含数字。</li>
	<li><code>nums[i]</code>&nbsp;和&nbsp;<code>target</code>&nbsp;不含有任何前导 0 。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $n \le 100$ 且串长短，枚举有序对 $(i,j)$ 做拼接比较即可。 $i \neq j$ 允许同一字符串用两次仅当它在数组中出现两次。
>
> 双重循环对应题目定义，无需预处理。

遍历数组 $\textit{nums}$，对于每个 $i$，枚举所有 $j$，如果 $i \neq j$ 且 $\textit{nums}[i] + \textit{nums}[j] = \textit{target}$，则答案加一。

时间复杂度 $O(n^2m)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别为数组 $\textit{nums}$ 和字符串 $\textit{target}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> With $n \le 100$ and short strings, enumerate ordered pairs $(i,j)$ and concatenate. $i \neq j$ means a value can be reused only if it appears twice.
>
> The double loop matches the statement; no preprocess is needed.

Traverse the array $\textit{nums}$, for each $i$, enumerate all $j$, if $i \neq j$ and $\textit{nums}[i] + \textit{nums}[j] = \textit{target}$, then increment the answer by one.

The time complexity is $O(n^2m)$, and the space complexity is $O(1)$, where $n$ and $m$ are the lengths of the array $\textit{nums}$ and the string $\textit{target}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 nums 与 target"]) --> A["初始化频次哈希表 map 与答案计数 res = 0"]
    A --> B["遍历每个字符串 num"]
    B --> C{"target 以 num 开头?"}
    C -->|"是"| D["查后缀补串 freq 并累加到 res"]
    C -->|"否"| E{"target 以 num 结尾?"}
    D --> E
    E -->|"是"| F["查前缀补串 freq 并累加到 res"]
    E -->|"否"| G["将 num 写入哈希表 map 计数加 1"]
    F --> G
    G --> B
    B -->|"遍历结束"| Z(["返回拼接对数 res"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2023 Number of Pairs of Strings With Concatenation Equal to Target.js](./2023%20Number%20of%20Pairs%20of%20Strings%20With%20Concatenation%20Equal%20to%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-pairs-of-strings-with-concatenation-equal-to-target/description/
 */

/**
 * @param {string[]} nums
 * @param {string} target
 * @return {number}
 */
var numOfPairs = function(nums, target) {
  const map = new Map();
  let result = 0;

  for (const num of nums) {
    if (target.startsWith(num)) {
      const suffix = target.slice(num.length);
      result += map.get(suffix) || 0;
    }
    if (target.endsWith(num)) {
      const prefix = target.slice(0, target.length - num.length);
      result += map.get(prefix) || 0;
    }
    map.set(num, (map.get(num) || 0) + 1);
  }

  return result;
};
```

### Go

> 源码：[2023 Number of Pairs of Strings With Concatenation Equal to Target.go](./2023%20Number%20of%20Pairs%20of%20Strings%20With%20Concatenation%20Equal%20to%20Target.go)

```go
// @desc see:https://leetcode.com/problems/number-of-pairs-of-strings-with-concatenation-equal-to-target/description/

func numOfPairs(nums []string, target string) (ans int) {
	for i, a := range nums {
		for j, b := range nums {
			if i != j && a+b == target {
				ans++
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[2023 Number of Pairs of Strings With Concatenation Equal to Target.rs](./2023%20Number%20of%20Pairs%20of%20Strings%20With%20Concatenation%20Equal%20to%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-pairs-of-strings-with-concatenation-equal-to-target/description/

impl Solution {
    pub fn num_of_pairs(nums: Vec<String>, target: String) -> i32 {
        let target = target.as_bytes();
        let n = target.len();
        let mut prefix_counts = vec![0_u8; n + 1].into_boxed_slice();

        for num in &nums {
            if target.starts_with(num.as_bytes()) {
                prefix_counts[num.len()] += 1;
            }
        }

        let mut result = 0;

        for num in &nums {
            if target.ends_with(num.as_bytes()) {
                result += u16::from(prefix_counts[n - num.len()]);
            }
        }

        if n.is_multiple_of(2) {
            let half = n / 2;
            let (left, right) = target.split_at(half);

            if left == right {
                result -= u16::from(prefix_counts[half]);
            }
        }

        i32::from(result)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2023](https://leetcode.cn/problems/number-of-pairs-of-strings-with-concatenation-equal-to-target/description/) · [LeetCode #2023](https://leetcode.com/problems/number-of-pairs-of-strings-with-concatenation-equal-to-target/description/)。
