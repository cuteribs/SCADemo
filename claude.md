---
marp: true
theme: default
paginate: true
---

<!-- _class: lead -->

# 🔒 SCA扫描的重要性
## 复盘与实例演示

**软件开发安全技术专家**
2025年11月17日

---

# 📋 今日议程

1. SCA核心概念回顾
2. 为什么我们需要重新讨论SCA
3. 真实案例：lodash原型污染漏洞
4. .NET生态中的SCA实践
5. 代价与教训
6. 行动计划

---

<!-- _class: lead -->

# 第一部分
## SCA核心概念回顾

---

# 什么是SCA？

**Software Composition Analysis** - 软件成分分析

核心功能：
- 🔍 识别项目中所有第三方依赖
- 🛡️ 检测已知安全漏洞（CVE）
- 📜 分析开源许可证合规性
- 📊 提供依赖关系可视化
- ⚡ 自动化漏洞修复建议

---

# SCA在现代软件开发中的位置

```
开发流程              安全检查
  ↓                    ↓
代码编写    →    SAST (静态代码分析)
  ↓                    ↓
依赖管理    →    SCA (成分分析) ← 今日重点
  ↓                    ↓
构建部署    →    DAST (动态分析)
  ↓                    ↓
运行监控    →    RASP (运行时保护)
```

---

<!-- _class: lead -->

# 第二部分
## 为什么需要重新讨论SCA

---

# 复盘：前两年的推广情况

**✅ 成果**
- 团队对SCA概念有基本认知
- 部分项目集成了扫描工具
- 建立了漏洞修复流程

**❌ 不足**
- 执行力度不足，流于形式
- 部分团队认为"不会发生在我身上"
- CI/CD集成覆盖率低于50%

---

# 现状：为什么仍然重要？

**数据说话**

- 83% 的应用包含开源组件
- 平均每个应用有147个漏洞
- 修复时间平均需要52天
- 84% 的代码库包含至少一个已知漏洞

**来源：Synopsys 2024 OSSRA报告**

---

<!-- _class: lead -->

# 第三部分
## 真实案例：lodash原型污染

---

# 案例背景

本演示项目中的 `lodashCase` 文件夹：

- Node.js + Express 简单服务器
- 使用 lodash 库处理数据
- **未执行SCA扫描**
- **未更新依赖版本**

---

# 漏洞代码示例

```javascript
// server.js
const express = require('express');
const _ = require('lodash'); // 假设版本 4.17.19

const app = express();
app.use(express.json());

app.post('/merge', (req, res) => {
  const result = _.merge({}, req.body); // ⚠️ 危险点
  res.json(result);
});

app.listen(3000);
```

---

# CVE-2021-23337：原型污染漏洞

**漏洞详情**
- 影响版本：lodash < 4.17.21
- CVSS评分：7.4 (高危)
- 发现时间：2021年2月

**攻击原理**
攻击者通过构造恶意输入，污染JavaScript对象原型链

---

# 攻击演示

**恶意请求**
```json
POST /merge
{
  "__proto__": {
    "isAdmin": true,
    "role": "admin"
  }
}
```

**后果**
```javascript
const user = {}; // 任何新对象
console.log(user.isAdmin); // true - 全局污染！
```

---

# 实际影响

**可能导致的安全问题：**

1. 🔓 权限提升（绕过认证）
2. 💉 远程代码执行（RCE）
3. 🔄 拒绝服务（DoS）
4. 📤 敏感数据泄露

**如果有SCA扫描：**
✅ 在开发阶段就能检测到
✅ 自动提示升级到 4.17.21+
✅ 阻止漏洞代码进入生产环境

---

<!-- _class: lead -->

# 第四部分
## .NET生态中的SCA实践

---

# .NET案例：Newtonsoft.Json

项目中的 `NewtonsoftCase` 文件夹展示了类似风险

**常见漏洞版本：**
- CVE-2024-21907 (拒绝服务)
- 影响 Newtonsoft.Json < 13.0.2

```csharp
// Program.cs
using Newtonsoft.Json;

var json = JsonConvert.DeserializeObject<object>(userInput);
// 如果使用旧版本，可能被DoS攻击
```

---

# .NET项目的SCA工具

**推荐工具：**
1. **Snyk** - 支持NuGet扫描
2. **OWASP Dependency-Check** - 开源免费
3. **GitHub Dependabot** - CI/CD集成
4. **WhiteSource/Mend** - 企业级方案

**扫描命令示例：**
```bash
dotnet list package --vulnerable
dotnet restore --force-evaluate
```

---

<!-- _class: lead -->

