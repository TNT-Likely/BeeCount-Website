---
sidebar_position: 2
description: BeeCount Cloud 是蜜蜂记账官方推出的自建云同步服务,Docker 一键部署,支持手机+Web+平板多端实时协同,数据完全自主掌控。
keywords: [BeeCount Cloud, 蜜蜂记账自建云, Docker记账云, 自建记账同步, 多端同步记账]
---

# BeeCount Cloud 自建云

> 3.0 新增 · 官方推荐的多设备实时同步方案

BeeCount Cloud 是**官方推出的自建云同步服务端**,用 Docker 一行命令就能跑起来,支持:

- 🔄 **多设备实时协同**:手机 A 改一笔,几秒内推到手机 B 和 Web
- 🌐 **内置 Web 管理端**:一个 Docker 镜像包含 server + web + PWA,浏览器直接用
- 👥 **多用户独立**:一个服务器可以多人注册账号,各自数据完全隔离
- 🐳 **一键部署**:Docker Compose 配置文件不到 10 行

:::tip 版本升级提示（1.9.0）

[完整 MCP 工具与工作流](../mcp/intro.md)需要 Cloud 1.9.0 或更高版本，无需等待 App v4。升级前备份数据库、附件和配置；官方镜像启动时自动执行 `0021_mcp_workflows` 迁移。源码部署需更新依赖并执行 `alembic upgrade head`。现有 MCP 地址与 PAT 配置继续使用，升级后重新连接客户端。

Cloud 周期调度可通过 `MCP_RECURRING_ENABLED=false` 关闭；同一业务避免与 App 周期规则重复执行。完整说明见 [Cloud 更新日志](../cloud-changelog.md)。

:::

:::tip 版本升级提示(1.6.7)
- App 3.8.2 的[账户余额校准](../account/manage.md)支持把余额差额记成普通收入 / 支出;Cloud 1.6.7 同步调整净值历史计算,不再把历史 `adjustment` 类型当作入账交易。自建云用户请**先升级 Cloud,再升级 App**
- **本版无数据库 schema 迁移**;旧 `adjustment` 记录保留在库中,但不再影响云端净值历史。`docker compose pull && docker compose up -d` 即可升级
:::

## 项目合作与接入帮助

Cloud 1.6.8 起，Web 右上角头像 →「关于」提供 [BeeCount 项目商务合作](/business) 入口；AI 配置页的服务商区域下方提供 [服务商接入指南](../ai/overview.md)。外链在新窗口打开，保留当前 Cloud 会话。

自建实例运营者可在 Compose 的 `environment` 中设置 `PROJECT_PARTNERSHIPS_ENABLED: "false"`，重新部署容器即可隐藏两个入口，无需重新构建前端。

