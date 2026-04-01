# calc_buddy.js

Claude Code Buddy 属性计算器。通过随机 `userID` 穷举目标 buddy。

## 前置要求

**必须使用 Bun 运行时**。


### 安装 Bun（二选一）

```bash
# 方式一：全局安装（推荐，后续直接用 bun 命令）
curl -fsSL https://bun.sh/install | bash

# 方式二：免安装，通过 npx 临时调用（较慢，每次需下载）
npx -y bun@latest run calc_buddy.js hunt 3
```

## 用法

全局安装 Bun 后：

```bash
# 穷举 Rare+ buddy（默认目标 30 个）
bun calc_buddy.js hunt [count]

# 随机生成 N 个 buddy（所有稀有度）
bun calc_buddy.js roll [count]

# 查看指定 userID 的 buddy 属性
bun calc_buddy.js single <userID>
```

未安装 Bun 时，所有命令将 `bun` 替换为 `npx -y bun@latest run`：

```bash
npx -y bun@latest run calc_buddy.js hunt 30
npx -y bun@latest run calc_buddy.js roll 20
npx -y bun@latest run calc_buddy.js single <userID>
```

### 示例

```bash
# 穷举 50 个 Rare 以上 buddy
bun calc_buddy.js hunt 50

# 随机生成 20 个 buddy
bun calc_buddy.js roll 20

# 查看特定 userID 的结果
bun calc_buddy.js single 88140f0c1b0ce010f6fd411949a8622537f6ad51f9bacc56172acdc1908fef88
```

## 稀有度权重

| 稀有度 | 权重 | 概率 | 星级 | 属性下限 | 帽子 |
|--------|------|------|------|----------|------|
| Common | 60 | 60% | ★ | 5 | 无 |
| Uncommon | 25 | 25% | ★★ | 15 | 随机 |
| Rare | 10 | 10% | ★★★ | 25 | 随机 |
| Epic | 4 | 4% | ★★★★ | 35 | 随机 |
| Legendary | 1 | 1% | ★★★★★ | 50 | 随机 |

---

## 使用方法

将目标 buddy 对应的 `userID` 写入 `~/.claude.json`：

```json
{
  "userID": "<目标userID>"
}
```

- 重启 Claude Code 后，buddy 外观将变为对应属性。

> **注意**:
>
> - 此操作会同时影响分析埋点的 deviceId，使服务端识别为新设备
> - 已登录 OAuth 用户使用 `accountUuid`，无法通过此方式修改
> - buddy 的**名字和性格**由 AI 在首次 `/buddy` 孵化时生成，需同时删除 `companion` 字段才会重置

---

## 已生成userID
### ★★★ RARE (10%)

