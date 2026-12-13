# [401. 二进制手表 (Binary Watch)](https://leetcode.cn/problems/binary-watch/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-watch/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-watch/description/) | 源码：[JavaScript](./401%20Binary%20Watch.js) · [Go](./401%20Binary%20Watch.go) · [Rust](./401%20Binary%20Watch.rs)

## 题目描述

<p>二进制手表顶部有 4 个 LED 代表<strong> 小时（0-11）</strong>，底部的 6 个 LED 代表<strong> 分钟（0-59）</strong>。每个 LED 代表一个 0 或 1，最低位在右侧。</p>

<ul>
	<li>例如，下面的二进制手表读取 <code>"4:51"</code> 。</li>
</ul>

<p><img src="./images/binarywatch.jpg" style="height: 300px; width" /></p>

<p>给你一个整数 <code>turnedOn</code> ，表示当前亮着的 LED 的数量，返回二进制手表可以表示的所有可能时间。你可以 <strong>按任意顺序</strong> 返回答案。</p>

<p>小时不会以零开头：</p>

<ul>
	<li>例如，<code>"01:00"</code> 是无效的时间，正确的写法应该是 <code>"1:00"</code> 。</li>
</ul>

<p>分钟必须由两位数组成，可能会以零开头：</p>

<ul>
	<li>例如，<code>"10:2"</code> 是无效的时间，正确的写法应该是 <code>"10:02"</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>turnedOn = 1
<strong>输出：</strong>["0:01","0:02","0:04","0:08","0:16","0:32","1:00","2:00","4:00","8:00"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>turnedOn = 9
<strong>输出：</strong>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= turnedOn &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举组合

> **思考**
>
> 小时取值 $[0,12)$、分钟取值 $[0,60)$，合法时分只有 $720$ 种。题目要求点亮的灯数等于二进制中 $1$ 的个数之和，因此直接枚举每一对 $(i,j)$ 并统计 $1$ 的个数即可。
>
> 规模为常数，不必按灯位做组合再验证时分是否合法；先枚举合法读数、再对照 $\textit{turnedOn}$，实现更短。

题目可以转换为求 $i \in [0, 12)$ 和 $j \in [0, 60)$ 的所有可能组合。

合法组合需要满足的条件是 $i$ 的二进制形式中 1 的个数加上 $j$ 的二进制形式中 1 的个数，结果等于 $\textit{turnedOn}$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Enumerate Combinations

> **Thinking**
>
> Hours lie in $[0,12)$ and minutes in $[0,60)$, so only $720$ readings exist. The number of lit LEDs is the total number of $1$-bits, so we enumerate each pair $(i,j)$ and count bits.
>
> The search space is constant. Enumerating valid clock readings and matching $\textit{turnedOn}$ is shorter than choosing LED subsets and then checking that the time is legal.

The problem can be converted to finding all possible combinations of $i \in [0, 12)$ and $j \in [0, 60)$.

A valid combination must satisfy the condition that the number of 1s in the binary representation of $i$ plus the number of 1s in the binary representation of $j$ equals $\textit{turnedOn}$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点亮 LED 数 turnedOn"]) --> A["外层枚举小时 h 从 0 到 11"]
    A --> B["内层枚举分钟 m 从 0 到 59"]
    B --> C["统计 h 与 m 二进制中 1 的个数之和"]
    C --> D{"1 的总个数 == turnedOn?"}
    D -->|"是"| E["格式化为 h:mm 字符串加入结果列表"]
    D -->|"否"| F["跳过当前组合"]
    E --> B
    F --> B
    B --> Z(["返回所有合法时间列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[401 Binary Watch.js](./401%20Binary%20Watch.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-watch/description/
 */

/**
 * @param {number} turnedOn
 * @return {string[]}
 */
var readBinaryWatch = function (turnedOn) {
  const bits = (x) => {
    let count = 0;
    for (; x; x &= x - 1) count++;
    return count;
  };
  const result = [];
  for (let h = 0; h < 12; h++) {
    for (let m = 0; m < 60; m++) {
      if (bits(h) + bits(m) === turnedOn) result.push(h + ':' + String(m).padStart(2, '0'));
    }
  }
  return result;
};
```

### Go

> 源码：[401 Binary Watch.go](./401%20Binary%20Watch.go)

```go
// @desc see:https://leetcode.com/problems/binary-watch/description/

func readBinaryWatch(turnedOn int) []string {
	var ans []string
	for i := 0; i < 12; i++ {
		for j := 0; j < 60; j++ {
			if bits.OnesCount(uint(i))+bits.OnesCount(uint(j)) == turnedOn {
				ans = append(ans, fmt.Sprintf("%d:%02d", i, j))
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[401 Binary Watch.rs](./401%20Binary%20Watch.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-watch/description/

impl Solution {
    pub fn read_binary_watch(turned_on: i32) -> Vec<String> {
        let mut ans: Vec<String> = Vec::new();

        for i in 0u32..12 {
            for j in 0u32..60 {
                if (i.count_ones() + j.count_ones()) as i32 == turned_on {
                    ans.push(format!("{}:{:02}", i, j));
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #401](https://leetcode.cn/problems/binary-watch/description/) · [LeetCode #401](https://leetcode.com/problems/binary-watch/description/)。
