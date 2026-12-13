# [1226. 哲学家进餐 (The Dining Philosophers)](https://leetcode.cn/problems/the-dining-philosophers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Concurrency` | **标签**：`多线程`
>
> [力扣中文题面](https://leetcode.cn/problems/the-dining-philosophers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-dining-philosophers/description/) | 源码：[Python](./1226%20The%20Dining%20Philosophers.py)

## 题目描述

<p>5 个沉默寡言的哲学家围坐在圆桌前，每人面前一盘意面。叉子放在哲学家之间的桌面上。（5 个哲学家，5 根叉子）</p>

<p>所有的哲学家都只会在思考和进餐两种行为间交替。哲学家只有同时拿到左边和右边的叉子才能吃到面，而同一根叉子在同一时间只能被一个哲学家使用。每个哲学家吃完面后都需要把叉子放回桌面以供其他哲学家吃面。只要条件允许，哲学家可以拿起左边或者右边的叉子，但在没有同时拿到左右叉子时不能进食。</p>

<p>假设面的数量没有限制，哲学家也能随便吃，不需要考虑吃不吃得下。</p>

<p>设计一个进餐规则（并行算法）使得每个哲学家都不会挨饿；也就是说，在没有人知道别人什么时候想吃东西或思考的情况下，每个哲学家都可以在吃饭和思考之间一直交替下去。</p>

<p><img alt="" src="./images/an_illustration_of_the_dining_philosophers_problem.png" style="height: 415px; width: 400px;" /></p>

<p><em>问题描述和图片来自维基百科&nbsp;<a href="https://en.wikipedia.org/wiki/Dining_philosophers_problem" target="_blank">wikipedia.org</a></em></p>

<p>&nbsp;</p>

<p>哲学家从&nbsp;<strong>0</strong> 到 <strong>4</strong> 按 <strong>顺时针</strong> 编号。请实现函数&nbsp;<code>void wantsToEat(philosopher, pickLeftFork, pickRightFork, eat, putLeftFork, putRightFork)</code>：</p>

<ul>
	<li><code>philosopher</code>&nbsp;哲学家的编号。</li>
	<li><code>pickLeftFork</code>&nbsp;和&nbsp;<code>pickRightFork</code>&nbsp;表示拿起左边或右边的叉子。</li>
	<li><code>eat</code>&nbsp;表示吃面。</li>
	<li><code>putLeftFork</code>&nbsp;和&nbsp;<code>putRightFork</code>&nbsp;表示放下左边或右边的叉子。</li>
	<li>由于哲学家不是在吃面就是在想着啥时候吃面，所以思考这个方法没有对应的回调。</li>
</ul>

<p>给你 5 个线程，每个都代表一个哲学家，请你使用类的同一个对象来模拟这个过程。在最后一次调用结束之前，可能会为同一个哲学家多次调用该函数。</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>[[3,2,1],[3,1,1],[3,0,3],[3,1,2],[3,2,2],[4,2,1],[4,1,1],[2,2,1],[2,1,1],[1,2,1],[2,0,3],[2,1,2],[2,2,2],[4,0,3],[4,1,2],[4,2,2],[1,1,1],[1,0,3],[1,1,2],[1,2,2],[0,1,1],[0,2,1],[0,0,3],[0,1,2],[0,2,2]]
<strong>解释:</strong>
n 表示每个哲学家需要进餐的次数。
输出数组描述了叉子的控制和进餐的调用，它的格式如下：
output[i] = [a, b, c] (3个整数)
- a 哲学家编号。
- b 指定叉子：{1 : 左边, 2 : 右边}.
- c 指定行为：{1 : 拿起, 2 : 放下, 3 : 吃面}。
如 [4,2,1] 表示 4 号哲学家拿起了右边的叉子。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 60</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 五位哲人共用五把叉，邻座争用同一把叉时若获取顺序不一致可能死锁。每次就餐只触及本人左手与右手两把叉。
>
> $\textit{scoped\_lock}$ 按给定顺序锁定两把互斥量并在作用域结束时反向释放，保证同一对叉上的临界区互斥，而不波及不相邻的哲人。
>
> 将叉子 $i$ 与 $(i+1)\bmod 5$ 交给第 $i$ 位哲人，拿叉、进食、放叉均在锁内完成，从而避免循环等待。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Five philosophers share five forks. Neighbors contend for the same fork; inconsistent lock order can deadlock. A meal touches only the left and right forks of that philosopher.
>
> $\textit{scoped\_lock}$ acquires two mutexes in the given order and releases them in reverse at the end of the scope, so the critical section on that pair is exclusive without blocking non-adjacent philosophers.
>
> Philosopher $i$ takes forks $i$ and $(i+1)\bmod 5$; pick, eat, and put all run under the lock, which prevents a wait cycle.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["哲学家 i 请求进餐"]) --> A["确定左右叉编号 i 与 (i+1)%5"]
    A --> B["使用 scoped_lock 同时锁定两把叉子互斥量"]
    B --> C["依次执行拿左叉、拿右叉与进餐 eat"]
    C --> D["依次放下左右叉"]
    D --> E["退出临界区按序自动释放两把锁"]
    E --> Z(["完成本次无死锁进餐"])
```

## 代码实现 / Implementation

### Python

> 源码：[1226 The Dining Philosophers.py](./1226%20The%20Dining%20Philosophers.py)

```python
# @desc see:https://leetcode.com/problems/the-dining-philosophers/description/

# Time:  O(n)
# Space: O(1)

import threading


class DiningPhilosophers(object):
    def __init__(self):
        self._l = [threading.Lock() for _ in xrange(5)]

    # call the functions directly to execute, for example, eat()
    def wantsToEat(self, philosopher, pickLeftFork, pickRightFork, eat, putLeftFork, putRightFork):
        """
        :type philosopher: int
        :type pickLeftFork: method
        :type pickRightFork: method
        :type eat: method
        :type putLeftFork: method
        :type putRightFork: method
        :rtype: void
        """
        left, right = philosopher, (philosopher+4)%5
        first, second = left, right
        if  philosopher%2 == 0:
            first, second = left, right
        else:
            first, second = right, left

        with self._l[first]:
            with self._l[second]:
                pickLeftFork()
                pickRightFork()
                eat()
                putLeftFork()
                putRightFork()
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #1226](https://leetcode.cn/problems/the-dining-philosophers/description/) · [LeetCode #1226](https://leetcode.com/problems/the-dining-philosophers/description/)。
