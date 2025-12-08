FROM node:20-alpine AS base

# 1. 의존성 설치 단계 (Dependencies)
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# 패키지 매니저 설정 파일 복사
COPY package.json pnpm-lock.yaml* ./

# pnpm으로 의존성 설치
RUN corepack enable pnpm && pnpm i --frozen-lockfile

# 2. 빌드 단계 (Builder)
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Next.js 빌드 실행
RUN corepack enable pnpm && pnpm run build

# 3. 실행 단계 (Runner)
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
# 텔레메트리 비활성화 (선택사항)
# ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Standalone 모드로 빌드된 결과물만 복사 (이미지 크기 최적화)
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]