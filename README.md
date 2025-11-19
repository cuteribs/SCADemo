---
marp: false
theme: gaia
class: lead
paginate: true
backgroundColor: #fff
backgroundImage: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect fill="%23f0f8ff" width="200" height="200"/></svg>')
---

![bg](https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80)

# **SCA扫描：现代软件安全的基石**
### 软件成分分析的重要性与实践

安全技术专家分享会
<!-- _footer: "内部技术分享 · 请勿外传" -->

---

## 目录

1. **SCA概述** - 什么是软件成分分析
2. **安全现状** - 为什么SCA至关重要
3. **工作原理** - SCA如何检测漏洞
4. **最佳实践** - 企业级SCA实施策略
5. **工具对比** - 主流SCA方案解析
6. **案例分享** - 真实安全事件分析

---

## 1. 什么是SCA？

**Software Composition Analysis (软件成分分析)**

> 识别和分析软件中使用的第三方组件、库和依赖项的安全风险

```mermaid
graph LR
    A[源代码] --> B[第三方依赖]
    B --> C[已知漏洞]
    B --> D[许可证风险]
    B --> E[恶意代码]
```