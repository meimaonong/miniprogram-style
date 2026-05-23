---
name: "init-miniprogram-self"
description: "为微信小程序项目配置 TDesign。当用户想要设置 TDesign 或使用 TDesign 初始化小程序时调用。"
---

# TDesign 小程序初始化器

此 Skill 自动化配置微信小程序项目以使用 TDesign UI 组件库。

## 功能

1.  **安装依赖**: 通过 npm 安装 `tdesign-miniprogram`。
2.  **配置项目**: 更新 `project.config.json` 以支持 npm 构建。
3.  **更新应用配置**: 从 `app.json` 中移除不兼容的样式配置。
4.  **配置 TypeScript**: 在 `tsconfig.json` 中添加路径映射。
5.  **验证安装**: 在首页添加一个示例按钮。

## 使用说明

调用时，此 Skill 执行以下步骤及具体配置：

### 1. 安装 NPM 依赖
运行：
```bash
npm install tdesign-miniprogram --save --production
```

### 2. 配置 `project.config.json`
修改 `project.config.json`，启用手动构建 npm 并配置构建路径：
```json
{
  "setting": {
    "packNpmManually": true,
    "packNpmRelationList": [
      {
        "packageJsonPath": "./package.json",
        "miniprogramNpmDistDir": "./miniprogram/"
      }
    ]
  }
}
```

### 3. 配置 `app.json`
移除 `miniprogram/app.json` 中的 `"style": "v2"` 配置，以防止与 TDesign 样式冲突。

### 4. 配置 `tsconfig.json` (如果适用)
在 `tsconfig.json` 的 `compilerOptions` 中添加路径映射，以便 TypeScript 正确识别类型：
```json
{
  "compilerOptions": {
    "paths": {
      "tdesign-miniprogram/*": ["./miniprogram/miniprogram_npm/tdesign-miniprogram/*"]
    }
  }
}
```

### 5. 添加示例组件
修改首页配置以引入并使用 TDesign 组件。

**miniprogram/pages/index/index.json**:
```json
{
  "usingComponents": {
    "t-button": "tdesign-miniprogram/button/button"
  }
}
```

**miniprogram/pages/index/index.wxml**:
```html
<view class="container">
  <t-button theme="primary" size="large">TDesign 按钮</t-button>
</view>
```
