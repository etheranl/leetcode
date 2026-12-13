# [458. 可怜的小猪 (Poor Pigs)](https://leetcode.cn/problems/poor-pigs/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/poor-pigs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/poor-pigs/description/) | 源码：[JavaScript](./458%20Poor%20Pigs.js) · [Go](./458%20Poor%20Pigs.go) · [Rust](./458%20Poor%20Pigs.rs)

## 题目描述

<p>有<code> buckets</code> 桶液体，其中 <strong>正好有一桶</strong>&nbsp;含有毒药，其余装的都是水。它们从外观看起来都一样。为了弄清楚哪只水桶含有毒药，你可以喂一些猪喝，通过观察猪是否会死进行判断。不幸的是，你只有&nbsp;<code>minutesToTest</code> 分钟时间来确定哪桶液体是有毒的。</p>

<p>喂猪的规则如下：</p>

<ol>
	<li>选择若干活猪进行喂养</li>
	<li>可以允许小猪同时饮用任意数量的桶中的水，并且该过程不需要时间。</li>
	<li>小猪喝完水后，必须有 <code>minutesToDie</code> 分钟的冷却时间。在这段时间里，你只能观察，而不允许继续喂猪。</li>
	<li>过了 <code>minutesToDie</code> 分钟后，所有喝到毒药的猪都会死去，其他所有猪都会活下来。</li>
	<li>重复这一过程，直到时间用完。</li>
</ol>

<p>给你桶的数目 <code>buckets</code> ，<code>minutesToDie</code> 和 <code>minutesToTest</code> ，返回&nbsp;<em>在规定时间内判断哪个桶有毒所需的 <strong>最小</strong> 猪数</em>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>buckets = 1000, minutesToDie = 15, minutesToTest = 60
<strong>输出：</strong>5
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>buckets = 4, minutesToDie = 15, minutesToTest = 15
<strong>输出：</strong>2
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>buckets = 4, minutesToDie = 15, minutesToTest = 30
<strong>输出：</strong>2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= buckets &lt;= 1000</code></li>
	<li><code>1 &lt;=&nbsp;minutesToDie &lt;=&nbsp;minutesToTest &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每头猪在测试时间内可喝多次，死亡时刻给出多进制信息，而不是简单的「死/活一次」。
>
> 一轮等待能区分 $\textit{minutesToTest}/\textit{minutesToDie}+1$ 种状态（含存活）。 $x$ 头猪可区分 $\textit{base}^x$ 只桶，求最小 $x$ 使该值不小于桶数。
>
> 从 $1$ 累乘 $\textit{base}$ 直到覆盖桶数，即对 $\textit{buckets}$ 取以 $\textit{base}$ 为底的向上对数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A pig may drink several times; the time of death is a base-$b$ digit, not a single dead/alive bit.
>
> One test window distinguishes $\textit{minutesToTest}/\textit{minutesToDie}+1$ states (including survival). $x$ pigs distinguish $\textit{base}^x$ buckets; we want the smallest such $x$.
>
> Multiply $\textit{base}$ onto $1$ until the product covers the bucket count: a ceiling log in that base.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入桶数 buckets 与时间参数"]) --> A["计算单只猪可区分状态数 states = floor(test / die) + 1"]
    A --> B["初始化猪数 pigs = 0 与覆盖桶数 covered = 1"]
    B --> C{"covered 小于 buckets?"}
    C -->|"是"| D["covered *= states 且 pigs 加 1"]
    C -->|"否"| Z(["返回所需最少小猪数 pigs"])
    D --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[458 Poor Pigs.js](./458%20Poor%20Pigs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/poor-pigs/description/
 */

/**
 * @param {number} buckets
 * @param {number} minutesToDie
 * @param {number} minutesToTest
 * @return {number}
 */
var poorPigs = function (buckets, minutesToDie, minutesToTest) {
  const states = Math.floor(minutesToTest / minutesToDie) + 1;
  let pigs = 0;
  for (let covered = 1; covered < buckets; covered *= states) pigs++;
  return pigs;
};
```

### Go

> 源码：[458 Poor Pigs.go](./458%20Poor%20Pigs.go)

```go
// @desc see:https://leetcode.com/problems/poor-pigs/description/

func poorPigs(buckets int, minutesToDie int, minutesToTest int) int {
	base := minutesToTest/minutesToDie + 1
	res := 0
	for p := 1; p < buckets; p *= base {
		res++
	}
	return res
}
```

### Rust

> 源码：[458 Poor Pigs.rs](./458%20Poor%20Pigs.rs)

```rust
// @desc see:https://leetcode.com/problems/poor-pigs/description/

impl Solution {
    pub fn poor_pigs(buckets: i32, minutes_to_die: i32, minutes_to_test: i32) -> i32 {
        let buckets = buckets.cast_unsigned();
        let minutes_to_die = minutes_to_die.cast_unsigned();
        let minutes_to_test = minutes_to_test.cast_unsigned();
        let base = minutes_to_test / minutes_to_die + 1;

        f64::from(buckets).log(f64::from(base)).ceil() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #458](https://leetcode.cn/problems/poor-pigs/description/) · [LeetCode #458](https://leetcode.com/problems/poor-pigs/description/)。
