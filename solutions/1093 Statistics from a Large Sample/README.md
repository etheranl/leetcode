# [1093. 大样本统计 (Statistics from a Large Sample)](https://leetcode.cn/problems/statistics-from-a-large-sample/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`概率与统计`
>
> [力扣中文题面](https://leetcode.cn/problems/statistics-from-a-large-sample/description/) · [LeetCode 英文题面](https://leetcode.com/problems/statistics-from-a-large-sample/description/) | 源码：[JavaScript](./1093%20Statistics%20from%20a%20Large%20Sample.js) · [Go](./1093%20Statistics%20from%20a%20Large%20Sample.go) · [Rust](./1093%20Statistics%20from%20a%20Large%20Sample.rs)

## 题目描述

<p>我们对&nbsp;<code>0</code>&nbsp;到&nbsp;<code>255</code>&nbsp;之间的整数进行采样，并将结果存储在数组&nbsp;<code>count</code>&nbsp;中：<code>count[k]</code>&nbsp;就是整数&nbsp;<code>k</code> 在样本中出现的次数。</p>

<p>计算以下统计数据:</p>

<ul>
	<li><code>minimum</code>&nbsp;：样本中的最小元素。</li>
	<li><code>maximum</code>&nbsp;：样品中的最大元素。</li>
	<li><code>mean</code>&nbsp;：样本的平均值，计算为所有元素的总和除以元素总数。</li>
	<li><code>median</code>&nbsp;：
	<ul>
		<li>如果样本的元素个数是奇数，那么一旦样本排序后，中位数 <code>median</code> 就是中间的元素。</li>
		<li>如果样本中有偶数个元素，那么中位数<code>median</code> 就是样本排序后中间两个元素的平均值。</li>
	</ul>
	</li>
	<li><code>mode</code>&nbsp;：样本中出现次数最多的数字。保众数是 <strong>唯一</strong> 的。</li>
</ul>

<p>以浮点数数组的形式返回样本的统计信息<em>&nbsp;</em><code>[minimum, maximum, mean, median, mode]</code>&nbsp;。与真实答案误差在<em>&nbsp;</em><code>10<sup>-5</sup></code><em>&nbsp;</em>内的答案都可以通过。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>count = [0,1,3,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
<strong>输出：</strong>[1.00000,3.00000,2.37500,2.50000,3.00000]
<strong>解释：</strong>用count表示的样本为[1,2,2,2,3,3,3,3]。
最小值和最大值分别为1和3。
均值是(1+2+2+2+3+3+3+3) / 8 = 19 / 8 = 2.375。
因为样本的大小是偶数，所以中位数是中间两个元素2和3的平均值，也就是2.5。
众数为3，因为它在样本中出现的次数最多。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>count = [0,4,3,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
<strong>输出：</strong>[1.00000,4.00000,2.18182,2.00000,1.00000]
<strong>解释：</strong>用count表示的样本为[1,1,1,1,2,2,3,3,3,4,4]。
最小值为1，最大值为4。
平均数是(1+1+1+1+2+2+2+3+3+4+4)/ 11 = 24 / 11 = 2.18181818…(为了显示，输出显示了整数2.18182)。
因为样本的大小是奇数，所以中值是中间元素2。
众数为1，因为它在样本中出现的次数最多。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>count.length == 256</code></li>
	<li><code>0 &lt;= count[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= sum(count) &lt;= 10<sup>9</sup></code></li>
	<li>&nbsp;<code>count</code>&nbsp;的众数是 <strong>唯一</strong> 的</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 样本以 $0..255$ 的频次给出，总数可达 $10^9$，不能展开。最小、最大、和、众数都可以在扫频次数组时得到；中位数则要按累计频次定位第 $k$ 个元素。
>
> 一遍扫描更新 $mi,mx,s,\textit{cnt}$ 以及频次最大的 $\textit{mode}$。`find(i)` 沿 $\textit{count}$ 累加直到达到第 $i$ 个样本。
>
> 总数为奇数取正中一个，偶数取中间两个的平均，再与均值 $s/\textit{cnt}$ 一起返回。

我们直接根据题目描述模拟即可，定义以下变量：

- 变量 $mi$ 表示最小值；
- 变量 $mx$ 表示最大值；
- 变量 $s$ 表示总和；
- 变量 $\textit{cnt}$ 表示总个数；
- 变量 $\textit{mode}$ 表示众数。

我们遍历数组 $\textit{count}$，对于当前遍历到的数字 $\textit{count}[k]$，如果 $\textit{count}[k] \gt 0$，那么我们做以下更新操作：

- 更新 $mi = \min(mi, k)$；
- 更新 $mx = \max(mx, k)$；
- 更新 $s = s + k \times \textit{count}[k]$；
- 更新 $\textit{cnt} = \textit{cnt} + \textit{count}[k]$；
- 如果 $\textit{count}[k] \gt \textit{count}[\textit{mode}]$，那么更新 $\textit{mode} = k$。

遍历结束后，我们再根据 $\textit{cnt}$ 的奇偶性来计算中位数 $\textit{median}$，如果 $\textit{cnt}$ 是奇数，那么中位数就是第 $\lfloor \frac{\textit{cnt}}{2} \rfloor + 1$ 个数字，如果 $\textit{cnt}$ 是偶数，那么中位数就是第 $\lfloor \frac{\textit{cnt}}{2} \rfloor$ 和第 $\lfloor \frac{\textit{cnt}}{2} \rfloor + 1$ 个数字的平均值。

> 这里我们通过一个简单的辅助函数 $\textit{find}(i)$ 来找到第 $i$ 个数字，具体实现可以参考下面的代码。

最后，我们将 $mi, mx, \frac{s}{\textit{cnt}}, \textit{median}, \textit{mode}$ 放入答案数组中返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{count}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The sample is a frequency table on $0..255$ with up to $10^9$ points, so it cannot be expanded. Min, max, sum, and mode come from one scan; the median is the $k$-th item in the cumulative counts.
>
> The scan updates $mi,mx,s,\textit{cnt}$ and the mode (largest frequency). `find(i)` walks `count` until the running total reaches $i$.
>
> An odd length takes the middle value; an even length averages the two central values. Mean is $s/\textit{cnt}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入频次数组 count[0..255]"]) --> A["扫描更新最小 mi、最大 mx、总和 s、总数 cnt 与众数 mode"]
    A --> B["定义 find(rank) 累加频次定位第 rank 个样本值"]
    B --> C{"样本总数 cnt 为奇数?"}
    C -->|"是"| D["中位数取 find((cnt + 1) / 2)"]
    C -->|"否"| E["中位数取 find(cnt / 2) 与 find(cnt / 2 + 1) 均值"]
    D --> Z(["返回 [mi, mx, s / cnt, median, mode]"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1093 Statistics from a Large Sample.js](./1093%20Statistics%20from%20a%20Large%20Sample.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/statistics-from-a-large-sample/description/
 */

/**
 * @param {number[]} count
 * @return {number[]}
 */
function sampleStats(count) {
    const find = (i)=>{
        for(let k = 0, t = 0;; ++k){
            t += count[k];
            if (t >= i) {
                return k;
            }
        }
    };
    let mi = 1 << 30;
    let mx = -1;
    let [s, cnt, mode] = [
        0,
        0,
        0
    ];
    for(let k = 0; k < count.length; ++k){
        if (count[k] > 0) {
            mi = Math.min(mi, k);
            mx = Math.max(mx, k);
            s += k * count[k];
            cnt += count[k];
            if (count[k] > count[mode]) {
                mode = k;
            }
        }
    }
    const median = cnt % 2 === 1 ? find((cnt >> 1) + 1) : (find(cnt >> 1) + find((cnt >> 1) + 1)) / 2;
    return [
        mi,
        mx,
        s / cnt,
        median,
        mode
    ];
}
```

### Go

> 源码：[1093 Statistics from a Large Sample.go](./1093%20Statistics%20from%20a%20Large%20Sample.go)

```go
// @desc see:https://leetcode.com/problems/statistics-from-a-large-sample/description/

func sampleStats(count []int) []float64 {
	find := func(i int) int {
		for k, t := 0, 0; ; k++ {
			t += count[k]
			if t >= i {
				return k
			}
		}
	}
	mi, mx := 1<<30, -1
	s, cnt, mode := 0, 0, 0
	for k, x := range count {
		if x > 0 {
			mi = min(mi, k)
			mx = max(mx, k)
			s += k * x
			cnt += x
			if x > count[mode] {
				mode = k
			}
		}
	}
	var median float64
	if cnt&1 == 1 {
		median = float64(find(cnt/2 + 1))
	} else {
		median = float64(find(cnt/2)+find(cnt/2+1)) / 2
	}
	return []float64{float64(mi), float64(mx), float64(s) / float64(cnt), median, float64(mode)}
}
```

### Rust

> 源码：[1093 Statistics from a Large Sample.rs](./1093%20Statistics%20from%20a%20Large%20Sample.rs)

```rust
// @desc see:https://leetcode.com/problems/statistics-from-a-large-sample/description/

impl Solution {
    pub fn sample_stats(count: Vec<i32>) -> Vec<f64> {
        let count: &[_; 256] = count.as_slice().try_into().unwrap();

        let make_iter = || {
            count
                .iter()
                .zip(0_u32..)
                .map(|(&count, value)| (value, count.cast_unsigned()))
        };

        // Minimum.

        let min = count.iter().position(|&value| value != 0).unwrap() as u32;

        // Maximum.

        let max = count.iter().rposition(|&value| value != 0).unwrap() as u32;

        // Mean and mode.

        let mut sum = 0_u64;
        let mut total_count = 0_u32;
        let mut mode = 0;
        let mut max_count = 0_u32;

        for (value, count) in make_iter() {
            sum += u64::from(value) * u64::from(count);
            total_count += count;

            if count > max_count {
                mode = value;
                max_count = count;
            }
        }

        #[expect(clippy::cast_precision_loss, reason = "optimal")]
        let mean = (sum as f64) / f64::from(total_count);

        // Median.

        let mut current = (0, 0);
        let mut iter = make_iter();

        let mut next = |mut n: u32| {
            while n != 0 {
                while current.1 == 0 {
                    current = iter.next().unwrap();
                }

                if let Some(next_n) = n.checked_sub(current.1) {
                    n = next_n;
                    current.1 = 0;
                } else {
                    current.1 -= n;

                    break;
                }
            }

            current.0
        };

        let left = next(total_count.div_ceil(2));

        let median = if total_count.is_multiple_of(2) {
            f64::from(left + next(1)) / 2.0
        } else {
            f64::from(left)
        };

        vec![f64::from(min), f64::from(max), mean, median, f64::from(mode)]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1093](https://leetcode.cn/problems/statistics-from-a-large-sample/description/) · [LeetCode #1093](https://leetcode.com/problems/statistics-from-a-large-sample/description/)。
