# [2960. 统计已测试设备 (Count Tested Devices After Test Operations)](https://leetcode.cn/problems/count-tested-devices-after-test-operations/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`计数`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/count-tested-devices-after-test-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-tested-devices-after-test-operations/description/) | 源码：[JavaScript](./2960%20Count%20Tested%20Devices%20After%20Test%20Operations.js) · [Go](./2960%20Count%20Tested%20Devices%20After%20Test%20Operations.go) · [Rust](./2960%20Count%20Tested%20Devices%20After%20Test%20Operations.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 、下标从<strong> 0 </strong>开始的整数数组 <code>batteryPercentages</code> ，表示 <code>n</code> 个设备的电池百分比。</p>

<p>你的任务是按照顺序测试每个设备 <code>i</code>，执行以下测试操作：</p>

<ul>
	<li>如果 <code>batteryPercentages[i]</code> <strong>大于</strong> <code>0</code>：
    <ul>
    	<li><strong>增加</strong> 已测试设备的计数。</li>
    	<li>将下标&nbsp;<code>j</code> 在 <code>[i + 1, n - 1]</code> 的所有设备的电池百分比减少 <code>1</code>，确保它们的电池百分比<strong> 不会低于</strong> <code>0</code> ，即 <code>batteryPercentages[j] = max(0, batteryPercentages[j] - 1)</code>。</li>
    	<li>移动到下一个设备。</li>
    </ul>
    </li>
    <li>否则，移动到下一个设备而不执行任何测试。</li>

</ul>

<p>返回一个整数，表示按顺序执行测试操作后 <strong>已测试设备</strong> 的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>batteryPercentages = [1,1,2,1,3]
<strong>输出：</strong>3
<strong>解释：</strong>按顺序从设备 0 开始执行测试操作：
在设备 0 上，batteryPercentages[0] &gt; 0 ，现在有 1 个已测试设备，batteryPercentages 变为 [1,0,1,0,2] 。
在设备 1 上，batteryPercentages[1] == 0 ，移动到下一个设备而不进行测试。
在设备 2 上，batteryPercentages[2] &gt; 0 ，现在有 2 个已测试设备，batteryPercentages 变为 [1,0,1,0,1] 。
在设备 3 上，batteryPercentages[3] == 0 ，移动到下一个设备而不进行测试。
在设备 4 上，batteryPercentages[4] &gt; 0 ，现在有 3 个已测试设备，batteryPercentages 保持不变。
因此，答案是 3 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>batteryPercentages = [0,1,2]
<strong>输出：</strong>2
<strong>解释：</strong>按顺序从设备 0 开始执行测试操作：
在设备 0 上，batteryPercentages[0] == 0 ，移动到下一个设备而不进行测试。
在设备 1 上，batteryPercentages[1] &gt; 0 ，现在有 1 个已测试设备，batteryPercentages 变为 [0,1,1] 。
在设备 2 上，batteryPercentages[2] &gt; 0 ，现在有 2 个已测试设备，batteryPercentages 保持不变。
因此，答案是 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == batteryPercentages.length &lt;= 100 </code></li>
	<li><code>0 &lt;= batteryPercentages[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 测试一台电量仍为正的设备后，其后所有设备电量减 $1$。已测台数 $\textit{ans}$ 恰等于该设备之前被减去的总量，故电量 $x$ 能被测试当且仅当 $x>\textit{ans}$。
>
> $n \le 100$，扫描累加布尔值即可，不必修改数组。

假设我们当前已测试的设备数量为 $\textit{ans}$，当测试新的一台设备 $i$ 时，它的剩余电量为 $\max(0, \textit{batteryPercentages}[i] - \textit{ans})$，如果剩余电量大于 $0$，则说明这台设备可以进行测试，此时我们需要将 $\textit{ans}$ 增加 $1$。

最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Testing a still-positive device decrements every later battery. The number already tested, $\textit{ans}$, is exactly the total subtracted before the current device, so it is testable iff $x>\textit{ans}$.
>
> $n \le 100$; accumulate the predicate without rewriting the array.

Assume that the current number of devices we have tested is $\textit{ans}$. When testing a new device $i$, its remaining battery is $\max(0, \textit{batteryPercentages}[i] - \textit{ans})$. If the remaining battery is greater than $0$, it means this device can be tested, and we need to increase $\textit{ans}$ by $1$.

Finally, return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入电量数组 batteryPercentages"]) --> A["初始化已测试数 ans=0"]
    A --> B["顺序遍历每台设备电量 x"]
    B --> C{"x 大于 ans (剩余电量大于 0)?"}
    C -->|"是"| D["测试该设备：ans++"]
    C -->|"否"| E["跳过设备"]
    D --> F{"遍历结束?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2960 Count Tested Devices After Test Operations.js](./2960%20Count%20Tested%20Devices%20After%20Test%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-tested-devices-after-test-operations/description/
 */

/**
 * @param {number[]} batteryPercentages
 * @return {number}
 */
function countTestedDevices(batteryPercentages) {
    let ans = 0;
    for (const x of batteryPercentages){
        ans += x > ans ? 1 : 0;
    }
    return ans;
}
```

### Go

> 源码：[2960 Count Tested Devices After Test Operations.go](./2960%20Count%20Tested%20Devices%20After%20Test%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/count-tested-devices-after-test-operations/description/

func countTestedDevices(batteryPercentages []int) (ans int) {
	for _, x := range batteryPercentages {
		if x > ans {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2960 Count Tested Devices After Test Operations.rs](./2960%20Count%20Tested%20Devices%20After%20Test%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/count-tested-devices-after-test-operations/description/

impl Solution {
    pub fn count_tested_devices(battery_percentages: Vec<i32>) -> i32 {
        let mut ans = 0;
        for x in battery_percentages {
            ans += if x > ans { 1 } else { 0 };
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2960](https://leetcode.cn/problems/count-tested-devices-after-test-operations/description/) · [LeetCode #2960](https://leetcode.com/problems/count-tested-devices-after-test-operations/description/)。
