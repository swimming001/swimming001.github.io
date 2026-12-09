---
title: '一切从埃筛的时间复杂度开始'
publishDate: '2026-06-06 20:03:50'
description: '从埃拉托斯特尼筛法的复杂度分析出发，经由默滕斯定理与欧拉乘积，逐步走入质数分布的核心规律。'
tags: ['算法', '数学']
draft: false
---

> 从朴素筛法的复杂度分析出发，逐步走入质数分布的核心规律。

---

## 1. 埃拉托斯特尼筛法 (Sieve of Eratosthenes)

找出所有不超过 $N$ 的质数的经典算法：

1. 列出从 $2$ 到 $N$ 的所有整数。
2. 从 $p=2$ 开始，划去所有 $p$ 的倍数（$p^2, p^2+p, \dots$）。
3. 找到下一个未被划去的数作为新的 $p$，重复直到 $p > \sqrt{N}$。

最后未被划去的数即为质数。

---

## 2. 朴素复杂度：为什么是 $O(N \log N)$ 的错觉？

初看，每个质数 $p$ 需划去约 $N/p$ 个数，总操作次数大约为：

$$
\sum_{p \le N} \frac{N}{p} = N \sum_{p \le N} \frac{1}{p}
$$

如果直接用：

$$
\sum_{p \le N} \frac{1}{p} \approx \log \log N
$$

当然就得到 $O(N \log \log N)$。

但推导这一估计本身，就需要解析数论的支持。若没有这一结果，人们可能会误用调和级数上界：

$$
\sum_{n \le N} \frac{1}{n} \sim \log N
$$

从而错误认为复杂度为 $O(N \log N)$。

---

## 3. 精确分析：$O(N \log \log N)$ 的出处

埃筛真正的操作次数为：

$$
C(N) = \sum_{p \le \sqrt{N}} \left(\frac{N}{p} - p + 1\right) + \text{剩余部分}
$$

主项为：

$$
N \sum_{p \le \sqrt{N}} \frac{1}{p}
$$

因此，复杂度常数直接由 **质数倒数和** 的渐近行为决定。

---

## 4. 质数倒数和与默滕斯第二定理

默滕斯第二定理（1874）给出了精确估计：

$$
\sum_{p \le x} \frac{1}{p} = \log \log x + M + o(1)
$$

其中 $M \approx 0.26149$ 为默滕斯常数。

代入 $x = \sqrt{N}$，得：

$$
\sum_{p \le \sqrt{N}} \frac{1}{p} = \log \log \sqrt{N} + M + o(1) = \log \log N - \log 2 + M + o(1)
$$

因此埃筛的总操作次数为：

$$
C(N) = N (\log \log N + O(1))
$$

这就是经典结论：

**埃筛时间复杂度为 $O(N \log \log N)$。**

---

## 5. 默滕斯第二定理如何得来？

默滕斯第二定理的推导正是从欧拉乘积出发：

$$
\zeta(s) = \sum_{n=1}^{\infty} \frac{1}{n^s} = \prod_p \frac{1}{1 - p^{-s}}, \quad (s > 1)
$$

取对数：

$$
\log \zeta(s) = \sum_p \frac{1}{p^s} + \text{高阶项}
$$

利用

$$
\zeta(s) = \frac{1}{s-1} + \gamma + \cdots
$$

在 $s=1$ 的极点展开，得到：

$$
\sum_p \frac{1}{p^s} = -\log(s-1) - C + o(1), \quad (s \to 1^+)
$$

再通过 Tauber 型定理（或阿贝尔求和）即可反演出：

$$
\sum_{p \le x} \frac{1}{p} = \log \log x + M + o(1)
$$

所以，

**埃筛的 $O(N \log \log N)$ 本质上等价于质数倒数和发散的速度为 $\log \log x$。**

---

## 6. 更进一步：常数因子与默滕斯第三定理

更精细的分析表明，埃筛的实际执行次数常数与连乘积有关。

在筛法中，未被划去的数的比例近似为：

$$
\prod_{p \le \sqrt{N}} \left(1 - \frac{1}{p}\right)
$$

默滕斯第三定理给出：

$$
\prod_{p \le x} \left(1 - \frac{1}{p}\right) \sim \frac{e^{-\gamma}}{\log x}
$$

代入 $x = \sqrt{N}$ 得比例约为：

$$
\frac{2 e^{-\gamma}}{\log N}
$$

与埃筛剩余质数的计数一致。

这从另一角度印证了复杂度常数中蕴含的 $e^{-\gamma}$ 因子。

---

## 7. 从埃筛到素数定理（质数密度）

埃筛的复杂度是 $\pi(N)$ 与 $\sum 1/p$ 共同作用的结果。

默滕斯定理虽然是中间结果，却暗示了更深的规律。

利用默滕斯第一定理：

$$
\sum_{p \le x} \frac{\log p}{p} = \log x + O(1)
$$

可以推出切比雪夫估计，并最终通过复分析证明素数定理：

$$
\pi(x) \sim \frac{x}{\log x}
$$

也就是说，

**埃筛复杂度 $O(N \log \log N)$ 里那个双重对数，恰是质数密度为 $1/\log N$ 的直接体现。**

---

## 8. 逻辑链条总览

```mermaid
graph TD
    A["埃筛操作计数<br/> N Σ 1/p"] --> B["需要估计<br/> Σ_{p≤x} 1/p"]
    B --> C["默滕斯第二定理<br/> Σ 1/p = loglog x + M + o(1)"]
    C --> D["埃筛复杂度<br/> O(N log log N)"]
    C --> E["默滕斯第三定理<br/> ∏ (1-1/p) ~ e^{-γ} / log x"]
    C --> F["默滕斯第一定理<br/> Σ (log p)/p = log x + O(1)"]
    F --> G["素数定理<br/> π(x) ~ x / log x"]
    D --> H["质数密度 ~ 1/log x"]
    G --> H
    B --> I["欧拉乘积<br/> ζ(s)=∏ (1-p^{-s})^{-1}"]
    C --> I
    F --> I
```
