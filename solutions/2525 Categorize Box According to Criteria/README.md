# [2525. 根据规则将箱子分类 (Categorize Box According to Criteria)](https://leetcode.cn/problems/categorize-box-according-to-criteria/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/categorize-box-according-to-criteria/description/) · [LeetCode 英文题面](https://leetcode.com/problems/categorize-box-according-to-criteria/description/) | 源码：[JavaScript](./2525%20Categorize%20Box%20According%20to%20Criteria.js) · [Go](./2525%20Categorize%20Box%20According%20to%20Criteria.go) · [Rust](./2525%20Categorize%20Box%20According%20to%20Criteria.rs)

## 题目描述

<p>给你四个整数&nbsp;<code>length</code>&nbsp;，<code>width</code>&nbsp;，<code>height</code>&nbsp;和&nbsp;<code>mass</code>&nbsp;，分别表示一个箱子的三个维度和质量，请你返回一个表示箱子 <strong>类别</strong> 的字符串。</p>

<ul>
	<li>如果满足以下条件，那么箱子是&nbsp;<code>"Bulky"</code>&nbsp;的：
    <ul>
    	<li>箱子 <strong>至少有一个</strong> 维度大于等于 <code>10<sup>4</sup></code>&nbsp;。</li>
    	<li>或者箱子的 <strong>体积</strong> 大于等于&nbsp;<code>10<sup>9</sup></code>&nbsp;。</li>
    </ul>
    </li>
    <li>如果箱子的质量大于等于&nbsp;<code>100</code>&nbsp;，那么箱子是&nbsp;<code>"Heavy"</code>&nbsp;的。</li>
    <li>如果箱子同时是&nbsp;<code>"Bulky"</code> 和&nbsp;<code>"Heavy"</code>&nbsp;，那么返回类别为&nbsp;<code>"Both"</code>&nbsp;。</li>
    <li>如果箱子既不是&nbsp;<code>"Bulky"</code>&nbsp;，也不是&nbsp;<code>"Heavy"</code>&nbsp;，那么返回类别为&nbsp;<code>"Neither"</code>&nbsp;。</li>
    <li>如果箱子是&nbsp;<code>"Bulky"</code>&nbsp;但不是&nbsp;<code>"Heavy"</code>&nbsp;，那么返回类别为&nbsp;<code>"Bulky"</code>&nbsp;。</li>
    <li>如果箱子是&nbsp;<code>"Heavy"</code>&nbsp;但不是&nbsp;<code>"Bulky"</code>&nbsp;，那么返回类别为&nbsp;<code>"Heavy"</code>&nbsp;。</li>

</ul>

<p><strong>注意</strong>，箱子的体积等于箱子的长度、宽度和高度的乘积。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>length = 1000, width = 35, height = 700, mass = 300
<b>输出：</b>"Heavy"
<b>解释：</b>
箱子没有任何维度大于等于 10<sup>4 </sup>。
体积为 24500000 &lt;= 10<sup>9 </sup>。所以不能归类为 "Bulky" 。
但是质量 &gt;= 100 ，所以箱子是 "Heavy" 的。
由于箱子不是 "Bulky" 但是是 "Heavy" ，所以我们返回 "Heavy" 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>length = 200, width = 50, height = 800, mass = 50
<b>输出：</b>"Neither"
<b>解释：</b>
箱子没有任何维度大于等于 10<sup>4</sup>&nbsp;。
体积为 8 * 10<sup>6</sup> &lt;= 10<sup>9</sup>&nbsp;。所以不能归类为 "Bulky" 。
质量小于 100 ，所以不能归类为 "Heavy" 。
由于不属于上述两者任何一类，所以我们返回 "Neither" 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= length, width, height &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= mass &lt;= 10<sup>3</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 箱子按边长、体积是否达到“笨重”阈值以及质量是否达到“沉重”阈值分成四类。判断条件均为常数次比较。
>
> 把 $\textit{bulky}$、 $\textit{heavy}$ 作成 $0/1$，用 $\textit{heavy}\ll 1\mid \textit{bulky}$ 作为下标，在 $[\textit{Neither},\textit{Bulky},\textit{Heavy},\textit{Both}]$ 中取值，避免多层分支。

根据题意模拟即可。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A box is classified by whether any dimension or the volume is bulky and whether the mass is heavy — four labels in all. Each test is a constant-time comparison.
>
> Store $\textit{bulky}$ and $\textit{heavy}$ as $0/1$ and index $[\textit{Neither},\textit{Bulky},\textit{Heavy},\textit{Both}]$ by $\textit{heavy}\ll 1\mid \textit{bulky}$, avoiding nested branches.

We can simulate according to the problem description.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长宽高与质量 mass"]) --> A["计算体积 v = length × width × height"]
    A --> B{"任一边 ≥ 10000 或 v ≥ 10^9?"}
    B -->|"是"| C["标记状态 bulky = 1"]
    B -->|"否"| D["标记状态 bulky = 0"]
    C --> E{"质量 mass ≥ 100?"}
    D --> E
    E -->|"是"| F["标记状态 heavy = 2"]
    E -->|"否"| G["标记状态 heavy = 0"]
    F --> Z(["按 heavy 与 bulky 组合映射分类结果"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2525 Categorize Box According to Criteria.js](./2525%20Categorize%20Box%20According%20to%20Criteria.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/categorize-box-according-to-criteria/description/
 */

/**
 * @param {number} length
 * @param {number} width
 * @param {number} height
 * @param {number} mass
 * @return {string}
 */
function categorizeBox(length, width, height, mass) {
    const v = length * width * height;
    let i = 0;
    if (length >= 10000 || width >= 10000 || height >= 10000 || v >= 1000000000) {
        i |= 1;
    }
    if (mass >= 100) {
        i |= 2;
    }
    return [
        'Neither',
        'Bulky',
        'Heavy',
        'Both'
    ][i];
}
```

### Go

> 源码：[2525 Categorize Box According to Criteria.go](./2525%20Categorize%20Box%20According%20to%20Criteria.go)

```go
// @desc see:https://leetcode.com/problems/categorize-box-according-to-criteria/description/

func categorizeBox(length int, width int, height int, mass int) string {
	v := length * width * height
	i := 0
	if length >= 10000 || width >= 10000 || height >= 10000 || v >= 1000000000 {
		i |= 1
	}
	if mass >= 100 {
		i |= 2
	}
	d := [4]string{"Neither", "Bulky", "Heavy", "Both"}
	return d[i]
}
```

### Rust

> 源码：[2525 Categorize Box According to Criteria.rs](./2525%20Categorize%20Box%20According%20to%20Criteria.rs)

```rust
// @desc see:https://leetcode.com/problems/categorize-box-according-to-criteria/description/

impl Solution {
    pub fn categorize_box(length: i32, width: i32, height: i32, mass: i32) -> String {
        let v = (length as i64) * (width as i64) * (height as i64);
        let mut i = 0;

        if length >= 10000 || width >= 10000 || height >= 10000 || v >= 1000000000 {
            i |= 1;
        }

        if mass >= 100 {
            i |= 2;
        }

        let d = vec!["Neither", "Bulky", "Heavy", "Both"];
        d[i].to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2525](https://leetcode.cn/problems/categorize-box-according-to-criteria/description/) · [LeetCode #2525](https://leetcode.com/problems/categorize-box-according-to-criteria/description/)。