| # | userID | 物种 | 眼 | 帽子 | DBG | PAT | CHAOS | WIS | SNARK | 峰值 | 谷值 |
|---|--------|------|---|------|-----|-----|-------|-----|-------|------|------|
| 1 | `7464f31a5c598cbdc5d20a7c2fa1d89e49c4c58abef001b86705eccd0e689a2d` | cactus | · | halo | 18 | **81** | 53 | 55 | 53 | PAT | DBG |
| 2 | `f9e987227ce58e0c1df31a6ea652e2202f7ffa9b2835686e3c9436da192759ce` | turtle | @ | propeller | 51 | **81** | 59 | 32 | 24 | PAT | SNARK |
| 3 | `8718372f2c7f8557bc73191664c98ac533f08335a746653c056a5cd6728e5217` | goose | ◉ | beanie | 39 | 37 | 43 | 28 | **97** | SNARK | WIS |
| 4 | `f9db3613e62232b51be4769901a41603e61deeebf83a89152b4d4d9254e5727a` | mushroom | @ | crown | 49 | 31 | 31 | **84** | 22 | WIS | SNARK |
| 5 | `e2bbbe7f1da2bd1c84674460d010e974aaa6867702858129bf5aea407abfe700` | capybara | ° | none | 35 | 55 | 42 | **85** | 21 | WIS | SNARK |
| 6 | `900c443cd66afe867abc7c47b404713e1b6c8a8554e2ed1c03d10ebc9b8c100a` | axolotl | · | propeller | 33 | 37 | 18 | 60 | **100** | SNARK | CHAOS |
| 7 | `028f3f7d3f803f95019d123a113afd6c5e2a5d487d372492471551de9b335ba7` | dragon | · | propeller | 45 | **75** | 41 | 49 | 17 | PAT | SNARK |
| 8 | `ee06adf1ddd82a92162f2a65d5680c59f43ab7270efa8d6bc3e7b76790fda606` | duck | ✦ | beanie | 56 | 27 | 52 | **92** | 26 | WIS | PAT |
| 9 | `fe26aec0fafd6958dea8fe6defff0943598518c5a17d74509779c1b21202c367` | rabbit | @ | crown | **85** | 58 | 27 | 63 | 20 | DBG | SNARK |
| 10 | `bd2b045f659ad5ac15f3762ec56d61f9f5aaf6e08fa6203a81832a52981c1e28` | capybara | ° | propeller | 28 | 40 | 60 | 17 | **96** | SNARK | WIS |
| 11 | `9e5a0b772064a9d1cac3d1a18838c234367425fca614e8ef21d10f0ab2712f90` | chonk | ° | wizard | 21 | 52 | 44 | 52 | **93** | SNARK | DBG |
| 12 | `17626e71c5c64e56ea68800cc16f32f5f4e99168d2e1724864e8d7d345d695cc` | dragon | @ | wizard | 28 | **75** | 33 | 21 | 29 | PAT | WIS |
| 13 | `7efb30730c6ce57878dd1c72a3a1f4bf9431eb9895471c9a6e0987b92f2287b1` | axolotl | ° | none | **93** | 55 | 45 | 15 | 37 | DBG | WIS |
| 14 | `e10b776cf54b63c200022c0877e6dd2c2551a6dbd807bb15c0cf2b94039b8695` | cactus | ° | tophat | 55 | 25 | **77** | 38 | 37 | CHAOS | PAT |

### ★★★★ EPIC (4%)

| # | userID | 物种 | 眼 | 帽子 | DBG | PAT | CHAOS | WIS | SNARK | 峰值 | 谷值 |
|---|--------|------|---|------|-----|-----|-------|-----|-------|------|------|
| 1 | `9dfd5566f6860d8692f270607b3096bd4486d7de9df1a95e6262caf30faa83d4` | dragon | ° | beanie | **100** | 46 | 58 | 36 | 65 | DBG | WIS | ✨SHINY |
| 2 | `2bc9e832229b51ce368cf39288d7e5e8b9225ae151f0e0852677f17c999925b3` | penguin | @ | tinyduck | **90** | 45 | 26 | 67 | 61 | DBG | CHAOS |
| 3 | `dd5fa47223fb9c40f1508d5ad6e7f4df5ff23fe834886aaccd9868d849fa8da8` | rabbit | × | propeller | 37 | 69 | **85** | 31 | 42 | CHAOS | WIS |
| 4 | `5a0b43da5ab9c358d959676fd3bf75b2eb85301625bf756ecd25e5dd3e2486e6` | duck | @ | beanie | **100** | 48 | 67 | 35 | 38 | DBG | WIS |
| 5 | `df4272b0b8d9f7baef551a3d0ca801ac37e61443c5ba12a7e59bbeb736c506c1` | octopus | ° | beanie | 74 | 74 | **100** | 41 | 36 | CHAOS | SNARK |
| 6 | `84ffa728eefcfc26ef2082a83864a0d7ae0fc83ba140c48c5084c5a314d4edc6` | goose | ✦ | wizard | 41 | **99** | 48 | 32 | 35 | PAT | WIS |
| 7 | `c453524c73099574a45860447e0163f23c43083ac59a7eab94af713de03b251e` | axolotl | · | none | 69 | 51 | **96** | 36 | 63 | CHAOS | WIS |
| 8 | `f6e6fe41aed2d8287930ee45ce7ed425f1c6ef697ebde4a456ef54c95d2c5c60` | cat | · | wizard | 43 | **100** | 29 | 50 | 74 | PAT | CHAOS |
| 9 | `b365411348a95a94ac18f38c79689d342a82d58c70de89ba40bf6afcd3a0c6fa` | chonk | ✦ | wizard | 45 | 50 | 70 | 35 | **100** | SNARK | WIS |
| 10 | `1581db511d3c0aa708108d4a0ebb8fd9c755f35532aa39a35442663524661212` | turtle | ✦ | none | 41 | **100** | 40 | 41 | 38 | PAT | SNARK |
| 11 | `1a47515d75661b616f99e5f8656caea8af14cce7c14e200736d4e97ac76a0f74` | ghost | ° | tophat | 44 | 35 | 55 | **97** | 49 | WIS | PAT |
| 12 | `37fe1ab55bb6249ed1d21cb019c9301c2cc9bb524df12ceac70a39ad314cd41d` | blob | ◉ | tophat | 38 | **88** | 35 | 35 | 36 | PAT | CHAOS |