1.6.8 同时修复 MCP 导入无时区交易的时间偏移：使用 Cloud 的 `SCHEDULER_TIMEZONE`，其次使用 `TZ`（官方镜像默认 `Asia/Shanghai`）；显式时间偏移保持原意。旧交易不自动改动，本版无数据库 schema 迁移。升级使用 `docker compose pull && docker compose up -d`，完整时间规则见 [MCP 文档](https://github.com/TNT-Likely/BeeCount-Cloud/blob/1.6.8/docs/MCP.md#交易时间与-csv-时区)。

## 适合谁

| 用户类型 | 推荐理由 |
|---------|---------|
| 🏠 家庭多人记账 | 每人注册一个账号 + **共享账本**邀请家人共记一本,Owner / Editor 角色权限分明 |
| 📱 单人多设备 | 手机 / iPad / Web 三端秒级同步,不用手动"上传下载" |
| 🖥️ 有 NAS / VPS 的用户 | Docker 一键跑起来,数据在自己机器上 |
| 👨‍💻 技术用户 | 开源、可审计,想二次开发也可以 |

:::tip 版本升级提示(1.6.0)
- App 3.6.0 的[账本多币种](../account/multi-currency.md)(账本内交易记原币 + 账本统计折算到账本主币种)依赖 **Cloud ≥ 1.6.0**:服务端投影新增币种 / 折算两列、账本维度统计按折算口径汇总、Web 改金额时联动重算折算。升级顺序**务必先服务端、后 App**
- **本版含数据库 schema 迁移**(交易表新增 `currency_code` / `native_amount` 两列 + 历史数据回填),随镜像启动自动执行,`docker compose pull && docker compose up -d` 即可,无需手工步骤
- 老服务端不识别这两列,新 App 记的外币交易在 Web / 跨设备会表现为折算丢失、账本统计按原币裸加;升级到 1.6.0 即对齐
:::

:::tip 版本升级提示(1.5.2)
- App 3.5.2 的「明细备注显示方式」与[货币扩充至全量 ISO 4217(151 种)](../account/multi-currency.md)均为**纯客户端 / 前端特性,App 端不依赖服务端版本**;只是 Web 端要拿到同款体验(明细备注显示方式 + 151 种币种)需升级 **Cloud ≥ 1.5.2**
- **本版无数据库 schema 迁移**(备注显示方式走 appearance JSON 透传,币种是前端列表),`docker compose pull && docker compose up -d` 即可
:::

:::tip 版本升级提示(1.5.1)
- App 3.5.1 的[「账单标记」](../record/flags.md)需要 **Cloud ≥ 1.5.1**:云模式下,服务端的收支/预算汇总按「不计入收支」「不计入预算」标记过滤;老服务端不识别标记,云端统计会把已标记的交易也算进去(本地模式与单机统计不受影响,始终正确)。升级顺序**务必先服务端、后 App**
:::

:::tip 版本升级提示(1.5.0)
- App 3.5.0 的[多币种](../account/multi-currency.md)与[净值趋势](../account/net-worth-trend.md)依赖 **Cloud ≥ 1.5.0**:服务端提供主币种同步、手动汇率、汇率代理以及 net-worth-history 读端点。升级顺序**务必先服务端、后 App**
- **本版无数据库 schema 迁移**:net-worth-history 是纯读端点,多币种以用户级维度(user-global projection)同步,`docker compose pull && docker compose up -d` 即可,数据不动
- 老服务端不识别主币种,表现为"折算设置不跨设备"、远端净值趋势不可用;升级到 1.5.0 即对齐
:::

:::tip 版本升级提示(1.4.0)
- App 3.4.0 的[「每月起始日」](../account/month-start-day.md)需要 **Cloud ≥ 1.4.0**:老服务端会忽略该设置,表现为"设置不跨设备"。升级顺序建议**先服务端、后 App**
- 升级到 1.4.0 时数据库迁移自动执行,并会**自动回填修复**历史交易"账户统计漏算"的问题(老版本 Web 写入的部分交易缺账户关联,导致 Web 账户统计偏小),无需手工操作
- 1.3.12 起 Web 端 CSV 导入按客户端时区换算时间(修复导入时间晚 8 小时)
:::

## 一键部署

将下面的内容存为 `docker-compose.yml`:

```yaml
services:
  beecount-cloud:
    image: sunxiao0721/beecount-cloud:latest
    restart: unless-stopped
    ports:
      - "8869:8080"
    volumes:
      - ./data:/data
```

启动:

```bash
mkdir -p beecount && cd beecount
# 把上面 yaml 存为 docker-compose.yml
docker compose up -d
```

首次启动时,Docker 会:

1. 在 `./data/beecount.db` 自动建库 + 跑 migration
2. 生成 `./data/.jwt_secret`(32 字节强密钥,600 权限)
3. 自动创建一个**管理员账号**,随机 16 位密码

## 拿到管理员账号

### 方式 1:从日志里看(推荐)

```bash
docker compose logs beecount-cloud | grep -A 10 "初次启动"
```

会看到:

```
========================================================================
 BeeCount Cloud — 初次启动,已自动创建管理员账号:

   邮箱:    owner@example.com
   密码:    FIDodUnwprkw1zUi

   凭证已落盘到 /data/.initial_admin_password(volume 内,600 权限)
========================================================================
```

### 方式 2:从文件读

```bash
cat ./data/.initial_admin_password
```

## 登录使用

### Web 管理端

浏览器访问 `http://<你的服务器>:8869`,用管理员账号登录。

第一次登录后建议**立即修改密码**(右上角头像 → 账户设置)。

### Web 通知中心

登录后，点击右上角的铃铛。自 Cloud 1.10.1 起，下面三种情况可直接在通知中处理。

- **子分类缺少父分类**。管理员点击「前往数据清理」查看异常条目，再决定是否清理。普通成员可以把通知中的分类名称交给管理员。[数据清理说明](../maintenance/data-cleanup.md#子分类缺少父分类)
- **备份计划异常**。管理员可以从通知打开自己计划的异常运行记录，或打开逾期计划，点「立即运行」补跑。一次完整备份成功后，该计划的提醒会自动消失。
- **设备持续同步失败**。Cloud 对同一设备的上传和下载分别计数。同一方向连续失败三次后，点「查看设备故障」可查看原因、次数和时间。设备离线时请求没有到达 Cloud，不会计入这项提醒。

标为已读会消除未读标记，故障解决前仍可打开通知。已读状态会同步到同一账号的其他 Web 会话。

### 手机 App 连接

1. 打开蜜蜂记账 → **我的** → **云同步**
2. 选择 **BeeCount Cloud** 服务
3. 填服务器地址(例如 `http://192.168.1.100:8869`)+ 管理员邮箱密码
4. 登录后首次会全量上传本地所有账本到服务器

## 添加家人 / 队友

**BeeCount Cloud 不支持自助注册**(避免公网暴露被滥用),账号只能由管理员添加。

1. 管理员登录 Web 后台 → 左侧菜单 **用户**
2. 点击 **新增用户**,输入对方邮箱 + 临时密码
3. 把账号发给对方,让 ta 在手机 App 或 Web 登录

每个用户默认数据独立、互相隔离。**多人协作场景**走"共享账本":Owner 在 App / Web 上一键生成邀请码,Editor 输入后即可加入。

### 共享账本(多人协作)

- **Owner / Editor 双角色** — Owner 改账本元数据 / 邀请 / 踢人;Editor 共记交易,看不到 Owner 的其它账本
- **实时同步** — WebSocket 推送,任一成员改动其他成员秒级看到
- **谁记的 / 谁编辑的** — 每条交易自动标记创建人 + 最后编辑人(头像 + 角色)
- **成员收支统计** — Web 端独立弹窗(图表版,含柱图 + 饼图)/ App 端简版列表
- **三端等价** — iOS / Android / Web 都能创建邀请、加入、退出、踢人

详细使用说明见 [共享账本](../shared-ledger) 文档。

## 进阶配置

### 自定义管理员账号

默认首次启动生成随机密码。如果想自己指定:

```yaml
services:
  beecount-cloud:
    image: sunxiao0721/beecount-cloud:latest
    restart: unless-stopped
    ports:
      - "8869:8080"
    environment:
      BOOTSTRAP_ADMIN_EMAIL: me@example.com
      BOOTSTRAP_ADMIN_PASSWORD: <你的强密码>
    volumes:
      - ./data:/data
```

两个环境变量**只在"库里一个 user 都没有"时生效**,之后改它们不会动老账号。

### 自定义 JWT 密钥

默认会自动生成 `/data/.jwt_secret`。如果你有密钥管理系统想自己托管:

```yaml
environment:
  JWT_SECRET: <32+ 字节的强随机串>
```

设置这个变量后,系统不会再生成或读取文件。

### 公网部署

建议在前面套一层 nginx / Caddy 做 HTTPS + 域名绑定:

```
用户 ─HTTPS─► Caddy/Nginx ─http://localhost:8869─► BeeCount Cloud
```

App 和 Web 都支持 `https://` 地址。

### 数据备份

所有持久化数据都在 `./data/` 目录:

- `beecount.db` —— SQLite 数据库(账本、交易、用户)
- `attachments/` —— 附件文件(头像、交易图片、分类自定义图标)
- `backups/` —— 备份归档
- `.jwt_secret` —— JWT 签名密钥(丢了所有用户 token 失效,需要重新登录)

备份整个 `data/` 目录就是完整备份,迁到新服务器直接 `rsync` 过去启动即可。

## Web 端支持 PWA

Web 管理端是**渐进式 Web 应用**(PWA):

- 浏览器地址栏右侧会出现"**安装**"图标,点一下装到桌面 / Dock / 开始菜单
- 装成独立 app 后,打开无浏览器地址栏,近似原生体验
- 离线时可以读缓存数据,回网后自动同步

## 升级

```bash
cd beecount
docker compose pull
docker compose up -d
```

数据库自动 migrate。`data/` 目录不动。

:::tip 升级顺序与版本兼容

从 **App 4.1.0** 与 **Cloud 1.11.0** 起，两端内置了版本匹配检测：

- **推荐先升级 Cloud，再升级 App**，升级前请备份 `./data/` 目录。
- **App 4.2.0** 推荐 **Cloud 1.12.0**，最低要求 **Cloud 1.10.0**。**Cloud 1.12.0** 推荐 **App 4.2.0**，最低要求 **App 4.0.0**。
- 当 Cloud 低于推荐版本时，App 会给出温和升级提示，日常同步仍正常放行。
- 当任一端低于对方最低要求时，App 会暂停云同步以保护数据（本地记账、查看与导出不受影响）；完成升级后在「我的 → 云同步」点击 **重新检测** 即可恢复。

:::


## 通过Cloudflare Workers部署

如果不想购买服务器，可以通过Cloudflare部署，开通R1数据库和D1数据库等服务，使用免费额度即可满足日常使用，不会产生任何费用
详细可见WuBarlynn/BeeCount-Cloud-Worker：

- [BeeCount-Cloud-Worker](https://github.com/WuBarlynn/BeeCount-Cloud-Worker)

此项目与官方项目无关联，有问题请提交到项目issue

## 常见问题

### Q: 手机连不上服务器

检查:

- 防火墙是否放行 `8869`(或你自己映射的端口)
- 手机和服务器在同一网络(或通过公网 IP / 域名)
- 服务器地址前缀是 `http://` 还是 `https://`,别写错

### Q: 启动后 `docker compose logs` 没看到管理员 banner

可能已经不是首次启动了。密码文件在 `./data/.initial_admin_password`。
如果文件也丢了,可以用 `BOOTSTRAP_ADMIN_EMAIL` + `BOOTSTRAP_ADMIN_PASSWORD` env 配一个新账号(仅当库里没任何 user 时生效)。如果库里已有账号需要重置密码,管理员登录 Web → 用户 → 编辑修改即可。

### Q: 服务器迁到新机器

- 旧机器:`docker compose down`
- 把 `data/` 目录 `rsync` 到新机器
- 新机器:同样的 `docker-compose.yml`,`docker compose up -d`
- App 里服务器地址改成新的,重新登录

### Q: Web 端能改主题色吗

可以。右上角头像 → 账户设置 → 主题色。每个用户的偏好独立,不影响别人。

## 相关仓库

- [BeeCount-Cloud](https://github.com/TNT-Likely/BeeCount-Cloud) —— server + Web UI 代码
- [BeeCount](https://github.com/TNT-Likely/BeeCount) —— mobile app 代码
- [BeeCount-Cloud-Worker](https://github.com/WuBarlynn/BeeCount-Cloud-Worker) —— 第三方开发者维护的Cloudflare部署方案
