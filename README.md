# 膳本源广西百色田东台芒供货档案

这是一个面向水果批发档口、水果店、社区团购、电商商家、私域团购和渠道商的 B 端供货展示页。页面不做在线交易和账户系统，重点展示产地、规格、分拣包装、物流售后、合作方式和联系方式。

## 本地运行

```bash
npm install
npm run dev
```

启动后浏览器访问终端里显示的本地地址，通常是 `http://localhost:5173`。

## 构建检查

```bash
npm run build
```

构建产物会生成在 `dist` 目录。

## 修改产品信息

主要内容集中在：

```text
src/data/siteContent.ts
```

常用修改位置：

- `brandInfo`：品牌名、业务方向、导航、品牌介绍、合作流程
- `productInfo`：标题、副标题、品类、品种、产地、规格、净重、果数、物流、报价说明
- `timelineItems`：上市进度、阶段状态、阶段图片、更新时间
- `sellingPoints`：产品卖点卡片
- `logisticsInfo`：物流方式、发货时效、到货关注、售后说明
- `customerTypes`：适合客户类型
- `faqs`：常见问题
- `contactInfo`：联系人、身份、微信号、二维码图片

## 替换图片

占位图片统一放在：

```text
public/images
```

建议保持原文件名不变，直接替换为真实素材：

- `hero-mango.jpg`：首屏芒果或果园主图
- `orchard-1.jpg`：果园 / 挂果期图片
- `orchard-2.jpg`：膨果期或产地图片
- `brix-test.jpg`：果面特写或检测图片
- `sorting.jpg`：分拣现场
- `packaging.jpg`：包装箱 / 开箱图
- `delivery.jpg`：装车发货
- `qr-wechat.png`：微信二维码

如果要新增图片，也可以先放入 `public/images`，再到 `src/data/siteContent.ts` 里修改对应路径。

## 部署上线

本项目是 Vite + React 静态网站，最适合部署到 Vercel 或 Netlify。推荐优先使用 Vercel：免费额度够用，部署后自动生成 HTTPS 公网链接，适合发到微信给客户打开。

### 上线前检查

每次上线前先执行：

```bash
npm run build
```

构建成功后会生成 `dist` 目录，这就是最终要部署的静态网站文件。

### 方案一：GitHub + Vercel 自动部署

这是推荐方案。优点是后续修改内容后，只要推送到 GitHub，Vercel 会自动重新部署。

#### 1. 创建 GitHub 仓库

1. 打开 GitHub。
2. 点击右上角 `+`，选择 `New repository`。
3. Repository name 可以填写：`shanbenyuan-mango-supply-page`。
4. 仓库建议选择 `Private` 或 `Public`，两者都可以被 Vercel 部署。
5. 不要勾选初始化 README、`.gitignore` 或 License，因为本项目里已经有这些文件。
6. 点击 `Create repository`。

#### 2. 把当前项目推送到 GitHub

在项目目录执行以下命令。把下面的仓库地址替换成你 GitHub 页面显示的地址。

```bash
git init
git add .
git commit -m "init mango supply page"
git branch -M main
git remote add origin https://github.com/你的用户名/shanbenyuan-mango-supply-page.git
git push -u origin main
```

如果本地已经初始化过 Git，只需要执行：

```bash
git add .
git commit -m "update mango supply page"
git push
```

#### 3. 在 Vercel 导入项目

1. 打开 Vercel 官网并登录。
2. 点击 `Add New...`，选择 `Project`。
3. 选择刚才创建的 GitHub 仓库。
4. Framework Preset 选择 `Vite`。
5. Build Command 填：

```bash
npm run build
```

6. Output Directory 填：

```text
dist
```

7. Install Command 通常保持默认即可：

```bash
npm install
```

8. 点击 `Deploy`。

#### 4. 获取公网链接

部署成功后，Vercel 会生成一个 HTTPS 链接，格式类似：

```text
https://shanbenyuan-mango-supply-page.vercel.app
```

这个链接就是可以发给客户、在微信里打开的正式公网链接。后续也可以在 Vercel 里绑定自己的域名。

### 方案二：Vercel CLI 直接部署

如果你不想先上传 GitHub，也可以用 Vercel CLI 从本地直接部署。

先安装并登录：

```bash
npm install -g vercel
vercel login
```

然后在项目目录执行：

```bash
vercel
```

首次部署时按提示选择项目配置。这个项目的关键配置是：

- Framework：`Vite`
- Build Command：`npm run build`
- Output Directory：`dist`

如果要直接部署到正式环境，执行：

```bash
vercel --prod
```

完成后终端会输出一个 HTTPS 链接，这个链接可以直接发给客户。

### 方案三：Netlify

Netlify 也适合部署这个项目。导入 GitHub 仓库后填写：

- Build command：`npm run build`
- Publish directory：`dist`

部署成功后，Netlify 会生成一个 HTTPS 链接，也可以发到微信打开。

### 后续更新内容并重新部署

常见更新包括产品参数、上市进度、FAQ、联系人和图片。

1. 修改文字内容：编辑 `src/data/siteContent.ts`。
2. 替换图片：覆盖 `public/images` 里的同名图片。
3. 本地检查：

```bash
npm run build
```

4. 如果使用 GitHub + Vercel，提交并推送：

```bash
git add .
git commit -m "update site content"
git push
```

5. Vercel 会自动重新部署，通常几十秒到几分钟后公网链接就会更新。

### 其他静态部署方式

如果不使用 Vercel，也可以把 `dist` 目录部署到任意静态网站服务，例如：

- Netlify
- 阿里云 OSS 静态网站
- 腾讯云 COS 静态网站
- Nginx 静态目录

部署后如果页面路径不是根目录，需要根据部署平台配置静态资源路径。一般使用 Vercel 或 Netlify 时无需额外配置。

## 内容边界

页面刻意不公开固定底价，不承诺夸张售后，不展示客户沟通记录，也不做在线交易功能。正式报价应按当批规格、行情、订单量和到货区域核价。
