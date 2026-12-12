import { Code2 } from 'lucide-react'

const localSkillIcons: Record<string, string> = {
  docker: '/skills/docker.svg',
  express: '/skills/express.svg',
  'express.js': '/skills/express.svg',
  'framer motion': '/skills/framer.svg',
  framer: '/skills/framer.svg',
  git: '/skills/git.svg',
  go: '/skills/golang.svg',
  golang: '/skills/golang.svg',
  graphql: '/skills/graphql.svg',
  java: '/skills/java.svg',
  linux: '/skills/linux.svg',
  mongodb: '/skills/mongodb.svg',
  mysql: '/skills/mysql.svg',
  neovim: '/skills/neovim.svg',
  nestjs: '/skills/nest.svg',
  'nest.js': '/skills/nest.svg',
  network: '/skills/network.svg',
  networking: '/skills/network.svg',
  'next.js': '/skills/nextjs.svg',
  nextjs: '/skills/nextjs.svg',
  'node.js': '/skills/node.svg',
  nodejs: '/skills/node.svg',
  node: '/skills/node.svg',
  php: '/skills/php.svg',
  podman: '/skills/podman.svg',
  postgresql: '/skills/postgresql.svg',
  postgres: '/skills/postgresql.svg',
  postman: '/skills/postman.svg',
  react: '/skills/react.svg',
  redis: '/skills/redis.svg',
  typescript: '/skills/typescript.svg',
  zustand: '/skills/zustand.svg',
}

/** Renders ordered groups of tech stack badges with local skill SVGs and no group captions. */
export function TechBadges({ groups }: { groups: string[][] }) {
  return (
    <div className="flex flex-col gap-2.5">
      {groups.map((group, groupIndex) => (
        <div key={groupIndex} className="flex flex-wrap items-center gap-2">
          {group.map((tool) => {
            const src = localSkillIcons[tool.trim().toLowerCase()]

            return (
              <span
                key={tool}
                className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/85 px-3 py-1.5 text-xs text-foreground/90"
              >
                {src ? (
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-foreground/95 p-[3px]">
                    <img src={src} alt="" className="size-full object-contain" />
                  </span>
                ) : (
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-foreground/15 bg-card">
                    <Code2 size={11} aria-hidden="true" className="text-foreground/75" />
                  </span>
                )}
                <span>{tool}</span>
              </span>
            )
          })}
        </div>
      ))}
    </div>
  )
}