### ★★★★★ LEGENDARY (1%)

| # | userID | 物种 | 眼 | 帽子 | DBG | PAT | CHAOS | WIS | SNARK | 峰值 | 谷值 |
|---|--------|------|---|------|-----|-----|-------|-----|-------|------|------|
| 1 | `c0124d19ca685ff4b93ef154e4e098c5937aa65f74bb5ebe38e8d95cda557e6d` | turtle | ✦ | none | 64 | **100** | 54 | 60 | 42 | PAT | SNARK |
| 2 | `931a7310d487bf5e0c61e127f08bd81ae3d60bdf80fe2d609b885a1a934bd7e3` | robot | · | tinyduck | 63 | **100** | 84 | 59 | 42 | PAT | SNARK |
| 3 | `aa127e7c115b2be42279d0e538ebb5af9bb6d6c676b8011537e4c142b52c9216` | capybara | · | crown | 85 | 68 | **100** | 59 | 44 | CHAOS | SNARK |
| 4 | `11b8fb075b7f361dc7803811b1ff0abaa936aad84c8ae7e6f55f470371ca3e8e` | capybara | × | beanie | 40 | 70 | 89 | 89 | **100** | SNARK | DBG |
| 5 | `6cf4b6fbcf1e4b46571f506d13901dd502422a12397690002544198cefd1f639` | axolotl | ✦ | propeller | 50 | 86 | 41 | **100** | 84 | WIS | CHAOS |
| 6 | `bb70807017c8cb73d0e83d595babdaea212b5e0769518564bfd0fae49580052b` | owl | ◉ | tinyduck | 66 | **100** | 65 | 54 | 84 | PAT | WIS |
| 7 | `dcb54817fae8c878f5f9bda6052d9d674703cac3f3c0a08d19e0b5778529714b` | mushroom | @ | halo | 56 | 88 | 88 | 41 | **100** | SNARK | WIS |
| 8 | `d768a0f74066bcf1b6d966354b49fede63700db912c3880a521337a39349e9da` | capybara | @ | propeller | 47 | 71 | 72 | **100** | 88 | WIS | DBG |
| 9 | `50668249602b40f82b593713e9cd19daa0acecf0e3476673845bbcd323586f43` | owl | ◉ | halo | 52 | 44 | **100** | 86 | 67 | CHAOS | PAT |
| 10 | `eeb8df93e2d5b5d0fa6f6bc79e580d15db0195be7434ef4c1d13f8460c77d9c0` | cactus | · | none | 87 | **100** | 41 | 50 | 64 | PAT | CHAOS |
| 11 | `03321055fde21ab082eb0c28a2ee7dd24bca06a8907b483bce6949789dd8f88a` | cat | ◉ | crown | 85 | 41 | 79 | **100** | 56 | WIS | PAT |
| 12 | `6c4f3d75c0438c15a6566890aaf6bd3a3c7a321ad57455e257969f285a44dc7b` | turtle | ✦ | beanie | 62 | **100** | 87 | 43 | 59 | PAT | WIS |
| 13 | `8378712722d11b1d08038b60f0228decc1e9015b12ee77f64613e9dcb52f787e` | capybara | @ | beanie | 51 | 74 | 83 | **100** | 44 | WIS | SNARK |

---