# 第五部分
## 代价与教训

---

# 真实世界的代价

**著名案例：**

| 事件 | 年份 | 影响 | 根因 |
|------|------|------|------|
| Equifax数据泄露 | 2017 | 1.47亿用户 | Apache Struts漏洞 |
| SolarWinds供应链攻击 | 2020 | 18,000+组织 | 第三方依赖污染 |
| Log4Shell | 2021 | 全球影响 | Log4j漏洞 |

**共同点：都可通过SCA提前发现**

---

# 修复成本对比

```
发现阶段         修复成本          修复时间
──────────────────────────────────────
开发期           $    100            1小时
测试期           $  1,000            1天
生产前           $ 10,000            1周
生产后           $100,000+           数月
数据泄露后       $数百万             数年
```

**结论：越早发现，成本越低**

---

# 为什么开发者忽视SCA？

**常见借口：**

1. ❌ "我们的项目很小，不会有问题"
2. ❌ "没有时间做安全扫描"
3. ❌ "依赖库是大公司维护的，应该安全"
4. ❌ "我们有防火墙保护"
5. ❌ "扫描结果太多误报"

**真相：攻击者不会因为这些理由放过你**

---

<!-- _class: lead -->

# 第六部分
## 行动计划

---

# 立即行动：三步走

**第一步：评估现状**
- [ ] 盘点所有项目依赖
- [ ] 运行一次全面SCA扫描
- [ ] 建立漏洞清单

**第二步：修复关键问题**
- [ ] 优先修复高危/严重漏洞
- [ ] 更新过期依赖
- [ ] 移除不使用的库

---

# 立即行动：三步走（续）

**第三步：建立长效机制**
- [ ] CI/CD集成自动扫描
- [ ] 设置漏洞阈值，阻止有漏洞代码合并
- [ ] 定期依赖更新策略
- [ ] 团队培训和意识提升

---

# 工具推荐与集成

**免费工具：**
- Snyk (每月免费200次扫描)
- OWASP Dependency-Check
- GitHub Dependabot

**CI/CD集成示例：**
```yaml
# GitHub Actions
- name: Run Snyk SCA
  run: snyk test --severity-threshold=high
  
# Azure DevOps
- task: SnykSecurityScan@1
  inputs:
    serviceConnectionEndpoint: 'Snyk'
    testType: 'app'
```

---

# 最佳实践清单

✅ **开发阶段**
- IDE插件实时提示
- Pre-commit钩子检查

✅ **构建阶段**
- CI/CD自动扫描
- 漏洞报告生成

✅ **运维阶段**
- 定期依赖审计
- 漏洞监控告警

✅ **治理阶段**
- 安全策略制定
- 指标跟踪改进

---

# 度量指标

**跟踪这些KPI：**

1. **扫描覆盖率**：已扫描项目 / 总项目数
2. **修复时间**：发现漏洞到修复的平均时间
3. **漏洞密度**：每1000行代码的漏洞数
4. **依赖健康度**：最新版本 / 总依赖数

**目标：**
- 覆盖率 > 95%
- 修复时间 < 7天
- 零严重漏洞进生产

---

<!-- _class: lead -->

# 总结

---

# 核心要点

1. 🎯 **SCA不是可选项，是必需品**
   - 83%的代码来自第三方，风险不容忽视

2. 🔥 **真实案例触目惊心**
   - lodash、Log4j等漏洞影响数百万应用

3. 💰 **早发现早修复，成本差异巨大**
   - 开发期 vs 生产期：1:1000倍

4. 🚀 **立即行动，建立长效机制**
   - 从今天开始，集成到每个项目

---

# 行动呼吁

**今天会后，请每位同事：**

1. 对负责的项目运行一次SCA扫描
2. 提交至少一个依赖更新PR
3. 在一个项目中集成CI/CD自动扫描

**团队目标：**
- 2周内：100%项目完成首次扫描
- 1个月内：修复所有严重/高危漏洞
- 3个月内：CI/CD集成率达100%

---

<!-- _class: lead -->

# 🙏 谢谢！

**问题讨论**

联系方式：[security@company.com]
演示代码：[github.com/cuteribs/SCADemo]

---

# 附录：参考资源

**学习资源：**
- OWASP Top 10 - A06:2021 Vulnerable Components
- Snyk Learn - 免费安全培训
- NIST NVD - 漏洞数据库

**工具文档：**
- Snyk CLI: https://docs.snyk.io
- Dependency-Check: https://owasp.org/www-project-dependency-check/
- GitHub Dependabot: https://docs.github.com/en/code-security

---

