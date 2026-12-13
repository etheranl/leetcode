# [3733. 完成所有送货任务的最少时间 (Minimum Time to Complete All Deliveries)](https://leetcode.cn/problems/minimum-time-to-complete-all-deliveries/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-complete-all-deliveries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-complete-all-deliveries/description/) | 源码：[JavaScript](./3733%20Minimum%20Time%20to%20Complete%20All%20Deliveries.js) · [Go](./3733%20Minimum%20Time%20to%20Complete%20All%20Deliveries.go) · [Rust](./3733%20Minimum%20Time%20to%20Complete%20All%20Deliveries.rs)

## 题目描述

<p>给你两个大小为 2 的整数数组：<code>d = [d<sub>1</sub>, d<sub>2</sub>]</code> 和 <code>r = [r<sub>1</sub>, r<sub>2</sub>]</code>。</p>

<p>两架送货无人机负责完成特定数量的送货任务。无人机 <code>i</code> 必须完成 <code>d<sub>i</sub></code> 次送货。</p>

<p>每次送货花费&nbsp;<strong>正好&nbsp;</strong>一小时，并且在任何给定小时内&nbsp;<strong>只有一架&nbsp;</strong>无人机可以送货。</p>

<p>此外，两架无人机都需要在特定时间间隔进行充电，在此期间它们不能送货。无人机 <code>i</code> 必须每 <code>r<sub>i</sub></code> 小时充电一次（即在 <code>r<sub>i</sub></code> 的倍数小时进行充电）。</p>

<p>返回完成所有送货所需的&nbsp;<strong>最小&nbsp;</strong>总时间（以小时为单位）的整数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">d = [3,1], r = [2,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">5</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>第一架无人机在第 1、3、5 小时送货（在第 2、4 小时充电）。</li>
	<li>第二架无人机在第 2 小时送货（在第 3 小时充电）。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">d = [1,3], r = [2,2]</span></p>

<p><strong>输出:</strong> <span class="example-io">7</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>第一架无人机在第 3 小时送货（在第 2、4、6 小时充电）。</li>
	<li>第二架无人机在第 1、5、7 小时送货（在第 2、4、6 小时充电）。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">d = [2,1], r = [3,4]</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>第一架无人机在第 1、2 小时送货（在第 3 小时充电）。</li>
	<li>第二架无人机在第 3 小时送货。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>d = [d<sub>1</sub>, d<sub>2</sub>]</code></li>
	<li><code>1 &lt;= d<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>r = [r<sub>1</sub>, r<sub>2</sub>]</code></li>
	<li><code>2 &lt;= r<sub>i</sub> &lt;= 3 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每小时只能有一架无人机送货，且各自在 $r_i$ 的倍数小时必须充电，时间上界随送货量增大。对总时间二分：第 $i$ 架在时刻 $t$ 内可用小时数为 $t-\lfloor t/r_i\rfloor$，再检查两架可用小时之和是否不少于 $d_1+d_2$，且各自不少于 $d_i$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Only one drone may deliver in a given hour, and drone $i$ must charge at multiples of $r_i$. The feasible time grows with the demand, so we binary-search the total hours $t$. Drone $i$ has $t-\lfloor t/r_i\rfloor$ free hours; we check that the two supplies cover $d_1+d_2$ and each covers its own $d_i$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入送货量 d 与充电周期 r"]) --> A["算 lcm(r0, r1)，设二分范围 [d0+d1, 2*(d0+d1)]"]
    A --> B{"left 小于 right?"}
    B -->|"是"| C["取 mid，算两机各自可用时长 t - floor(t/ri)"]
    C --> D["算共同停机外总可用时长 t - floor(t/lcm)"]
    D --> E{"各自 ≥ di 且总可用 ≥ d0+d1?"}
    E -->|"是"| F["缩短上界 right = mid"]
    F --> B
    E -->|"否"| G["提高下界 left = mid + 1"]
    G --> B
    B -->|"否"| Z(["返回最少总时间 left"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3733 Minimum Time to Complete All Deliveries.js](./3733%20Minimum%20Time%20to%20Complete%20All%20Deliveries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-complete-all-deliveries/description/
 */

/**
 * @param {number[]} d
 * @param {number[]} r
 * @return {number}
 */
var minimumTime = function(d, r) {
    const gcd = (a, b) => {
        while (b !== 0) {
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    };
    const l = (r[0] / gcd(r[0], r[1])) * r[1];
    const totalD = d[0] + d[1];
    let left = totalD;
    let right = totalD * 2;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (
            mid - Math.floor(mid / r[0]) >= d[0] &&
            mid - Math.floor(mid / r[1]) >= d[1] &&
            mid - Math.floor(mid / l) >= totalD
        ) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }
    return left;
};
```

### Go

> 源码：[3733 Minimum Time to Complete All Deliveries.go](./3733%20Minimum%20Time%20to%20Complete%20All%20Deliveries.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-complete-all-deliveries/description/

import "sort"
func minimizeSet1(d1, d2, uniqueCnt1, uniqueCnt2 int) int {
	l := lcm(d1, d2)
	return sort.Search((uniqueCnt1+uniqueCnt2)*2-1, func(x int) bool {
		left1 := max(uniqueCnt1-x/d2+x/l, 0)
		left2 := max(uniqueCnt2-x/d1+x/l, 0)
		common := x - x/d1 - x/d2 + x/l
		return common >= left1+left2
	})
}

func f(cnt, d int) int {
	return cnt + (cnt-1)/(d-1)
}

func minimizeSet(d1, d2, uniqueCnt1, uniqueCnt2 int) int {
	l := lcm(d1, d2)
	return max(f(uniqueCnt1, d1), f(uniqueCnt2, d2), f(uniqueCnt1+uniqueCnt2, l))
}

func gcd(a, b int) int {
	for a != 0 {
		a, b = b%a, a
	}
	return b
}

func lcm(a, b int) int {
	return a / gcd(a, b) * b
}
```

### Rust

> 源码：[3733 Minimum Time to Complete All Deliveries.rs](./3733%20Minimum%20Time%20to%20Complete%20All%20Deliveries.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-complete-all-deliveries/description/

impl Solution {
    pub fn minimum_time(d: Vec<i32>, r: Vec<i32>) -> i64 {
        fn gcd(mut a: i64, mut b: i64) -> i64 {
            while b != 0 {
                let t = a % b;
                a = b;
                b = t;
            }
            a
        }

        let d0 = d[0] as i64;
        let d1 = d[1] as i64;
        let r0 = r[0] as i64;
        let r1 = r[1] as i64;
        let l = (r0 as i128 / gcd(r0, r1) as i128) * r1 as i128;
        let total_d = d0 + d1;

        let mut left = total_d;
        let mut right = total_d * 2 + 2;
        while left <= right {
            let mid = left + (right - left) / 2;
            if mid - mid / r0 >= d0
                && mid - mid / r1 >= d1
                && (mid as i128 - (mid as i128) / l) >= total_d as i128
            {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        left
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3733](https://leetcode.cn/problems/minimum-time-to-complete-all-deliveries/description/) · [LeetCode #3733](https://leetcode.com/problems/minimum-time-to-complete-all-deliveries/description/)。
