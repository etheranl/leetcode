# [1117. H2O 生成 (Building H2O)](https://leetcode.cn/problems/building-h2o/description/)

> **难度**：中等 (`Medium`) | **分类**：`Concurrency` | **标签**：`多线程`
>
> [力扣中文题面](https://leetcode.cn/problems/building-h2o/description/) · [LeetCode 英文题面](https://leetcode.com/problems/building-h2o/description/) | 源码：[Python](./1117%20Building%20H2O.py)

## 题目描述

<p>现在有两种线程，氧 <code>oxygen</code> 和氢 <code>hydrogen</code>，你的目标是组织这两种线程来产生水分子。</p>

<p>存在一个屏障（barrier）使得每个线程必须等候直到一个完整水分子能够被产生出来。</p>

<p>氢和氧线程会被分别给予 <code>releaseHydrogen</code> 和 <code>releaseOxygen</code> 方法来允许它们突破屏障。</p>

<p>这些线程应该三三成组突破屏障并能立即组合产生一个水分子。</p>

<p>你必须保证产生一个水分子所需线程的结合必须发生在下一个水分子产生之前。</p>

<p>换句话说:</p>

<ul>
	<li>如果一个氧线程到达屏障时没有氢线程到达，它必须等候直到两个氢线程到达。</li>
	<li>如果一个氢线程到达屏障时没有其它线程到达，它必须等候直到一个氧线程和另一个氢线程到达。</li>
</ul>

<p>书写满足这些限制条件的氢、氧线程同步代码。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入: </strong>water = "HOH"
<strong>输出: </strong>"HHO"
<strong>解释:</strong> "HOH" 和 "OHH" 依然都是有效解。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入: </strong>water = "OOHHHH"
<strong>输出: </strong>"HHOHHO"
<strong>解释:</strong> "HOHHHO", "OHHHHO", "HHOHOH", "HOHHOH", "OHHHOH", "HHOOHH", "HOHOHH" 和 "OHHOHH" 依然都是有效解。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 * n == water.length</code></li>
	<li><code>1 &lt;= n &lt;= 20</code></li>
	<li><code>water[i] == 'O' or 'H'</code></li>
	<li>输入字符串&nbsp;<code>water</code>&nbsp;中的 <font color="#c7254e"><font face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size:12.6px"><span style="background-color:#f9f2f4">'H'</span></span></font></font>&nbsp;总数将会是 <code>2 * n</code> 。</li>
	<li>输入字符串&nbsp;<code>water</code>&nbsp;中的 <font color="#c7254e"><font face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size:12.6px"><span style="background-color:#f9f2f4">'O'</span></span></font></font>&nbsp;总数将会是 <code>n</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 分子须按 $H_2O$ 的组成释放，不能先放出三个氢或两个氧。氢信号量初值为 $2$、氧为 $0$：两个氢到达后打开氧许可；一个氧释放后再补回两个氢许可，从而每轮恰好两个 H 与一个 O。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Molecules must be released as $H_2O$; three hydrogens or two oxygens must not go out first. The hydrogen semaphore starts at $2$ and oxygen at $0$: two hydrogens unlock oxygen, and one oxygen restores two hydrogen permits, so each round is exactly two H and one O.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化信号量 h = 2, o = 0"]) --> A["hydrogen 线程 acquire(h) 并输出 H"]
    A --> B{"已集齐 2 个氢（h 计数归 0）?"}
    B -->|"是"| C["执行 release(o) 放行氧线程"]
    B -->|"否"| A
    C --> D["oxygen 线程 acquire(o) 并输出 O"]
    D --> E["执行两次 release(h) 补回 2 个氢许可"]
    E --> Z(["形成完整 H2O 分子并进入下一轮"])
```

## 代码实现 / Implementation

### Python

> 源码：[1117 Building H2O.py](./1117%20Building%20H2O.py)

```python
# @desc see:https://leetcode.com/problems/building-h2o/description/

from threading import Semaphore


class H2O:
    def __init__(self):
        self.h = Semaphore(2)
        self.o = Semaphore(0)

    def hydrogen(self, releaseHydrogen: "Callable[[], None]") -> None:
        self.h.acquire()
        # releaseHydrogen() outputs "H". Do not change or remove this line.
        releaseHydrogen()
        if self.h._value == 0:
            self.o.release()

    def oxygen(self, releaseOxygen: "Callable[[], None]") -> None:
        self.o.acquire()
        # releaseOxygen() outputs "O". Do not change or remove this line.
        releaseOxygen()
        self.h.release(2)
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1117](https://leetcode.cn/problems/building-h2o/description/) · [LeetCode #1117](https://leetcode.com/problems/building-h2o/description/)。
