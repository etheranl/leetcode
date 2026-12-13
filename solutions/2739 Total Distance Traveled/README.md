# [2739. 总行驶距离 (Total Distance Traveled)](https://leetcode.cn/problems/total-distance-traveled/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/total-distance-traveled/description/) · [LeetCode 英文题面](https://leetcode.com/problems/total-distance-traveled/description/) | 源码：[JavaScript](./2739%20Total%20Distance%20Traveled.js) · [Go](./2739%20Total%20Distance%20Traveled.go) · [Rust](./2739%20Total%20Distance%20Traveled.rs)

## 题目描述

<p>卡车有两个油箱。给你两个整数，<code>mainTank</code> 表示主油箱中的燃料（以升为单位），<code>additionalTank</code> 表示副油箱中的燃料（以升为单位）。</p>

<p>该卡车每耗费 <code>1</code> 升燃料都可以行驶 <code>10</code> km。每当主油箱使用了 <code>5</code> 升燃料时，如果副油箱至少有 <code>1</code> 升燃料，则会将 <code>1</code> 升燃料从副油箱转移到主油箱。</p>

<p>返回卡车可以行驶的最大距离。</p>

<p>注意：从副油箱向主油箱注入燃料不是连续行为。这一事件会在每消耗 <code>5</code> 升燃料时突然且立即发生。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>mainTank = 5, additionalTank = 10
<strong>输出：</strong>60
<strong>解释：</strong>
在用掉 5 升燃料后，主油箱中燃料还剩下 (5 - 5 + 1) = 1 升，行驶距离为 50km 。
在用掉剩下的 1 升燃料后，没有新的燃料注入到主油箱中，主油箱变为空。
总行驶距离为 60km 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>mainTank = 1, additionalTank = 2
<strong>输出：</strong>10
<strong>解释：</strong>
在用掉 1 升燃料后，主油箱变为空。
总行驶距离为 10km 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= mainTank, additionalTank &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 主油箱每消耗 $5$ 升且副油箱非空时补 $1$ 升，每升行驶 $10$ 公里。油量上限有限，模拟每次消耗一升即可，不必推导闭式。
>
> 循环消耗主油箱：里程加 $10$，每第五次且副箱仍有油时把一升移入主箱，直到主箱为空。

我们可以模拟卡车的行驶过程，每次消耗 $1$ 升主油箱中的燃料，行驶 $10$ 公里。每当主油箱中的燃料消耗 $5$ 升时，如果副油箱中有燃料，则将副油箱中的 $1$ 升燃料转移到主油箱中。一直模拟到主油箱中的燃料消耗完为止。

时间复杂度 $O(n + m)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别是主油箱和副油箱中的燃料数量。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Every $5$ liters from the main tank, one liter moves from the extra tank if it is nonempty; each liter travels $10$ km. The tanks are small enough to simulate liter by liter.
>
> Spend the main tank in a loop: add $10$ km, and every fifth liter move one liter from the extra tank, until the main tank is empty.

We can simulate the process of the truck's movement. Each time, it consumes 1 liter of fuel from the main fuel tank and travels 10 kilometers. Whenever the fuel in the main fuel tank is consumed by 5 liters, if there is fuel in the auxiliary fuel tank, 1 liter of fuel is transferred from the auxiliary fuel tank to the main fuel tank. The simulation continues until the fuel in the main fuel tank is exhausted.

The time complexity is $O(n + m)$, and the space complexity is $O(1)$, where $n$ and $m$ are the amounts of fuel in the main and auxiliary fuel tanks, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 mainTank 与 additionalTank"]) --> A["初始化里程 ans = 0, 已耗 cur = 0"]
    A --> B{"mainTank 大于 0?"}
    B -->|"否"| Z(["返回总行驶距离 ans"])
    B -->|"是"| C["消耗 1 升主油箱：ans += 10, cur += 1"]
    C --> D{"cur % 5 == 0 且 additionalTank 大于 0?"}
    D -->|"是"| E["additionalTank -= 1, mainTank += 1"]
    D -->|"否"| B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2739 Total Distance Traveled.js](./2739%20Total%20Distance%20Traveled.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/total-distance-traveled/description/
 */

/**
 * @param {number} mainTank
 * @param {number} additionalTank
 * @return {number}
 */
var distanceTraveled = function (mainTank, additionalTank) {
    let ans = 0,
        cur = 0;
    while (mainTank) {
        cur++;
        ans += 10;
        mainTank--;
        if (cur % 5 === 0 && additionalTank) {
            additionalTank--;
            mainTank++;
        }
    }
    return ans;
};
```

### Go

> 源码：[2739 Total Distance Traveled.go](./2739%20Total%20Distance%20Traveled.go)

```go
// @desc see:https://leetcode.com/problems/total-distance-traveled/description/

func distanceTraveled(mainTank int, additionalTank int) (ans int) {
	cur := 0
	for mainTank > 0 {
		cur++
		ans += 10
		mainTank--
		if cur%5 == 0 && additionalTank > 0 {
			additionalTank--
			mainTank++
		}
	}
	return
}
```

### Rust

> 源码：[2739 Total Distance Traveled.rs](./2739%20Total%20Distance%20Traveled.rs)

```rust
// @desc see:https://leetcode.com/problems/total-distance-traveled/description/

impl Solution {
    pub fn distance_traveled(mut main_tank: i32, mut additional_tank: i32) -> i32 {
        let mut cur = 0;
        let mut ans = 0;

        while main_tank > 0 {
            cur += 1;
            main_tank -= 1;
            ans += 10;

            if cur % 5 == 0 && additional_tank > 0 {
                additional_tank -= 1;
                main_tank += 1;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2739](https://leetcode.cn/problems/total-distance-traveled/description/) · [LeetCode #2739](https://leetcode.com/problems/total-distance-traveled/description/)。
