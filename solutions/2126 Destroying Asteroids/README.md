# [2126. 摧毁小行星 (Destroying Asteroids)](https://leetcode.cn/problems/destroying-asteroids/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/destroying-asteroids/description/) · [LeetCode 英文题面](https://leetcode.com/problems/destroying-asteroids/description/) | 源码：[JavaScript](./2126%20Destroying%20Asteroids.js) · [Go](./2126%20Destroying%20Asteroids.go) · [Rust](./2126%20Destroying%20Asteroids.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>mass</code>&nbsp;，它表示一颗行星的初始质量。再给你一个整数数组&nbsp;<code>asteroids</code>&nbsp;，其中&nbsp;<code>asteroids[i]</code>&nbsp;是第&nbsp;<code>i</code>&nbsp;颗小行星的质量。</p>

<p>你可以按 <strong>任意顺序</strong>&nbsp;重新安排小行星的顺序，然后让行星跟它们发生碰撞。如果行星碰撞时的质量 <strong>大于等于</strong>&nbsp;小行星的质量，那么小行星被 <strong>摧毁</strong>&nbsp;，并且行星会 <strong>获得</strong>&nbsp;这颗小行星的质量。否则，行星将被摧毁。</p>

<p>如果所有小行星 <strong>都</strong>&nbsp;能被摧毁，请返回 <code>true</code>&nbsp;，否则返回 <code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>mass = 10, asteroids = [3,9,19,5,21]
<b>输出：</b>true
<b>解释：</b>一种安排小行星的方式为 [9,19,5,3,21] ：
- 行星与质量为 9 的小行星碰撞。新的行星质量为：10 + 9 = 19
- 行星与质量为 19 的小行星碰撞。新的行星质量为：19 + 19 = 38
- 行星与质量为 5 的小行星碰撞。新的行星质量为：38 + 5 = 43
- 行星与质量为 3 的小行星碰撞。新的行星质量为：43 + 3 = 46
- 行星与质量为 21 的小行星碰撞。新的行星质量为：46 + 21 = 67
所有小行星都被摧毁。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>mass = 5, asteroids = [4,9,23,4]
<b>输出：</b>false
<b>解释：</b>
行星无论如何没法获得足够质量去摧毁质量为 23 的小行星。
行星把别的小行星摧毁后，质量为 5 + 4 + 9 + 4 = 22 。
它比 23 小，所以无法摧毁最后一颗小行星。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= mass &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= asteroids.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= asteroids[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 行星可吸收质量不超过自身的小行星并增加质量。若先打大的，可能因当前质量不足而失败，即使较小的本可先被吸收。质量总和与顺序都影响可行性。
>
> 先吸收较小者只会让质量单调变大，不会阻碍之后对更大者的比较，因而按质量升序贪心是安全的。 $n\le 10^5$，排序后一次扫描即可。
>
> 将 $\textit{asteroids}$ 排序，若途中出现 $\textit{mass}<x$ 则失败，否则把 $x$ 加入 $\textit{mass}$。

根据题目描述，我们可以将小行星按质量从小到大排序，然后依次遍历小行星，如果行星的质量小于小行星的质量，那么行星将被摧毁，返回 `false`，否则行星将获得这颗小行星的质量。

如果所有小行星都能被摧毁，返回 `true`。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是小行星的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Greedy

> **Thinking**
>
> The planet may absorb an asteroid of mass at most its own and then grow. Hitting a large asteroid first can fail even when smaller ones would have raised the mass enough. Both the total mass and the order matter.
>
> Absorbing smaller asteroids first only increases $\textit{mass}$, so it never blocks a later comparison; sorting by mass is safe. With $n\le 10^5$, one sorted scan suffices.
>
> Sort $\textit{asteroids}$ and fail if $\textit{mass}<x$ is ever seen; otherwise add $x$ to $\textit{mass}$.

According to the problem description, we can sort the asteroids by mass in ascending order, and then iterate through the asteroids. If the planet's mass is less than the asteroid's mass, the planet will be destroyed, and we return `false`. Otherwise, the planet will gain the mass of the asteroid.

If all asteroids can be destroyed, return `true`.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of asteroids.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入行星质量 mass 与数组 asteroids"]) --> A["将小行星质量数组 asteroids 升序排序"]
    A --> B["依次遍历每颗小行星质量 x"]
    B --> C{"当前质量 mass 小于 x?"}
    C -->|"是"| D(["无法摧毁小行星, 返回 false"])
    C -->|"否"| E["吸收小行星 mass += x"]
    E --> F{"全部小行星遍历完毕?"}
    F -->|"否"| B
    F -->|"是"| Z(["全部摧毁, 返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2126 Destroying Asteroids.js](./2126%20Destroying%20Asteroids.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/destroying-asteroids/description/
 */

/**
 * @param {number} mass
 * @param {number[]} asteroids
 * @return {boolean}
 */
var asteroidsDestroyed = function (mass, asteroids) {
    asteroids.sort((a, b) => a - b);
    for (const x of asteroids) {
        if (mass < x) {
            return false;
        }
        mass += x;
    }
    return true;
};
```

### Go

> 源码：[2126 Destroying Asteroids.go](./2126%20Destroying%20Asteroids.go)

```go
// @desc see:https://leetcode.com/problems/destroying-asteroids/description/

func asteroidsDestroyed(mass int, asteroids []int) bool {
	sort.Ints(asteroids)
	for _, x := range asteroids {
		if mass < x {
			return false
		}
		mass += x
	}
	return true
}
```

### Rust

> 源码：[2126 Destroying Asteroids.rs](./2126%20Destroying%20Asteroids.rs)

```rust
// @desc see:https://leetcode.com/problems/destroying-asteroids/description/

impl Solution {
    pub fn asteroids_destroyed(mass: i32, mut asteroids: Vec<i32>) -> bool {
        let mut mass = mass as i64;
        asteroids.sort_unstable();
        for &x in &asteroids {
            if mass < x as i64 {
                return false;
            }
            mass += x as i64;
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2126](https://leetcode.cn/problems/destroying-asteroids/description/) · [LeetCode #2126](https://leetcode.com/problems/destroying-asteroids/description/)。
