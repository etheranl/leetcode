# [1058. 最小化舍入误差以满足目标 (Minimize Rounding Error to Meet Target) 🔒](https://leetcode.cn/problems/minimize-rounding-error-to-meet-target/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-rounding-error-to-meet-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-rounding-error-to-meet-target/description/) | 源码：[JavaScript](./1058%20Minimize%20Rounding%20Error%20to%20Meet%20Target.js) · [Go](./1058%20Minimize%20Rounding%20Error%20to%20Meet%20Target.go) · [Rust](./1058%20Minimize%20Rounding%20Error%20to%20Meet%20Target.rs)

## 题目描述

<p>给定一系列价格&nbsp;<code>[p<sub>1</sub>,p<sub>2</sub>...,p<sub>n</sub>]</code>&nbsp;和一个目标&nbsp;<code>target</code>，将每个价格&nbsp;<code>p<sub>i</sub></code>&nbsp;舍入为&nbsp;<code>Round<sub>i</sub>(p<sub>i</sub>)</code>&nbsp;以使得舍入数组&nbsp;<code>[Round<sub>1</sub>(p<sub>1</sub>),Round<sub>2</sub>(p<sub>2</sub>)...,Round<sub>n</sub>(p<sub>n</sub>)]</code>&nbsp;之和达到给定的目标值&nbsp;<code>target</code>。每次舍入操作&nbsp;<code>Round<sub>i</sub>(p<sub>i</sub>)</code>&nbsp;可以是向下舍&nbsp;<code>Floor(p<sub>i</sub>)</code>&nbsp;也可以是向上入&nbsp;<code>Ceil(p<sub>i</sub>)</code>。</p>

<p>如果舍入数组之和无论如何都无法达到目标值&nbsp;<code>target</code>，就返回字符串&nbsp;<code>"-1"</code>。否则，以保留到<strong>小数点后三位</strong>的字符串格式返回最小的舍入误差，其定义为 <code>Σ |Round<sub>i</sub>(p<sub>i</sub>) - (p<sub>i</sub>)|</code>（&nbsp;i 从 1 到 n ）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>prices = ["0.700","2.800","4.900"], target = 8
<strong>输出：</strong>"1.000"
<strong>解释： </strong>
使用 Floor，Ceil 和 Ceil 操作得到 (0.7 - 0) + (3 - 2.8) + (5 - 4.9) = 0.7 + 0.2 + 0.1 = 1.0 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>prices = ["1.500","2.500","3.500"], target = 10
<strong>输出：</strong>"-1"
<strong>解释：</strong>
达到目标是不可能的。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>prices = ["1.500","2.500","3.500"], target = 9
<strong>输出：</strong>"1.500"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= prices.length &lt;= 500</code></li>
	<li>表示价格的每个字符串&nbsp;<code>prices[i]</code>&nbsp;都代表一个介于 <code>[0.0,&nbsp;1000.0]</code> 之间的实数，并且正好有 3 个小数位。</li>
	<li><code>target</code>&nbsp;介于&nbsp;0 和 1000000&nbsp;之间。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 每个价格可下取整或（小数非零时）上取整，误差为与原价的距离。全部下取整之和为 $mi$，可上取整的个数为小数非零的个数，目标必须落在该闭区间内。
>
> 需要上取整 $d=\textit{target}-mi$ 个。上取整误差为 $1-\{p\}$，下取整误差为 $\{p\}$，因此应优先给小数部分最大的 $d$ 个做上取整。
>
> 把小数部分降序排序后按此计算总误差，保留三位小数。

遍历价格数组 `prices`，先将每个价格 $p$ 向下舍入，累加到 `mi` 中，同时将每个价格的小数点部分添加到数组 `arr` 中。

遍历结束后，判断 $\textit{target}$ 是否在 `mi` 和 `mi + arr.length` 之间，如果不在，直接返回 `"-1"`。

接下来，我们计算 `target - mi`，即需要向上入的价格个数，然后将 `arr` 从大到小排序，从前往后遍历，将前 `target - mi` 个价格向上入，其余价格向下舍入，累计到 `ans` 中。

