# [3663. 出现频率最低的数字 (Find The Least Frequent Digit)](https://leetcode.cn/problems/find-the-least-frequent-digit/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-least-frequent-digit/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-least-frequent-digit/description/) · [源码文件](./3663%20Find%20The%20Least%20Frequent%20Digit.js)

## 题目描述

<p>给你一个整数 <code>n</code>，找出在其十进制表示中出现频率&nbsp;<strong>最低&nbsp;</strong>的数字。如果多个数字的出现频率相同，则选择&nbsp;<strong>最小&nbsp;</strong>的那个数字。</p>

<p>以整数形式返回所选的数字。</p>

<p>数字 <code>x</code> 的出现频率是指它在&nbsp;<code>n</code> 的十进制表示中的出现次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 1553322</span></p>

<p><strong>输出：</strong> 1</p>

<p><strong>解释：</strong></p>

<p>在 <code>n</code> 中，出现频率最低的数字是 1，它只出现了一次。所有其他数字都出现了两次。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 723344511</span></p>

<p><strong>输出：</strong> 2</p>

<p><strong>解释：</strong></p>

<p>在 <code>n</code> 中，出现频率最低的数字是 7、2 和 5，它们都只出现了一次。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 要在 $n$ 的十进制数字中找出现次数最少者，并列取最小数字。十个桶即可。
>
> 反复 $\textit{divmod}$ 累加 $0\ldots 9$ 的次数，再扫一遍桶，更新「次数为正且更小」的数字。
>
> 不出现的数字不参与比较。位数为 $O(\log n)$。

我们用一个数组 $\textit{cnt}$ 来统计每个数字出现的频率。遍历数字 $n$ 的每一位，更新 $\textit{cnt}$ 数组。

然后，我们用一个变量 $f$ 来记录当前出现频率最低的数字的频率，以及一个变量 $\textit{ans}$ 来记录对应的数字。

接下来，我们遍历 $\textit{cnt}$ 数组，如果 $0 \lt \textit{cnt}[x] \lt f$，说明我们找到了出现频率更低的数字，更新 $f = \textit{cnt}[x]$，以及 $\textit{ans} = x$。

遍历结束后，返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Among the decimal digits of $n$, we want the least frequent one, breaking ties toward the smaller digit. Ten buckets suffice.
>
> Peel digits with $\textit{divmod}$, then scan the buckets and keep the positive count that is strictly smaller.
>
> Digits that never occur are ignored. There are $O(\log n)$ digits.

We use an array $\textit{cnt}$ to count the frequency of each digit. We iterate through each digit of the number $n$ and update the $\textit{cnt}$ array.

Then, we use a variable $f$ to record the current lowest frequency among the digits, and a variable $\textit{ans}$ to record the corresponding digit.

Next, we iterate through the $\textit{cnt}$ array. If $0 < \textit{cnt}[x] < f$, it means we have found a digit with a lower frequency, so we update $f = \textit{cnt}[x]$ and $\textit{ans} = x$.

After the iteration, we return $\textit{ans}$ as the answer.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["初始化计数桶 cnt[0..9] = 0"]
    A --> B["循环取模 n % 10 累加频次并整除 10"]
    B --> C{"n 大于 0?"}
    C -->|"是"| B
    C -->|"否"| D["遍历数字 x = 0 到 9 找最小正频次"]
    D --> E{"cnt[x] 大于 0 且小于当前最小频次?"}
    E -->|"是"| F["更新最小频次与答案 ans = x"]
    E -->|"否"| Z(["遍历结束返回 ans"])
    F --> Z
```

## 代码实现 / Implementation

> 源码：[3663 Find The Least Frequent Digit.js](./3663%20Find%20The%20Least%20Frequent%20Digit.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-least-frequent-digit/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function getLeastFrequentDigit(n) {
    const cnt = Array(10).fill(0);
    for(; n; n = n / 10 | 0){
        cnt[n % 10]++;
    }
    let [ans, f] = [
        0,
        Number.MAX_SAFE_INTEGER
    ];
    for(let x = 0; x < 10; ++x){
        if (cnt[x] > 0 && cnt[x] < f) {
            f = cnt[x];
            ans = x;
        }
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3663](https://leetcode.cn/problems/find-the-least-frequent-digit/description/) · [LeetCode #3663](https://leetcode.com/problems/find-the-least-frequent-digit/description/)。
