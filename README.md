# 删除 Next.js 构建缓存
rm -rf .next

# 删除依赖缓存
rm -rf node_modules

# 删除包管理器锁定文件（如果使用 npm）
rm -f package-lock.json
# 或者如果使用 yarn
rm -f yarn.lock

## Setup
1. npm install
2. npm run build
3. npm run dev