时间复杂度 $O(n \log n)$。其中 $n$ 为 $\textit{prices}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each price floors, or ceils when it has a fraction. The all-floor sum is $mi$ and the number of ceilable prices is the count of nonzero fractions; $\textit{target}$ must lie in that range.
>
> Exactly $d=\textit{target}-mi$ prices must ceil. Ceil error is $1-\{p\}$ and floor error is $\{p\}$, so the $d$ largest fractional parts should be ceiled.
>
> Sorting those fractions descending yields the total error to three decimals.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 prices 与 target"]) --> A["累加下取整和 mi，收集非零小数部分 dec"]
    A --> B{"target 在 [mi, mi + len(dec)] 内?"}
    B -->|"否"| C(["无法凑出目标，返回 -1"])
    B -->|"是"| D["计算需上取整个数 d = target - mi"]
    D --> E["将小数部分降序排序"]
    E --> F["前 d 项累加 1 - dec[i]，其余累加 dec[i]"]
    F --> Z(["格式化保留三位小数返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1058 Minimize Rounding Error to Meet Target.js](./1058%20Minimize%20Rounding%20Error%20to%20Meet%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-rounding-error-to-meet-target/description/
 */

/**
 * @param {string[]} prices
 * @param {number} target
 * @return {string}
 */
var minimizeError = function(prices, target) {
  const nums = prices.map(p => parseFloat(p));
  const floors = nums.map(n => Math.floor(n));
  const ceils = nums.map(n => Math.ceil(n));

  const minSum = floors.reduce((sum, f) => sum + f, 0);
  const maxSum = ceils.reduce((sum, c) => sum + c, 0);

  if (target < minSum || target > maxSum) {
    return '-1';
  }

  const ceilsNeeded = target - minSum;

  const items = nums.map((n, i) => ({
    floorError: n - floors[i],
    ceilError: ceils[i] - n,
    diff: (ceils[i] - n) - (n - floors[i])
  }));

  items.sort((a, b) => a.diff - b.diff);

  let totalError = 0;

  for (let i = 0; i < nums.length; i++) {
    if (i < ceilsNeeded) {
      totalError += items[i].ceilError;
    } else {
      totalError += items[i].floorError;
    }
  }

  return totalError.toFixed(3);
};
```

### Go

> 源码：[1058 Minimize Rounding Error to Meet Target.go](./1058%20Minimize%20Rounding%20Error%20to%20Meet%20Target.go)

```go
// @desc see:https://leetcode.com/problems/minimize-rounding-error-to-meet-target/description/

func minimizeError(prices []string, target int) string {
	arr := []float64{}
	mi := 0
	for _, p := range prices {
		price, _ := strconv.ParseFloat(p, 64)
		mi += int(math.Floor(price))
		d := price - float64(math.Floor(price))
		if d > 0 {
			arr = append(arr, d)
		}
	}
	if target < mi || target > mi+len(arr) {
		return "-1"
	}
	d := target - mi
	sort.Float64s(arr)
	ans := float64(d)
	for i := 0; i < d; i++ {
		ans -= arr[len(arr)-i-1]
	}
	for i := d; i < len(arr); i++ {
		ans += arr[len(arr)-i-1]
	}
	return fmt.Sprintf("%.3f", ans)
}
```

### Rust

> 源码：[1058 Minimize Rounding Error to Meet Target.rs](./1058%20Minimize%20Rounding%20Error%20to%20Meet%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-rounding-error-to-meet-target/description/

impl Solution {
    pub fn minimize_error(prices: Vec<String>, target: i32) -> String {
        let prices: Vec<f64> = prices
            .into_iter()
            .map(|x| x.parse::<f64>().unwrap())
            .collect();
        let floor: i32 = prices.iter().map(|x| x.floor() as i32).sum();
        let ceil: i32 = prices.iter().map(|x| x.ceil() as i32).sum();
        let n = prices.len();
        if target < floor || target > ceil {
            return "-1".to_string();
        }
        let m = (target - floor) as usize;
        let mut diff = vec![];
        for i in 0..n {
            if prices[i].floor() as i32 != prices[i].ceil() as i32 {
                diff.push(prices[i].ceil() as f64 - prices[i]);
            }
        }
        let mut sum = 0.0;
        diff.sort_by(|a, b| a.partial_cmp(b).unwrap());
        for i in 0..diff.len() {
            if i < m {
                sum += diff[i];
            } else {
                sum += 1.0 - diff[i];
            }
        }

        format!("{:.3}", sum)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1058](https://leetcode.cn/problems/minimize-rounding-error-to-meet-target/description/) · [LeetCode #1058](https://leetcode.com/problems/minimize-rounding-error-to-meet-target/description/)。
